'use strict';

const express = require('express');
const router = express.Router();
const db = require('../../db');
const pageDocumentSettings = require('../services/page-document-settings');

async function savedSettings(req, docId) {
  try {
    const doc = await pageDocumentSettings.getDocSettings(docId, pageDocumentSettings.resolveTenantId(req));
    if (!doc || doc.isDefault) return null;
    return doc.value || {};
  } catch (error) {
    console.warn(`${docId} settings skipped:`, error.message);
    return null;
  }
}

async function ensureTables() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS finance_purchase_orders (
      po_id SERIAL PRIMARY KEY,
      po_number TEXT UNIQUE NOT NULL,
      vendor_id INTEGER,
      vendor_name TEXT,
      order_date DATE NOT NULL DEFAULT CURRENT_DATE,
      expected_date DATE,
      status TEXT NOT NULL DEFAULT 'DRAFT',
      total_amount NUMERIC NOT NULL DEFAULT 0,
      notes TEXT,
      entity_id TEXT DEFAULT 'HQ001',
      entity_type TEXT DEFAULT 'HQ',
      created_by TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS finance_vendor_invoices (
      vendor_invoice_id SERIAL PRIMARY KEY,
      invoice_number TEXT UNIQUE NOT NULL,
      vendor_id INTEGER,
      vendor_name TEXT,
      po_id INTEGER,
      invoice_date DATE NOT NULL DEFAULT CURRENT_DATE,
      due_date DATE,
      status TEXT NOT NULL DEFAULT 'OPEN',
      total_amount NUMERIC NOT NULL DEFAULT 0,
      paid_amount NUMERIC NOT NULL DEFAULT 0,
      notes TEXT,
      entity_id TEXT DEFAULT 'HQ001',
      entity_type TEXT DEFAULT 'HQ',
      created_by TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_po_entity ON finance_purchase_orders(entity_id);
    CREATE INDEX IF NOT EXISTS idx_vi_entity ON finance_vendor_invoices(entity_id);
  `);
}

function entityId(req, body) {
  return (body && body.entity_id) || req.query.entity_id || req.headers['x-entity-id'] || 'HQ001';
}

router.get('/orders', async (req, res) => {
  try {
    await ensureTables();
    const r = await db.query(
      `SELECT * FROM finance_purchase_orders WHERE entity_id = $1 ORDER BY po_id DESC`,
      [entityId(req)]
    );
    res.json({ success: true, orders: r.rows, count: r.rows.length });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.post('/orders', async (req, res) => {
  try {
    await ensureTables();
    const b = req.body || {};
    const eid = entityId(req, b);
    const settings = await savedSettings(req, 'purchase-orders');
    if (settings && settings.require_vendor !== false && !b.vendor_id && !String(b.vendor_name || '').trim()) {
      return res.status(400).json({ success: false, error: 'المورد مطلوب حسب إعدادات أوامر الشراء' });
    }
    if (settings && settings.approval_required !== false && ['APPROVED', 'POSTED'].includes(String(b.status || '').toUpperCase())) {
      return res.status(400).json({ success: false, error: 'لا يُعتمد أمر الشراء من طلب الإنشاء حسب الإعدادات' });
    }
    const prefix = String((settings && settings.number_prefix) || 'PO').trim() || 'PO';
    const poNumber = b.po_number || `${prefix}-${Date.now()}`;
    const r = await db.query(
      `INSERT INTO finance_purchase_orders
        (po_number, vendor_id, vendor_name, order_date, expected_date, status, total_amount, notes, entity_id, entity_type, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [
        poNumber,
        b.vendor_id || null,
        b.vendor_name || null,
        b.order_date || new Date().toISOString().slice(0, 10),
        b.expected_date || null,
        b.status || 'DRAFT',
        Number(b.total_amount || 0),
        b.notes || null,
        eid,
        b.entity_type || 'HQ',
        b.created_by || 'ui'
      ]
    );
    res.status(201).json({ success: true, order: r.rows[0], settings_applied: !!settings });
  } catch (e) {
    res.status(e.code === '23505' ? 409 : 500).json({ success: false, error: e.message });
  }
});

router.put('/orders/:id', async (req, res) => {
  try {
    await ensureTables();
    const b = req.body || {};
    const r = await db.query(
      `UPDATE finance_purchase_orders SET
        vendor_id = COALESCE($2, vendor_id),
        vendor_name = COALESCE($3, vendor_name),
        order_date = COALESCE($4, order_date),
        expected_date = COALESCE($5, expected_date),
        status = COALESCE($6, status),
        total_amount = COALESCE($7, total_amount),
        notes = COALESCE($8, notes),
        updated_at = NOW()
       WHERE po_id = $1 RETURNING *`,
      [
        req.params.id,
        b.vendor_id || null,
        b.vendor_name || null,
        b.order_date || null,
        b.expected_date || null,
        b.status || null,
        b.total_amount != null ? Number(b.total_amount) : null,
        b.notes || null
      ]
    );
    if (!r.rows[0]) return res.status(404).json({ success: false, error: 'not found' });
    res.json({ success: true, order: r.rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.delete('/orders/:id', async (req, res) => {
  try {
    await ensureTables();
    const r = await db.query(
      `DELETE FROM finance_purchase_orders WHERE po_id = $1 RETURNING po_id`,
      [req.params.id]
    );
    if (!r.rows[0]) return res.status(404).json({ success: false, error: 'not found' });
    res.json({ success: true, deleted: r.rows[0].po_id });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.get('/vendor-invoices', async (req, res) => {
  try {
    await ensureTables();
    const r = await db.query(
      `SELECT * FROM finance_vendor_invoices WHERE entity_id = $1 ORDER BY vendor_invoice_id DESC`,
      [entityId(req)]
    );
    res.json({ success: true, invoices: r.rows, count: r.rows.length });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.post('/vendor-invoices', async (req, res) => {
  try {
    await ensureTables();
    const b = req.body || {};
    const eid = entityId(req, b);
    const settings = await savedSettings(req, 'purchase-invoices');
    if (settings && settings.require_vendor !== false && !b.vendor_id && !String(b.vendor_name || '').trim()) {
      return res.status(400).json({ success: false, error: 'المورد مطلوب حسب إعدادات فواتير المشتريات' });
    }
    if (settings && settings.require_po_link && !b.po_id) {
      return res.status(400).json({ success: false, error: 'ربط أمر الشراء مطلوب حسب إعدادات فواتير المشتريات' });
    }
    let dueDate = b.due_date || null;
    if (settings && !dueDate) {
      const days = Number(settings.due_days);
      if (Number.isFinite(days) && days >= 0) {
        const d = new Date(b.invoice_date || new Date().toISOString().slice(0, 10));
        d.setDate(d.getDate() + days);
        dueDate = d.toISOString().slice(0, 10);
      }
    }
    const prefix = String((settings && settings.number_prefix) || 'PINV').trim() || 'PINV';
    const invNo = b.invoice_number || `${prefix}-${Date.now()}`;
    const r = await db.query(
      `INSERT INTO finance_vendor_invoices
        (invoice_number, vendor_id, vendor_name, po_id, invoice_date, due_date, status, total_amount, paid_amount, notes, entity_id, entity_type, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
      [
        invNo,
        b.vendor_id || null,
        b.vendor_name || null,
        b.po_id || null,
        b.invoice_date || new Date().toISOString().slice(0, 10),
        dueDate,
        b.status || 'OPEN',
        Number(b.total_amount || 0),
        Number(b.paid_amount || 0),
        b.notes || null,
        eid,
        b.entity_type || 'HQ',
        b.created_by || 'ui'
      ]
    );
    res.status(201).json({ success: true, invoice: r.rows[0], settings_applied: !!settings });
  } catch (e) {
    res.status(e.code === '23505' ? 409 : 500).json({ success: false, error: e.message });
  }
});

router.delete('/vendor-invoices/:id', async (req, res) => {
  try {
    await ensureTables();
    const r = await db.query(
      `DELETE FROM finance_vendor_invoices WHERE vendor_invoice_id = $1 RETURNING vendor_invoice_id`,
      [req.params.id]
    );
    if (!r.rows[0]) return res.status(404).json({ success: false, error: 'not found' });
    res.json({ success: true, deleted: r.rows[0].vendor_invoice_id });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

module.exports = router;

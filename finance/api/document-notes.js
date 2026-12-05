'use strict';

/**
 * Credit and debit notes. Settings apply after they are saved.
 * Does not post a journal; auto_journal stays reported, not executed.
 * Mount: /finance/notes
 */

const express = require('express');
const db = require('../../db');
const { resolveScopedEntityId, resolveScopedEntityType } = require('./resolve-scoped-entity');
const pageDocumentSettings = require('../services/page-document-settings');

const router = express.Router();
let ready = false;

async function ensureSchema() {
  if (ready) return;
  await db.query(`
    CREATE TABLE IF NOT EXISTS finance_document_notes (
      id SERIAL PRIMARY KEY,
      note_number TEXT NOT NULL,
      note_type TEXT NOT NULL,
      original_invoice_id INTEGER,
      party_name TEXT NOT NULL,
      amount NUMERIC(14,2) NOT NULL,
      tax_pct NUMERIC(8,2),
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'DRAFT',
      entity_id TEXT NOT NULL,
      entity_type TEXT,
      created_by TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (entity_id, note_number)
    );
  `);
  ready = true;
}

router.get('/', async (req, res) => {
  try {
    await ensureSchema();
    const entityId = resolveScopedEntityId(req, req.query.entity_id);
    if (!entityId) return res.status(400).json({ success: false, error: 'entity_id is required' });
    const params = [entityId];
    let where = 'entity_id = $1';
    if (req.query.note_type) {
      params.push(String(req.query.note_type).toLowerCase());
      where += ` AND note_type = $${params.length}`;
    }
    const result = await db.query(
      `SELECT * FROM finance_document_notes WHERE ${where} ORDER BY id DESC LIMIT 200`,
      params
    );
    res.json({ success: true, entity_id: entityId, count: result.rows.length, notes: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    await ensureSchema();
    const body = req.body || {};
    const noteType = String(body.note_type || '').toLowerCase();
    if (!['credit', 'debit'].includes(noteType)) {
      return res.status(400).json({ success: false, error: 'نوع الإشعار يجب أن يكون credit أو debit' });
    }
    const entityId = resolveScopedEntityId(req, body.entity_id);
    const entityType = resolveScopedEntityType(req, body.entity_type);
    if (!entityId) return res.status(400).json({ success: false, error: 'entity_id is required' });
    const party = String(body.party_name || '').trim();
    const amount = Number(body.amount);
    if (!party || !Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, error: 'اسم الطرف والمبلغ مطلوبان' });
    }

    const docId = noteType === 'credit' ? 'credit-notes' : 'debit-notes';
    let settings = null;
    try {
      const doc = await pageDocumentSettings.getDocSettings(docId, pageDocumentSettings.resolveTenantId(req));
      if (doc && !doc.isDefault) settings = doc.value || {};
    } catch (error) {
      console.warn(`${docId} settings skipped:`, error.message);
    }
    if (settings && settings.require_original_invoice !== false && !body.original_invoice_id) {
      return res.status(400).json({ success: false, error: 'الفاتورة الأصلية مطلوبة حسب إعدادات الإشعار' });
    }
    if (body.original_invoice_id) {
      const inv = await db.query(
        `SELECT invoice_id FROM finance_invoices WHERE invoice_id = $1 AND entity_id = $2`,
        [body.original_invoice_id, entityId]
      );
      if (!inv.rows.length) {
        return res.status(404).json({ success: false, error: 'الفاتورة الأصلية غير موجودة في هذا الكيان' });
      }
    }

    const fallback = noteType === 'credit' ? 'CN' : 'DN';
    const prefix = String((settings && settings.number_prefix) || fallback).trim() || fallback;
    const taxPct = settings && settings.default_tax_pct != null ? Number(settings.default_tax_pct) : null;
    const noteNumber = body.note_number || `${prefix}-${Date.now()}`;
    const result = await db.query(
      `INSERT INTO finance_document_notes (
         note_number, note_type, original_invoice_id, party_name, amount, tax_pct, notes,
         status, entity_id, entity_type, created_by
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,'DRAFT',$8,$9,$10)
       RETURNING *`,
      [
        noteNumber,
        noteType,
        body.original_invoice_id || null,
        party,
        amount,
        Number.isFinite(taxPct) ? taxPct : null,
        body.notes || null,
        entityId,
        entityType,
        req.headers['x-user-id'] || 'system'
      ]
    );
    res.status(201).json({
      success: true,
      note: result.rows[0],
      settings_applied: !!settings,
      journal_posted: false,
      journal_reason: 'لا يُنشأ قيد من الإشعار حتى يُعتمد مسار الترحيل'
    });
  } catch (error) {
    const status = error.code === '23505' ? 409 : 500;
    res.status(status).json({ success: false, error: status === 409 ? 'رقم الإشعار مستخدم' : error.message });
  }
});

module.exports = router;

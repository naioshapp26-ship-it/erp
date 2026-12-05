/**
 * NAIOSH Financial Leadership 360 — P1 navigation catalog.
 * Statuses reflect the post-audit functional review (catalog correction only).
 * Browser + Node (tests). No DB / API / posting changes.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.FINANCE_LEADERSHIP_360 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const COMING = '/finance/leadership-coming-soon.html';

  function comingSoon(sectionId, pageId) {
    return `${COMING}?section=${encodeURIComponent(sectionId)}&page=${encodeURIComponent(pageId)}`;
  }

  /**
   * status: operational | partial | coming_soon
   * href may remain for coming_soon when a local/legacy page must stay reachable (no delete).
   */
  const SECTIONS = [
    {
      id: 'sales',
      label: 'المبيعات',
      icon: 'fa-cart-shopping',
      pages: [
        { id: 'pos', label: 'نقاط البيع', status: 'coming_soon', href: null, note: 'غير منفّذ بعد — لا يفتح صفحة وهمية' },
        {
          id: 'quotes',
          label: 'عروض أسعار المبيعات',
          status: 'operational',
          href: '/finance/sales-quotes.html',
          settingsDoc: 'quotes',
          note: 'بنود + صلاحية + ضريبة من إعدادات الصفحة — حفظ PostgreSQL'
        },
        {
          id: 'promo-offers',
          label: 'عروض ترويجية سريعة',
          status: 'partial',
          href: '/finance/quick-offers.html',
          note: 'خصومات ترويجية محفوظة — منفصلة عن عروض الأسعار'
        },
        {
          id: 'invoices-quotes',
          label: 'الفواتير والتحصيل والميزانيات',
          status: 'operational',
          href: '/finance/invoices-budgets-master.html',
          settingsDoc: 'sales-invoices',
          note: 'إنشاء/تعديل/حذف فواتير + سداد مخصص + خطة دفع + إنشاء ميزانية'
        },
        { id: 'installments', label: 'الأقساط', status: 'operational', href: '/finance/plan-installments.html' },
        {
          id: 'targets-commissions',
          label: 'المبيعات المستهدفة والعمولات',
          status: 'operational',
          href: '/finance/sales-targets-commissions.html',
          note: 'أهداف المندوبين وعمولاتهم — حفظ PostgreSQL'
        },
        { id: 'e-invoice', label: 'الفاتورة الإلكترونية', status: 'coming_soon', href: null, note: 'غير منفّذ بعد — بلا تكامل حكومي' },
        {
          id: 'zatca',
          label: 'إعدادات الضرائب الداخلية',
          status: 'partial',
          href: '/manage-tax-settings.html',
          note: 'إدارة معدلات ضريبية داخلية — ليست تكامل هيئة الزكاة والدخل أو فاتورة إلكترونية حكومية'
        },
        { id: 'return-policy', label: 'سياسة الاسترجاع', status: 'operational', href: '/finance/return-policy.html' },
        {
          id: 'offers-discounts',
          label: 'العروض والخصومات المتقدمة',
          status: 'operational',
          href: '/finance/item-invoice-discounts.html',
          note: 'حفظ Postgres عبر /finance/item-discounts'
        },
        {
          id: 'deposits',
          label: 'العربون والدفعات المتقدمة',
          status: 'operational',
          href: '/finance/deposits-advance-payments.html',
          note: 'حفظ وقراءة من PostgreSQL عبر /finance/deposits'
        },
        { id: 'collection', label: 'التحصيل', status: 'operational', href: '/finance/receivables-collections.html', settingsDoc: 'vouchers' }
      ]
    },
    {
      id: 'purchases',
      label: 'المشتريات',
      icon: 'fa-bag-shopping',
      pages: [
        {
          id: 'vendors',
          label: 'موردو المصروفات',
          status: 'partial',
          href: '/finance/expenses.html',
          settingsDoc: 'suppliers',
          note: 'إدارة موردين مرتبطة بالمصروفات فقط — ليست دورة مشتريات (طلبات/أوامر/استلام)'
        },
        { id: 'purchase-requests', label: 'طلبات الشراء', status: 'partial', href: '/finance/purchase-orders.html', note: 'مسار أوامر الشراء — طلبات رسمية لاحقًا' },
        { id: 'purchase-orders', label: 'أوامر الشراء', status: 'operational', href: '/finance/purchase-orders.html', settingsDoc: 'purchase-orders' },
        { id: 'vendor-quotes', label: 'عروض أسعار الموردين', status: 'partial', href: '/finance/purchase-orders.html', note: 'عبر أوامر الشراء مؤقتًا' },
        { id: 'vendor-invoices', label: 'فواتير الموردين', status: 'operational', href: '/finance/purchase-orders.html', settingsDoc: 'purchase-invoices' },
        { id: 'receiving', label: 'الاستلام ومتابعة المشتريات', status: 'partial', href: '/finance/purchase-orders.html', note: 'متابعة عبر حالة أمر الشراء' }
      ]
    },
    {
      id: 'products-costs',
      label: 'المنتجات والتكاليف',
      icon: 'fa-boxes-stacked',
      pages: [
        {
          id: 'product-settings',
          label: 'إعدادات المنتجات',
          status: 'operational',
          href: '/finance/leadership-doc-settings.html?doc=products',
          settingsDoc: 'products',
          note: 'تُحفظ في PostgreSQL وتُقرأ عند تفعيل سجل الأصناف'
        },
        { id: 'product-classify', label: 'تصنيف المنتجات والخدمات', status: 'coming_soon', href: null },
        { id: 'product-costs', label: 'تكاليف المنتجات', status: 'coming_soon', href: null },
        { id: 'price-lists', label: 'قوائم الأسعار', status: 'coming_soon', href: null },
        { id: 'margins', label: 'احتساب التكلفة وهوامش الربح', status: 'coming_soon', href: null }
      ]
    },
    {
      id: 'inventory',
      label: 'المخزون',
      icon: 'fa-warehouse',
      pages: [
        { id: 'stock', label: 'المخزون', status: 'coming_soon', href: null },
        { id: 'product-mgmt', label: 'إدارة المنتجات', status: 'coming_soon', href: null },
        { id: 'stock-purchases', label: 'المشتريات المرتبطة بالمخزون', status: 'coming_soon', href: null },
        {
          id: 'stock-vendors',
          label: 'موردو المصروفات (مرجع)',
          status: 'partial',
          href: '/finance/expenses.html',
          note: 'نفس موردي المصروفات — ليست إدارة موردي مخزون/مشتريات مكتملة'
        },
        { id: 'procurement-cycle', label: 'دورة المشتريات', status: 'coming_soon', href: null },
        { id: 'warehouse-docs', label: 'الأذون المخزنية', status: 'coming_soon', href: null },
        { id: 'stock-count', label: 'إدارة الجرد', status: 'coming_soon', href: null }
      ]
    },
    {
      id: 'fixed-assets',
      label: 'الأصول الثابتة',
      icon: 'fa-building',
      pages: [
        { id: 'asset-register', label: 'سجل الأصول', status: 'operational', href: '/finance/fixed-assets.html' },
        { id: 'asset-lists', label: 'قوائم الأصول', status: 'operational', href: '/finance/fixed-assets.html' },
        {
          id: 'dep-settings',
          label: 'إعدادات الإهلاك',
          status: 'partial',
          href: '/finance/fixed-assets.html',
          note: 'إعدادات/احتساب ضمن صفحة الأصول — حركة الأصول والاستبعاد غير مكتملة'
        },
        {
          id: 'dep-calc',
          label: 'احتساب الإهلاك',
          status: 'partial',
          href: '/finance/fixed-assets.html',
          note: 'احتساب ضمن صفحة الأصول — التحقق من اكتمال الترحيل المحاسبي لاحقًا'
        },
        { id: 'asset-moves', label: 'حركة الأصول ونقلها واستبعادها', status: 'coming_soon', href: null }
      ]
    },
    {
      id: 'payroll',
      label: 'الرواتب',
      icon: 'fa-money-check-dollar',
      pages: [
        {
          id: 'attendance',
          label: 'الحضور والانصراف',
          status: 'operational',
          href: '/hr/attendance-departure',
          note: 'رابط تكامل — القسم الأساسي: الموارد البشرية'
        },
        { id: 'overtime', label: 'ساعات العمل الإضافي', status: 'operational', href: '/finance/payroll-overtime.html' },
        { id: 'payroll-runs', label: 'كشوف الرواتب', status: 'operational', href: '/finance/payroll-runs.html' },
        { id: 'bank-batches', label: 'دفعات البنوك للرواتب', status: 'operational', href: '/finance/payroll-bank-batches.html' }
      ]
    },
    {
      id: 'accounts',
      label: 'الحسابات',
      icon: 'fa-book',
      pages: [
        { id: 'coa', label: 'دليل الحسابات', status: 'operational', href: '/finance/chart-of-accounts.html' },
        {
          id: 'coa-tree',
          label: 'شجرة الحسابات',
          status: 'partial',
          href: '/finance/chart-accounts-ui-design.html',
          note: 'واجهة تصميم شجرة — مكملة لدليل الحسابات'
        },
        { id: 'cost-centers', label: 'مراكز التكلفة', status: 'coming_soon', href: null },
        { id: 'expenses', label: 'المصروفات', status: 'operational', href: '/finance/expenses.html' },
        { id: 'journals', label: 'القيود المحاسبية', status: 'operational', href: '/finance/journal.html', settingsDoc: 'journal-entries' },
        { id: 'checks', label: 'دورة الشيكات', status: 'coming_soon', href: null },
        {
          id: 'accounting-assets',
          label: 'إدارة الأصول المحاسبية',
          status: 'partial',
          href: '/finance/unified-accounting-overview.html',
          note: 'لوحة تكامل/عرض أكثر من تشغيل محاسبي كامل'
        },
        {
          id: 'payroll-link',
          label: 'الربط بكشوف الرواتب والدفعات',
          status: 'partial',
          href: '/finance/payroll-runs.html',
          note: 'يفتح كشوف الرواتب — جسر GL الكامل مرحلة لاحقة'
        }
      ]
    },
    {
      id: 'budget',
      label: 'الميزانية',
      icon: 'fa-chart-pie',
      pages: [
        { id: 'budget-setup', label: 'إعداد الميزانيات', status: 'operational', href: '/finance/budgets.html' },
        {
          id: 'budget-coa',
          label: 'دليل الحسابات المرتبط بها',
          status: 'partial',
          href: '/finance/chart-of-accounts.html',
          note: 'رابط لدليل الحسابات العام — ليس ربط ميزانية مخصصًا'
        },
        {
          id: 'estimates',
          label: 'التقديرات المالية',
          status: 'partial',
          href: '/finance/budgets.html',
          note: 'ضمن صفحة الميزانيات — ليست وحدة تقديرات منفصلة'
        },
        {
          id: 'actual-vs-plan',
          label: 'مقارنة الفعلي بالمخطط',
          status: 'partial',
          href: '/finance/budgets.html',
          note: 'عرض/انحرافات ضمن الميزانيات — مقارنة تلقائية من القيود لاحقًا'
        },
        { id: 'variances', label: 'متابعة الانحرافات', status: 'operational', href: '/finance/budgets.html' }
      ]
    },
    {
      id: 'customers',
      label: 'العملاء',
      icon: 'fa-user-tie',
      pages: [
        { id: 'customer-followup', label: 'متابعة العملاء', status: 'operational', href: '/finance/customers.html', settingsDoc: 'customers' },
        { id: 'loyalty', label: 'نقاط الولاء', status: 'coming_soon', href: null },
        { id: 'subscriptions', label: 'الاشتراكات والعضويات', status: 'coming_soon', href: null },
        { id: 'points-balances', label: 'النقاط والأرصدة', status: 'coming_soon', href: null },
        { id: 'insurance', label: 'التأمينات', status: 'coming_soon', href: null }
      ]
    },
    {
      id: 'hr-links',
      label: 'الموارد البشرية',
      icon: 'fa-users',
      pages: [
        {
          id: 'hr-personnel',
          label: 'شؤون الموظفين',
          status: 'operational',
          href: '/hr/employee-360',
          note: 'رابط تكامل — القسم الأساسي: الموارد البشرية'
        },
        {
          id: 'hr-requests',
          label: 'إدارة الطلبات',
          status: 'operational',
          href: '/hr/my-requests',
          note: 'رابط تكامل — القسم الأساسي: الموارد البشرية'
        },
        {
          id: 'hr-salaries',
          label: 'إدارة المرتبات',
          status: 'operational',
          href: '/hr/payroll-hub',
          note: 'رابط تكامل — القسم الأساسي: الموارد البشرية'
        },
        {
          id: 'hr-contracts',
          label: 'العقود المالية/التجارية',
          status: 'partial',
          href: '/finance/contracts.html',
          note: 'عقود مالية في finance/contracts — ليست عقود عمل موظفين'
        },
        {
          id: 'hr-attendance',
          label: 'الحضور والانصراف',
          status: 'operational',
          href: '/hr/attendance-departure',
          note: 'رابط تكامل — القسم الأساسي: الموارد البشرية'
        }
      ]
    },
    {
      id: 'tasks-projects',
      label: 'المهام والمشاريع',
      icon: 'fa-diagram-project',
      pages: [
        { id: 'tasks', label: 'المهام', status: 'coming_soon', href: null },
        { id: 'projects', label: 'المشاريع', status: 'coming_soon', href: null },
        { id: 'project-costing', label: 'ربط المصروفات والإيرادات والتكاليف بالمشاريع', status: 'coming_soon', href: null }
      ]
    },
    {
      id: 'auto-journals',
      label: 'قيود البنود المؤتمتة',
      icon: 'fa-robot',
      pages: [
        { id: 'auto-rules', label: 'قواعد توليد القيود تلقائيًا', status: 'coming_soon', href: null },
        { id: 'op-account-map', label: 'ربط أنواع العمليات بالحسابات', status: 'coming_soon', href: null },
        {
          id: 'pre-post-review',
          label: 'مراجعة القيود قبل الترحيل',
          status: 'partial',
          href: '/finance/journal.html',
          note: 'مراجعة عبر دفتر القيود — بلا محرك قواعد مؤتمت'
        },
        { id: 'exec-log', label: 'سجل التنفيذ والأخطاء', status: 'coming_soon', href: null }
      ]
    },
    {
      id: 'gov-services',
      label: 'الخدمات الحكومية',
      icon: 'fa-landmark',
      pages: [
        {
          id: 'gov-integrations',
          label: 'الخدمات والتكاملات الحكومية المصرح بها',
          status: 'coming_soon',
          href: null,
          note: 'لا تكامل وهمي — يُفعَّل بعد اعتماد المفاتيح'
        }
      ]
    },
    {
      id: 'operations',
      label: 'التشغيل',
      icon: 'fa-gears',
      pages: [
        { id: 'work-orders', label: 'أوامر الشغل', status: 'coming_soon', href: null },
        { id: 'workflow', label: 'دورة العمل', status: 'coming_soon', href: null },
        { id: 'bookings', label: 'الحجوزات', status: 'coming_soon', href: null },
        { id: 'rentals', label: 'إدارة الإيجارات والوحدات', status: 'coming_soon', href: null },
        { id: 'lease-contracts', label: 'عقود الإيجار', status: 'coming_soon', href: null },
        { id: 'time-tracking', label: 'تتبع الوقت', status: 'coming_soon', href: null },
        { id: 'manufacturing', label: 'إدارة التصنيع', status: 'coming_soon', href: null }
      ]
    },
    {
      id: 'reports',
      label: 'التقارير',
      icon: 'fa-chart-column',
      pages: [
        {
          id: 'report-view',
          label: 'عرض التقارير',
          status: 'partial',
          href: '/finance/financial-reports-ai-journal.html',
          note: 'تقارير مجمّعة جزئية — ليست مركز تقارير موحّدًا'
        },
        { id: 'report-export', label: 'تصدير التقارير', status: 'coming_soon', href: null },
        { id: 'pnl', label: 'تقارير الأرباح والخسائر', status: 'operational', href: '/finance/income-statement.html' },
        { id: 'balance-sheet', label: 'الميزانية العمومية', status: 'operational', href: '/finance/balance-sheet.html' },
        { id: 'cashflow', label: 'التدفقات النقدية', status: 'operational', href: '/finance/cashflow-summary.html' },
        {
          id: 'trial-balance',
          label: 'ميزان المراجعة',
          status: 'partial',
          href: '/finance/account-balances.html',
          note: 'أرصدة حسابات — ليست ميزان مراجعة تقليديًا كاملًا'
        },
        {
          id: 'income-expense',
          label: 'تقارير الإيرادات والمصروفات',
          status: 'partial',
          href: '/finance/expenses.html',
          note: 'يفتح المصروفات — ليست حزمة تقارير إيراد/مصروف منفصلة'
        },
        {
          id: 'ar-ap-stock',
          label: 'تقارير العملاء والموردين والمخزون',
          status: 'partial',
          href: '/finance/ar-aging.html',
          note: 'أعمار ذمم — بلا تقارير مخزون/موردين مكتملة'
        }
      ]
    },
    {
      id: 'settings',
      label: 'الإعدادات',
      icon: 'fa-gear',
      pages: [
        {
          id: 'page-settings',
          label: 'إعدادات الصفحات',
          status: 'operational',
          href: '/finance/leadership-page-settings.html',
          note: '13 إعدادًا محفوظًا. الأيقونة تفتح العملية المرتبطة عند وجودها'
        },
        {
          id: 'finance-settings-hub',
          label: 'مركز إعدادات النظام المالي',
          status: 'partial',
          href: '/modules/settings',
          note: 'مركز وحدات عام — ليس إعدادات مالية مكتملة لكل مستند'
        },
        {
          id: 'numbering',
          label: 'أنظمة الترقيم',
          status: 'operational',
          href: '/settings/numbering-systems',
          note: 'ترقيم Enterprise عام'
        },
        {
          id: 'print-templates',
          label: 'قوالب الطباعة',
          status: 'operational',
          href: '/settings/print-templates',
          note: 'قوالب طباعة عامة — ليست إعدادات مستند مبيعات مخصصًا بعد'
        }
      ]
    }
  ];

  /** PR #182 finance functions re-surfaced on Finance (keep HR copies; do not delete). */
  const QUICK_ACCESS = [
    { id: 'qa-expenses', label: 'إدارة المصروفات', icon: 'fa-receipt', href: '/finance/expenses.html', status: 'operational' },
    { id: 'qa-journal', label: 'مركز القيود المحاسبية', icon: 'fa-book', href: '/finance/journal.html', status: 'operational' },
    {
      id: 'qa-accounting',
      label: 'التكامل المحاسبي',
      icon: 'fa-network-wired',
      href: '/finance/unified-accounting-overview.html',
      status: 'partial',
      note: 'لوحة عرض/تنقل — تغطية جزئية'
    },
    { id: 'qa-payments', label: 'المدفوعات', icon: 'fa-money-check-dollar', href: '/finance/payments.html', status: 'operational' },
    {
      id: 'qa-invoices',
      label: 'إدارة الفواتير',
      icon: 'fa-file-invoice-dollar',
      href: '/finance/invoices-budgets-master.html',
      status: 'operational',
      note: 'إنشاء/تعديل/حذف + سداد مخصص + خطة دفع + ميزانية'
    }
  ];

  const AMBIGUOUS_CASES = [
    {
      id: 'workforce',
      label: 'تخطيط القوى العاملة',
      decision: 'يبقى في HR فقط',
      href: '/hr/workforce-planning',
      reason: 'وظيفة موارد بشرية — ليست محاسبة تشغيلية'
    },
    {
      id: 'custody',
      label: 'العهد المالية / العهد',
      decision: 'تبقى في HR فقط',
      href: '/hr/assets-custodies',
      reason: 'نفس صفحة HR والعهد الوظيفية — لا تكرار في المالية'
    },
    {
      id: 'trips',
      label: 'رحلات العمل',
      decision: 'تبقى في HR فقط',
      href: '/hr/operations',
      reason: 'بوابة عمليات HR — ليست وحدة مالية مستقلة'
    }
  ];

  /** Image-2 page settings hub (13). All persist via /finance/page-settings → PostgreSQL. */
  const PAGE_SETTINGS = [
    {
      id: 'print',
      label: 'إعدادات الطباعة',
      icon: 'fa-print',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=print',
      transactionHref: '/finance/invoices-budgets-master.html',
      note: 'تُطبَّق عند طباعة صفحة الفواتير'
    },
    {
      id: 'quotes',
      label: 'عروض الأسعار',
      icon: 'fa-file-signature',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=quotes',
      transactionHref: '/finance/sales-quotes.html',
      note: 'بادئة الرقم ومدة الصلاحية والضريبة الافتراضية'
    },
    {
      id: 'sales-invoices',
      label: 'فواتير المبيعات',
      icon: 'fa-file-invoice-dollar',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=sales-invoices',
      transactionHref: '/finance/invoices-budgets-master.html',
      note: 'تُطبَّق على إنشاء فواتير /finance/invoices'
    },
    {
      id: 'purchase-orders',
      label: 'أوامر الشراء',
      icon: 'fa-cart-flatbed',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=purchase-orders',
      transactionHref: '/finance/purchase-orders.html',
      note: 'تُطبَّق بعد الحفظ: البادئة والمورد والاعتماد'
    },
    {
      id: 'purchase-invoices',
      label: 'فواتير المشتريات',
      icon: 'fa-file-invoice',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=purchase-invoices',
      transactionHref: '/finance/purchase-orders.html',
      note: 'تُطبَّق على فاتورة المورد بعد حفظ الإعداد'
    },
    {
      id: 'simple-invoices',
      label: 'الفواتير البسيطة',
      icon: 'fa-receipt',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=simple-invoices',
      transactionHref: '/finance/invoices-budgets-master.html',
      note: 'تُطبَّق عند اختيار نوع الفاتورة البسيطة'
    },
    {
      id: 'vouchers',
      label: 'السندات',
      icon: 'fa-money-check-dollar',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=vouchers',
      transactionHref: '/finance/receivables-collections.html',
      note: 'تُطبَّق على سند القبض بعد حفظ الإعداد'
    },
    {
      id: 'credit-notes',
      label: 'الإشعارات الدائنة',
      icon: 'fa-file-circle-minus',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=credit-notes',
      transactionHref: '/finance/document-notes.html?type=credit',
      note: 'إنشاء إشعار دائن محفوظ. لا قيد آلي'
    },
    {
      id: 'debit-notes',
      label: 'الإشعارات المدينة',
      icon: 'fa-file-circle-plus',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=debit-notes',
      transactionHref: '/finance/document-notes.html?type=debit',
      note: 'إنشاء إشعار مدين محفوظ. لا قيد آلي'
    },
    {
      id: 'journal-entries',
      label: 'القيود المحاسبية',
      icon: 'fa-book',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=journal-entries',
      transactionHref: '/finance/journal.html',
      note: 'تُطبَّق عند إنشاء القيود (التوازن والوصف والتاريخ)'
    },
    {
      id: 'products',
      label: 'المنتجات',
      icon: 'fa-boxes-stacked',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=products',
      transactionHref: '/finance/leadership-doc-settings.html?doc=products',
      note: 'الإعداد محفوظ. سجل الأصناف التشغيلي على فرع المخزون'
    },
    {
      id: 'customers',
      label: 'العملاء',
      icon: 'fa-user-group',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=customers',
      transactionHref: '/finance/customers.html',
      note: 'تُطبَّق على إنشاء العملاء'
    },
    {
      id: 'suppliers',
      label: 'الموردين',
      icon: 'fa-truck-field',
      status: 'operational',
      href: '/finance/leadership-doc-settings.html?doc=suppliers',
      transactionHref: '/finance/expenses.html',
      note: 'تُطبَّق على إنشاء الموردين'
    }
  ];

  const STATUS_LABEL = {
    operational: 'تشغيلية',
    partial: 'جزئية',
    coming_soon: 'قيد التطوير'
  };

  /** Expected post-audit status map for regression tests (pageId → status). */
  const AUDIT_STATUS_EXPECTATIONS = {
    'sales.pos': 'coming_soon',
    'sales.quotes': 'operational',
    'sales.promo-offers': 'partial',
    'sales.invoices-quotes': 'operational',
    'sales.installments': 'operational',
    'sales.targets-commissions': 'operational',
    'sales.e-invoice': 'coming_soon',
    'sales.zatca': 'partial',
    'sales.return-policy': 'operational',
    'sales.offers-discounts': 'operational',
    'sales.deposits': 'operational',
    'sales.collection': 'operational',
    'purchases.vendors': 'partial',
    'purchases.purchase-requests': 'partial',
    'purchases.purchase-orders': 'operational',
    'purchases.vendor-quotes': 'partial',
    'purchases.vendor-invoices': 'operational',
    'purchases.receiving': 'partial',
    'inventory.stock-vendors': 'partial',
    'qa.qa-accounting': 'partial',
    'qa.qa-invoices': 'partial',
    'qa.qa-expenses': 'operational',
    'qa.qa-journal': 'operational',
    'qa.qa-payments': 'operational',
    'pagesettings.print': 'operational',
    'pagesettings.quotes': 'operational',
    'pagesettings.sales-invoices': 'operational',
    'pagesettings.purchase-orders': 'operational',
    'pagesettings.purchase-invoices': 'operational',
    'pagesettings.simple-invoices': 'operational',
    'pagesettings.vouchers': 'operational',
    'pagesettings.credit-notes': 'operational',
    'pagesettings.debit-notes': 'operational',
    'pagesettings.journal-entries': 'operational',
    'pagesettings.products': 'operational',
    'pagesettings.customers': 'operational',
    'pagesettings.suppliers': 'operational'
  };

  function resolveHref(page, sectionId) {
    if (page.href) return page.href;
    return comingSoon(sectionId, page.id);
  }

  function flattenPages() {
    const rows = [];
    SECTIONS.forEach((section) => {
      section.pages.forEach((page) => {
        rows.push({
          sectionId: section.id,
          sectionLabel: section.label,
          pageId: page.id,
          pageLabel: page.label,
          status: page.status,
          statusLabel: STATUS_LABEL[page.status] || page.status,
          href: resolveHref(page, section.id),
          note: page.note || ''
        });
      });
    });
    return rows;
  }

  function getSection(id) {
    return SECTIONS.find((s) => s.id === id) || null;
  }

  function getPage(sectionId, pageId) {
    const section = getSection(sectionId);
    if (!section) return null;
    return section.pages.find((p) => p.id === pageId) || null;
  }

  return {
    COMING,
    SECTIONS,
    QUICK_ACCESS,
    AMBIGUOUS_CASES,
    PAGE_SETTINGS,
    STATUS_LABEL,
    AUDIT_STATUS_EXPECTATIONS,
    comingSoon,
    resolveHref,
    flattenPages,
    getSection,
    getPage
  };
});

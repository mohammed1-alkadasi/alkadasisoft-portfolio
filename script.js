/**
 * AlKadasi Soft — Flagship Enterprise Interactive Engine
 * Author: Mohammed Alkadasi (Senior Oracle APEX & Enterprise AI Architect)
 * Contact: +967 771 990 767 | alkadasisw@gmail.com
 */

'use strict';

// ============================================================================
// 1. Contact Configuration (Single Source of Truth)
// ============================================================================
const CONTACT_CONFIG = {
  phoneLocal: '771990767',
  phoneIntl: '967771990767',
  phoneDisplay: '+967 771 990 767',
  email: 'alkadasisw@gmail.com',
  githubUrl: 'https://github.com/mohammed1-alkadasi'
};

// ============================================================================
// 2. Bilingual Dictionary (Arabic RTL & English LTR)
// ============================================================================
const translations = {
  ar: {
    skip_to_content: 'الانتقال إلى المحتوى الرئيسي',
    brand_tag: 'Oracle APEX & AI Architect',
    nav_home: 'الرئيسة',
    nav_capabilities: 'الكفاءات',
    nav_projects: 'الأنظمة',
    nav_architecture: 'المعمارية',
    nav_estimator: 'مخطط المشروع',
    nav_services: 'الخدمات',
    nav_contact: 'تواصل معنا',
    nav_cta: 'استشارة فورية',

    hero_badge: 'مهندس معمارية Oracle APEX المؤسسية ودمج الذكاء الاصطناعي',
    hero_title_prefix: 'نهندس أنظمة مؤسسية',
    hero_title_highlight: 'بأمان بنكي وأداء فائق',
    hero_subtitle: 'شريكك التقني في تصميم وبناء أنظمة الـ ERP الكبرى، تأمين قواعد بيانات Oracle عبر تقنيات العزل VPD، تسريع الأداء لمعالجة ملايين السجلات، ودمج وكلاء الذكاء الاصطناعي مباشرة في بيئة عملك.',
    hero_btn_projects: 'استكشف الأنظمة المنجزة',
    hero_btn_contact: 'تواصل مباشر مع المطور',
    hero_phone_label: 'رقم المطور:',
    hero_sla: 'معايير أمان بنكية VPD & RBAC',
    stat_security: 'عزل فروع ومطابقة معايير',
    stat_latency: 'استجابة SQL بعد الضبط',
    wb_run: 'تشغيل',

    counter_years: 'سنوات خبرة في هندسة أوراكل',
    counter_apps: 'نظام ERP ومؤسسي مكتمل',
    counter_records: 'سجل بيانات معالج بسلاسة',
    counter_satisfaction: 'نسبة استقرار وموثوقية الأنظمة',

    cap_badge: 'القدرات التقنية الجوهرية',
    cap_title: 'كفاءات رائدة في بيئة أوراكل السحابية والمؤسسية',
    cap_subtitle: 'نجمع بين القوة المتوارثة لقواعد بيانات أوراكل وسرعة تطوير Oracle APEX مع أحدث تقنيات الذكاء الاصطناعي.',
    cap1_title: 'هندسة واجهات وتطبيقات Oracle APEX',
    cap1_desc: 'تطوير تطبيقات فائقة السرعة والاستجابة، تخصيص Universal Theme عبر CSS/JS المتقدم، وتصميم تقارير تفاعلية (Interactive Grids/Reports) ونماذج معقدة.',
    cap1_item1: 'تصميم واجهات معاصرة وشاشات تفاعلية ديناميكية',
    cap1_item2: 'تخصيص كامل لـ Universal Theme و CSS مخصص',
    cap1_item3: 'تطوير إضافات Plugins و Dynamic Actions متقدمة',

    cap2_title: 'معمارية قواعد بيانات أوراكل و PL/SQL',
    cap2_desc: 'تصميم المخططات العلاقية المعقدة، كتابة حزم (Packages) وإجراءات مخزنة فائقة الأداء، وضبط استعلامات SQL ومعالجة ملايين السجلات (Tuning & AWR).',
    cap2_item1: 'بناء حزم PL/SQL ضخمة لمنطق الأعمال الداخلي',
    cap2_item2: 'ضبط وتحسين أداء الاستعلامات وفهارس Oracle Text',
    cap2_item3: 'تقسيم الجداول (Partitioning) وإدارة التخزين BLOB',

    cap3_title: 'الأمان المؤسسي والـ Multi-Tenancy (VPD)',
    cap3_desc: 'تطبيق معايير الأمان البنكي عبر سياسات الأمان الافتراضية (Virtual Private Database - VPD) لعزل بيانات الفروع والشركات، وإدارة الصلاحيات الدقيقة (RBAC).',
    cap3_item1: 'عزل كامل لبيانات الشركات المتعددة عبر VPD',
    cap3_item2: 'مصفوفات صلاحيات أمنية دقيقة (Roles & Permissions)',
    cap3_item3: 'سجل تدقيق شامل (Audit Trail) لجميع الحركات الحساسة',

    cap4_title: 'دمج الذكاء الاصطناعي وخدمات REST APIs',
    cap4_desc: 'ربط بيئات أوراكل و APEX مع وكلاء الذكاء الاصطناعي الحديثة عبر Oracle REST Data Services (ORDS)، خوادم FastAPI، وبنوك المعرفة المتجهية (Vector DBs).',
    cap4_item1: 'بناء واجهات REST APIs متوافقة كلياً مع APEX',
    cap4_item2: 'تطوير أنظمة Multi-Agent ذكية لمراقبة القرارات',
    cap4_item3: 'تضمين الذكاء الاصطناعي في نماذج الأعمال اليومية',

    proj_badge: 'معرض الأعمال والأنظمة',
    proj_title: 'أنظمة عملاقة تعمل في بيئات الإنتاج الحقيقية',
    proj_subtitle: 'نماذج من الأنظمة المؤسسية التي تم تصميمها وتطويرها ونشرها بأعلى معايير الموثوقية.',
    filter_all: 'كافة الأنظمة',
    filter_apex: 'أنظمة Oracle APEX & ERP',
    filter_ai: 'الذكاء الاصطناعي Multi-Agent',
    filter_sec: 'الأمان وقواعد البيانات',

    proj1_title: 'نظام ERPSmartCore & ERP University',
    proj1_desc: 'نظام تخطيط موارد مؤسسات ضخم مصمم للجامعات والمؤسسات التعليمية الكبرى؛ يشمل الشؤون الأكاديمية، الفوترة، إدارة الطلاب، ثيمات CSS مخصصة، وعزل الفروع بتقنية VPD.',
    proj2_title: 'AlKadasi AI Intelligence Center',
    proj2_desc: 'منصة ذكاء اصطناعي مؤتمتة متعددة الوكلاء (10 Autonomous Agents) تراقب وتقيم وتوصي بأحدث تقنيات الذكاء الاصطناعي مع واجهة REST API متوافقة مع Oracle APEX.',
    proj3_title: 'Archive Management & ECM System',
    proj3_desc: 'نظام أرشفة إلكتروني مؤسسي متكامل مبني بالكامل داخل Oracle Database مع 14 صفحة APEX، بحث نصي كامل بأوراكل Text، دورة حياة المستندات وسجل تدقيق تفصيلي.',
    proj4_title: 'Dental Clinic & Healthcare ERP',
    proj4_desc: 'نظام متكامل لإدارة المراكز الطبية وعيادات الأسنان يشمل السجلات الإلكترونية، المخططات السنية التفاعلية، مواعيد الأطباء، الفواتير، ومتابعة خطط العلاج.',
    proj5_title: 'Advertising & Media ERP',
    proj5_desc: 'حل مؤسسي لشركات الدعاية والإعلان لإدارة الحملات التسويقية، جدولة شاشات ولوحات الإعلانات الخارجية، وإدارة العقود والأقساط وتحليلات العائد المالي.',
    proj_btn_details: 'عرض التفاصيل المعمارية',
    proj_btn_similar: 'اطلب نظاماً مشابهاً',

    arch_badge: 'التكامل والمعمارية التقنية',
    arch_title: 'معمارية مؤسسية متكاملة قابلة للاستكشاف الحي',
    arch_subtitle: 'اضغط على أي طبقة معمارية لاستعراض تفاصيلها الهندسية أو شغّل محاكاة تدفق البيانات المباشرة.',
    arch_sim_label: 'محاكاة تدفق البيانات المؤسسية:',
    arch_sim_erp: 'معاملة ERP آمنة',
    arch_sim_ai: 'استعلام وكلاء الذكاء الاصطناعي',
    arch_sim_vpd: 'فحص عزل الفروع VPD',
    arch_node1_title: 'واجهات المستخدم الحديثة',
    arch_node1_desc: 'صفحات Oracle APEX سريعة الاستجابة، Universal Theme معدل، وتطبيقات ويب حديثة.',
    arch_node2_title: 'بوابة الربط و REST Services',
    arch_node2_desc: 'خوادم ORDS و FastAPI للتبادل اللحظي للبيانات المشفرة JSON ومصادقة OAuth2.',
    arch_node3_title: 'طبقة المنطق والأمان (VPD)',
    arch_node3_desc: 'حزم PL/SQL وسياسات أمان Virtual Private Database لعزل الفروع متعددة المستأجرين.',
    arch_node4_title: 'قواعد البيانات ونواة الذكاء',
    arch_node4_desc: 'Oracle Database 19c/23ai مع معالجة المتجهات (AI Vector Search) ووكلاء الذكاء.',

    est_badge: 'مخطط المواصفات الذكي',
    est_title: 'صمّم مخطط نظامك المعماري خلال ثوانٍ',
    est_subtitle: 'اختر نوع المشروع والوحدات المطلوبة لنقترح لك المعمارية المثالية ونرسلها مباشرة للمطور عبر واتساب.',
    est_step1: '1. نوع الحل المؤسسي',
    est_type_erp: 'نظام ERP متكامل',
    est_type_apex: 'تطوير / تحديث APEX',
    est_type_ecm: 'أرشفة إلكترونية ECM',
    est_type_ai: 'منصة ذكاء اصطناعي',
    est_step2: '2. الميزات والقدرات المطلوبة (متعدد)',
    est_feat_vpd: 'عزل فروع VPD Security',
    est_feat_theme: 'ثيم عصري مخصص UX/UI',
    est_feat_ai: 'وكلاء ذكاء اصطناعي AI',
    est_feat_ords: 'ربط REST APIs / ORDS',
    est_feat_bi: 'لوحات تحكم وتقارير تنفيذية',
    est_feat_tuning: 'ضبط أداء AWR & Indexing',
    est_step3: '3. حجم المؤسسة ونطاق التشغيل',
    est_scale_small: 'منشأة / عيادة',
    est_scale_medium: 'شركة متعددة الفروع',
    est_scale_enterprise: 'مؤسسة كبرى / جامعة',
    est_timeline_label: 'المدة التقديرية للتنفيذ',
    est_security_label: 'مستوى الأمان والموثوقية',
    est_stack_label: 'المكدس التقني المقترح (Recommended Stack):',
    est_cta_btn: 'أرسل هذا المخطط عبر واتساب (771990767)',

    serv_badge: 'خدماتنا ومنهجية التنفيذ',
    serv_title: 'حلول استشارية وتطويرية مخصصة لأعمالك',
    serv_subtitle: 'نساعد الشركات والمؤسسات على تحويل عملياتها المعقدة إلى أنظمة رقمية سريعة وموثوقة.',
    proc1_title: 'التحليل وهندسة ERD',
    proc1_desc: 'دراسة العمليات ورسم المخطط العلاقي وسياسات الأمان.',
    proc2_title: 'بناء PL/SQL و VPD',
    proc2_desc: 'كتابة حزم الأعمال وعزل الفروع بصلاحيات دقيقة.',
    proc3_title: 'واجهات APEX العصرية',
    proc3_desc: 'تصميم شاشات وتقارير تفاعلية متجاوبة وسريعة.',
    proc4_title: 'اختبار AWR والإطلاق',
    proc4_desc: 'ضبط الأداء تحت الضغط والتشغيل الإنتاجي الآمن.',
    serv1_title: 'تطوير أنظمة ERP مخصصة',
    serv1_desc: 'بناء وتفصيل حلول تخطيط موارد المؤسسات وفق الاحتياجات الدقيقة لمنشأتك، مع ربط كافة الأقسام المالية والإدارية واللوجستية في لوحة تحكم واحدة.',
    serv2_title: 'تحديث وترقية تطبيقات Oracle APEX',
    serv2_desc: 'إعادة هيكلة واجهات وتطبيقات APEX أو Oracle Forms القديمة ونقلها إلى أحدث الإصدارات مع تطبيق واجهات عصرية (Modern UX/UI) تدعم كافة الأجهزة.',
    serv3_title: 'فحص وضبط أداء قواعد البيانات (Performance Tuning)',
    serv3_desc: 'تحليل استعلامات SQL البطيئة، إعادة تصميم الفهارس، قراءة تقارير AWR، وتحسين استهلاك الذاكرة والمعالج لتسريع الاستجابة بأضعاف مضاعفة.',
    serv4_title: 'دمج الذكاء الاصطناعي مع أنظمة المؤسسات',
    serv4_desc: 'إضافة قدرات الذكاء الاصطناعي التوليدي، البحث المتجهي، ووكلاء الأتمتة المستقلين مباشرة داخل واجهات وتطبيقات Oracle APEX.',
    serv_inquire: 'طلب هذه الخدمة',

    contact_badge: 'بدء التعاون',
    contact_title: 'هل لديك مشروع أو تحتاج استشارة متخصصة؟',
    contact_subtitle: 'تواصل معنا مباشرة لنناقش متطلبات نظامك ونحدد أفضل الحلول المعمارية والتقنية لتنفيذه.',
    contact_direct_title: 'قنوات التواصل المباشرة مع المطور',
    contact_available: 'متاح الآن',
    channel_wa_title: 'واتساب مباشر للمطور',
    channel_phone_title: 'اتصال هاتفي مباشر',
    channel_mail_title: 'البريد الإلكتروني المهني',
    channel_web_title: 'حساب المطور على GitHub',
    form_name: 'الاسم الكامل',
    form_name_ph: 'اكتب اسمك الكريم',
    form_phone: 'رقم الهاتف / الواتساب (اختياري)',
    form_phone_ph: '+967 7XX XXX XXX',
    form_email: 'البريد الإلكتروني',
    form_email_ph: 'example@domain.com',
    form_type: 'نوع الاستشارة أو المشروع',
    form_type_erp: 'تطوير نظام ERP متكامل',
    form_type_apex: 'تطوير أو ترقية تطبيق Oracle APEX',
    form_type_tuning: 'ضبط أداء واستشارات أوراكل (DB Tuning)',
    form_type_ai: 'دمج حلول الذكاء الاصطناعي',
    form_msg: 'تفاصيل المشروع أو الاستفسار',
    form_msg_ph: 'اشرح لنا باختصار طبيعة النظام المطلوب أو المشكلة التقنية...',
    form_submit: 'إرسال عبر الواتساب فوراً',
    form_submit_mail: 'إرسال عبر البريد الإلكتروني',

    footer_desc: 'الريادة في هندسة وتطوير أنظمة Oracle APEX والحلول المؤسسية المتقدمة وتقنيات الذكاء الاصطناعي.',
    footer_quick_links: 'روابط سريعة',
    footer_services: 'خدماتنا',
    footer_contact_info: 'معلومات الاتصال',
    footer_available: 'متاح للمشاريع والاستشارات',
    footer_rights: 'جميع الحقوق محفوظة © 2026 AlKadasi Soft. تم التطوير بأعلى معايير الجودة المؤسسية.',
    back_to_top: 'العودة للأعلى ↑',

    modal_tab_overview: 'نظرة عامة',
    modal_tab_arch: 'المعمارية والأمان',
    modal_tab_metrics: 'المقاييس والنتائج',
    modal_close: 'إغلاق',
    modal_request_btn: 'اطلب نظاماً مشابهاً عبر واتساب',
    cmd_placeholder: 'ابحث عن قسم، مشروع، أو إجراء سريع...',

    toast_copied: 'تم النسخ إلى الحافظة بنجاح:',
    toast_theme_dark: 'تم تفعيل الوضع الليلي الاحترافي',
    toast_theme_light: 'تم تفعيل الوضع النهاري',
    toast_lang_switched: 'تم التبديل إلى اللغة العربية',
    toast_form_error: 'يرجى كتابة الاسم الكامل وتفاصيل المشروع أولاً',
    toast_wa_opening: 'جاري فتح محادثة واتساب المباشرة مع المطور (771990767)...',
    toast_mail_opening: 'جاري فتح تطبيق البريد الإلكتروني...',
    toast_service_selected: 'تم اختيار الخدمة في نموذج التواصل — أكمل تفاصيلك أدناه'
  },

  en: {
    skip_to_content: 'Skip to main content',
    brand_tag: 'Oracle APEX & AI Architect',
    nav_home: 'Home',
    nav_capabilities: 'Capabilities',
    nav_projects: 'Systems',
    nav_architecture: 'Architecture',
    nav_estimator: 'Scope Planner',
    nav_services: 'Services',
    nav_contact: 'Contact',
    nav_cta: 'Consultation',

    hero_badge: 'Senior Oracle APEX Enterprise Architect & AI Specialist',
    hero_title_prefix: 'Engineering Enterprise',
    hero_title_highlight: 'Banking-Grade Systems',
    hero_subtitle: 'Your technical partner for mission-critical ERP platforms, banking-grade Oracle VPD database isolation, sub-second query tuning across millions of records, and autonomous multi-agent AI integration.',
    hero_btn_projects: 'Explore Systems',
    hero_btn_contact: 'Direct WhatsApp',
    hero_phone_label: 'Developer:',
    hero_sla: 'Banking-Grade VPD & RBAC',
    stat_security: 'VPD Isolation & Compliance',
    stat_latency: 'Tuned SQL Response',
    wb_run: 'Run',

    counter_years: 'Years of Oracle Mastery',
    counter_apps: 'Production ERP Systems',
    counter_records: 'Records Processed Seamlessly',
    counter_satisfaction: 'Production Uptime & Stability',

    cap_badge: 'Core Technical Pillars',
    cap_title: 'Proven Excellence in Oracle Cloud & Enterprise Ecosystems',
    cap_subtitle: 'Fusing the battle-tested resilience of Oracle Databases with rapid APEX engineering and next-generation AI agents.',
    cap1_title: 'Oracle APEX Enterprise Engineering',
    cap1_desc: 'Crafting ultra-responsive applications, deep Universal Theme engineering with custom CSS/JS, and high-throughput Interactive Grids, reports, and master-detail forms.',
    cap1_item1: 'Modern executive UX and dynamic interactive screens',
    cap1_item2: 'Bespoke Universal Theme & design system engineering',
    cap1_item3: 'Custom APEX plugins & sophisticated Dynamic Actions',

    cap2_title: 'Oracle Database Architecture & PL/SQL',
    cap2_desc: 'Designing intricate relational schemas, modular PL/SQL business packages, sub-second query tuning (AWR/ASH), partitioning, and high-volume BLOB pipelines.',
    cap2_item1: 'Large-scale PL/SQL packages for transactional core logic',
    cap2_item2: 'Execution plan optimization & Oracle Text indexing',
    cap2_item3: 'Table partitioning & secure in-database BLOB storage',

    cap3_title: 'Enterprise Multi-Tenancy & VPD Hardening',
    cap3_desc: 'Enforcing banking-grade Virtual Private Database (VPD) row-level security policies to isolate branches and tenants seamlessly, backed by fine-grained RBAC.',
    cap3_item1: 'Zero-leak multi-tenant isolation via VPD policies',
    cap3_item2: 'Granular RBAC role & permission matrices',
    cap3_item3: 'Immutable audit trails for every sensitive transaction',

    cap4_title: 'Enterprise AI & RESTful Microservices',
    cap4_desc: 'Connecting Oracle APEX with autonomous AI agents and modern microservices via ORDS, FastAPI gateways, vector databases (Qdrant), and Docker pipelines.',
    cap4_item1: 'APEX-ready OAuth2 / JSON RESTful endpoints',
    cap4_item2: 'Multi-agent autonomous decision intelligence',
    cap4_item3: 'Practical GenAI embedded into daily corporate workflows',

    proj_badge: 'Proven Production Portfolio',
    proj_title: 'Battle-Tested Systems Powering Real Organizations',
    proj_subtitle: 'Flagship enterprise platforms architected, engineered, and deployed in demanding production environments.',
    filter_all: 'All Systems',
    filter_apex: 'Oracle APEX & ERP',
    filter_ai: 'Multi-Agent AI',
    filter_sec: 'Security & Database',

    proj1_title: 'ERPSmartCore & University ERP',
    proj1_desc: 'Full-lifecycle Academic & Enterprise ERP for universities covering admissions, registrar workflows, billing, custom Universal Theme UX, and VPD multi-branch isolation.',
    proj2_title: 'AlKadasi AI Intelligence Center',
    proj2_desc: 'Automated Multi-Agent AI platform powered by 10 autonomous specialist agents that track, benchmark, and recommend AI tools with APEX-native REST APIs.',
    proj3_title: 'Archive Management & ECM System',
    proj3_desc: 'Enterprise Content Management built 100% natively inside Oracle Database with 14 APEX pages, Oracle Text full-text OCR search, lifecycle states, and audit logs.',
    proj4_title: 'Dental Clinic & Healthcare ERP',
    proj4_desc: 'End-to-end medical ERP for dental clinics and medical centers featuring interactive digital dental charts, doctor queues, billing, and clinical tracking.',
    proj5_title: 'Advertising & Media ERP',
    proj5_desc: 'Specialized ERP for outdoor billboard networks and media agencies covering slot matrix scheduling, digital campaigns, automated contracts, and yield analytics.',
    proj_btn_details: 'Architecture Details',
    proj_btn_similar: 'Request Similar',

    arch_badge: 'Enterprise System Blueprint',
    arch_title: 'Interactive Four-Tier Resilient Architecture',
    arch_subtitle: 'Click any tier to inspect its engineering specs or trigger a live end-to-end data flow simulation.',
    arch_sim_label: 'Simulate Live Enterprise Request:',
    arch_sim_erp: 'Secure ERP Transaction',
    arch_sim_ai: 'AI Multi-Agent Query',
    arch_sim_vpd: 'VPD Isolation Check',
    arch_node1_title: 'Modern Client Interfaces',
    arch_node1_desc: 'Responsive Oracle APEX 24.x Universal Theme pages, bespoke CSS systems, and executive dashboards.',
    arch_node2_title: 'ORDS & API Gateway',
    arch_node2_desc: 'Encrypted microservices, FastAPI gateways, and real-time JSON web credentials with OAuth2.',
    arch_node3_title: 'Logic & Security (VPD)',
    arch_node3_desc: 'Modular PL/SQL packages, Row-Level Security (VPD) multi-tenant scoping, and audit layers.',
    arch_node4_title: 'Oracle DB Core & AI',
    arch_node4_desc: 'Oracle Database 19c/23ai, AI Vector Search, automated retention, and multi-agent processors.',

    est_badge: 'Interactive Scope Blueprint',
    est_title: 'Configure Your Enterprise Blueprint in Seconds',
    est_subtitle: 'Select your target system and technical capabilities to generate a tailored Oracle architecture and send it directly via WhatsApp.',
    est_step1: '1. Enterprise Solution Type',
    est_type_erp: 'Full Custom ERP',
    est_type_apex: 'APEX Build / Upgrade',
    est_type_ecm: 'ECM Archiving Suite',
    est_type_ai: 'Multi-Agent AI Hub',
    est_step2: '2. Required Capabilities (Multi-Select)',
    est_feat_vpd: 'VPD Multi-Branch Security',
    est_feat_theme: 'Bespoke Modern UX/UI',
    est_feat_ai: 'Autonomous AI Agents',
    est_feat_ords: 'REST APIs / ORDS Sync',
    est_feat_bi: 'Executive KPI Dashboards',
    est_feat_tuning: 'AWR Tuning & Indexing',
    est_step3: '3. Organization Scale',
    est_scale_small: 'Clinic / SMB',
    est_scale_medium: 'Multi-Branch Corp',
    est_scale_enterprise: 'Enterprise / University',
    est_timeline_label: 'Estimated Delivery Window',
    est_security_label: 'Security & Resilience Grade',
    est_stack_label: 'Recommended Engineering Stack:',
    est_cta_btn: 'Send Blueprint via WhatsApp (771990767)',

    serv_badge: 'Services & Delivery Methodology',
    serv_title: 'Tailored Engineering & Senior Advisory',
    serv_subtitle: 'Transforming complex organizational operations into resilient, lightning-fast digital platforms.',
    proc1_title: 'Discovery & ERD Modeling',
    proc1_desc: 'Workflow analysis, relational modeling, and security boundaries.',
    proc2_title: 'PL/SQL & VPD Core',
    proc2_desc: 'Transactional business packages with strict tenant isolation.',
    proc3_title: 'Modern APEX UX',
    proc3_desc: 'Responsive executive interfaces and interactive reporting.',
    proc4_title: 'AWR Load Test & Go-Live',
    proc4_desc: 'Performance tuning under load and zero-downtime rollout.',
    serv1_title: 'Custom Enterprise ERP Development',
    serv1_desc: 'End-to-end ERP platforms tailored to your exact organizational structure, unifying finance, HR, operations, and reporting in one command center.',
    serv2_title: 'Oracle APEX Modernization & Redesign',
    serv2_desc: 'Upgrading legacy APEX or Oracle Forms systems to modern 24.x releases with contemporary UX/UI, mobile responsiveness, and modular codebases.',
    serv3_title: 'Database Performance Tuning (AWR)',
    serv3_desc: 'Deep SQL refactoring, composite indexing, execution plan analysis, and memory tuning to accelerate response times by up to 10x.',
    serv4_title: 'Enterprise AI & Agent Integration',
    serv4_desc: 'Embedding generative AI, semantic vector search, and multi-agent automation pipelines directly into Oracle APEX workflows.',
    serv_inquire: 'Request This Service',

    contact_badge: 'Start a Conversation',
    contact_title: 'Have an Enterprise Project or Need Senior Consultation?',
    contact_subtitle: 'Reach out directly to discuss architecture feasibility, performance bottlenecks, or your next ERP launch.',
    contact_direct_title: 'Direct Developer Channels',
    contact_available: 'Available Now',
    channel_wa_title: 'Direct Developer WhatsApp',
    channel_phone_title: 'Direct Phone Call',
    channel_mail_title: 'Direct Business Email',
    channel_web_title: 'Developer GitHub Profile',
    form_name: 'Full Name',
    form_name_ph: 'Enter your name',
    form_phone: 'Phone / WhatsApp (Optional)',
    form_phone_ph: '+967 7XX XXX XXX',
    form_email: 'Business Email',
    form_email_ph: 'example@domain.com',
    form_type: 'Project or Consultation Type',
    form_type_erp: 'Complete Custom ERP System',
    form_type_apex: 'Oracle APEX Build or Upgrade',
    form_type_tuning: 'Oracle DB Tuning & Security',
    form_type_ai: 'Enterprise AI Integration',
    form_msg: 'Project Details or Inquiry',
    form_msg_ph: 'Briefly describe your requirements, scale, or technical goals...',
    form_submit: 'Send via WhatsApp Now',
    form_submit_mail: 'Send via Email',

    footer_desc: 'Setting the benchmark in Oracle APEX architecture, enterprise ERP engineering, VPD security hardening, and multi-agent AI integration.',
    footer_quick_links: 'Quick Links',
    footer_services: 'Capabilities',
    footer_contact_info: 'Direct Contact',
    footer_available: 'Available for Projects & Consulting',
    footer_rights: '© 2026 AlKadasi Soft. Engineered to enterprise standards.',
    back_to_top: 'Back to Top ↑',

    modal_tab_overview: 'Overview',
    modal_tab_arch: 'Architecture & Security',
    modal_tab_metrics: 'Impact Metrics',
    modal_close: 'Close',
    modal_request_btn: 'Request Similar via WhatsApp',
    cmd_placeholder: 'Search sections, systems, or quick actions...',

    toast_copied: 'Copied to clipboard:',
    toast_theme_dark: 'Obsidian Dark theme activated',
    toast_theme_light: 'Architectural Light theme activated',
    toast_lang_switched: 'Switched to English (LTR)',
    toast_form_error: 'Please enter your name and project details first',
    toast_wa_opening: 'Opening direct WhatsApp chat (+967 771 990 767)...',
    toast_mail_opening: 'Opening your default email client...',
    toast_service_selected: 'Service pre-selected in the contact form below'
  }
};

// ============================================================================
// 3. Hero Interactive Workbench Code Snippets
// ============================================================================
const WORKBENCH_TABS = {
  vpd: {
    raw: `CREATE OR REPLACE PACKAGE BODY PKG_ENTERPRISE_VPD AS
  PROCEDURE init_branch_context(p_branch_id IN NUMBER) IS
  BEGIN
    -- Banking-grade Virtual Private Database isolation
    DBMS_SESSION.SET_CONTEXT('ALKADASI_CTX', 'BRANCH_ID', p_branch_id);
    PKG_AUDIT_LOG.RECORD_SESSION(USER, p_branch_id, SYS_CONTEXT('USERENV','IP_ADDRESS'));
  END init_branch_context;
END PKG_ENTERPRISE_VPD;`,
    html: [
      `<span class="tok-kw">CREATE OR REPLACE PACKAGE BODY</span> <span class="tok-fn">PKG_ENTERPRISE_VPD</span> <span class="tok-kw">AS</span>`,
      `  <span class="tok-kw">PROCEDURE</span> <span class="tok-fn">init_tenant</span>(p_id <span class="tok-kw">IN</span> NUMBER) <span class="tok-kw">IS</span>`,
      `  <span class="tok-kw">BEGIN</span>`,
      `    <span class="tok-cm">-- Banking-grade Virtual Private Database (RLS)</span>`,
      `    DBMS_SESSION.<span class="tok-fn">SET_CONTEXT</span>(<span class="tok-str">'ALKADASI_CTX'</span>,<span class="tok-str">'BRANCH'</span>,p_id);`,
      `    PKG_AUDIT_LOG.<span class="tok-fn">RECORD_SESSION</span>(<span class="tok-str">'APEX_PUBLIC'</span>, p_id);`,
      `  <span class="tok-kw">END</span> init_tenant;`,
      `<span class="tok-kw">END</span> PKG_ENTERPRISE_VPD;`
    ],
    simSteps: [
      'Compiling PKG_ENTERPRISE_VPD against Oracle DB 23ai...',
      'Applying RLS policy: BRANCH_ID = SYS_CONTEXT(ALKADASI_CTX)...',
      '✔ Branch #101 isolated (0 cross-tenant leaks) • 11ms'
    ],
    metric: 'Latency: 11ms • VPD ACTIVE'
  },
  ai: {
    raw: `POST /ords/alkadasi/v1/ai/evaluate HTTP/2
Authorization: Bearer <OAuth2_APEX_Token>
{
  "orchestrator": "AlKadasi-AI-Center",
  "active_agents": 10,
  "vector_store": "Qdrant-v1.12",
  "apex_region": "P10_EXEC_INSIGHTS",
  "confidence": 0.986
}`,
    html: [
      `<span class="tok-kw">POST</span> <span class="tok-str">/ords/alkadasi/v1/ai/evaluate</span> <span class="tok-cm">HTTP/2</span>`,
      `<span class="tok-fn">Authorization</span>: Bearer &lt;OAuth2_APEX_Token&gt;`,
      `{`,
      `  <span class="tok-fn">"orchestrator"</span>: <span class="tok-str">"AlKadasi-AI-Center"</span>,`,
      `  <span class="tok-fn">"active_agents"</span>: <span class="tok-num">10</span>,`,
      `  <span class="tok-fn">"vector_store"</span>: <span class="tok-str">"Qdrant-v1.12"</span>,`,
      `  <span class="tok-fn">"apex_region"</span>: <span class="tok-str">"P10_EXEC_INSIGHTS"</span>,`,
      `  <span class="tok-fn">"confidence"</span>: <span class="tok-num">0.986</span>`,
      `}`
    ],
    simSteps: [
      'Authenticating APEX Web Credential via OAuth2...',
      'Dispatching query to 10 autonomous specialist agents...',
      '✔ 200 OK • JSON payload streamed to APEX IG • 42ms'
    ],
    metric: '10 Agents Online • 42ms'
  },
  awr: {
    raw: `SELECT /*+ INDEX_FFS(t IDX_LEDGER_BRANCH_DT) */
       branch_id, SUM(net_amount) AS total_rev
  FROM erp_gl_transactions t
 WHERE fiscal_year = 2026
   AND status = 'POSTED'
 GROUP BY branch_id;
-- Execution Plan: Cost 142 (Down from 18,940) | 14ms`,
    html: [
      `<span class="tok-kw">SELECT</span> <span class="tok-cm">/*+ INDEX_FFS(t IDX_LEDGER_BRANCH_DT) */</span>`,
      `       branch_id, <span class="tok-fn">SUM</span>(net_amount) <span class="tok-kw">AS</span> total_rev`,
      `  <span class="tok-kw">FROM</span> erp_gl_transactions t`,
      ` <span class="tok-kw">WHERE</span> fiscal_year = <span class="tok-num">2026</span>`,
      `   <span class="tok-kw">AND</span> status = <span class="tok-str">'POSTED'</span>`,
      ` <span class="tok-kw">GROUP BY</span> branch_id;`,
      `<span class="tok-cm">-- AWR Plan Cost: 142 (down from 18,940) • 50M rows</span>`
    ],
    simSteps: [
      'Parsing execution plan & inspecting AWR buffer gets...',
      'Switching Full Table Scan -> Composite Covering Index...',
      '✔ 50M+ rows aggregated in 14ms (9.8x throughput gain)'
    ],
    metric: 'AWR Speedup: 9.8x • 14ms'
  }
};

// ============================================================================
// 4. Architecture Tier Deep Inspector & Flow Scenarios
// ============================================================================
const ARCH_TIERS = {
  1: {
    kicker: 'TIER 01 • PRESENTATION LAYER',
    titleAr: 'واجهات Oracle APEX 24.x وتجربة المستخدم المؤسسية',
    titleEn: 'Oracle APEX 24.x Presentation & Executive UX',
    descAr: 'شاشات تنفيذية متجاوبة مبنية فوق Universal Theme مخصص مع أنظمة تصميم حديثة، Interactive Grids عالية الأداء، ودعم كامل للغتين العربية (RTL) والإنجليزية (LTR).',
    descEn: 'Responsive executive interfaces engineered atop customized Universal Theme CSS frameworks, high-speed Interactive Grids, and full bilingual RTL/LTR symmetry.',
    specs: ['Oracle APEX 24.x', 'Universal Theme CSS/JS', 'WCAG AA Accessible', '< 400ms Render'],
    code: `apex.region("IG_LEDGER").call("getViews","grid");\n// Zero-lag client caching + RTL adaptive layouts`
  },
  2: {
    kicker: 'TIER 02 • API & INTEGRATION GATEWAY',
    titleAr: 'بوابة الخدمات ORDS و FastAPI الآمنة',
    titleEn: 'ORDS & FastAPI Encrypted Integration Gateway',
    descAr: 'طبقة ربط عالية التوافر تتولى تبادل بيانات JSON المشفرة، مصادقة OAuth2/JWT، وتوصيل تطبيقات APEX مع خدمات الذكاء الاصطناعي والأنظمة البنكية الخارجية.',
    descEn: 'High-availability REST gateway orchestrating encrypted JSON payloads, OAuth2/JWT validation, and real-time integration with AI microservices and external gateways.',
    specs: ['ORDS 24.x', 'FastAPI Async', 'OAuth2 + TLS 1.3', 'Rate Limiting'],
    code: `ORDS.DEFINE_HANDLER(p_module_name => 'erp.v1',\n  p_pattern => 'sync/:branch', p_method => 'POST');`
  },
  3: {
    kicker: 'TIER 03 • BUSINESS LOGIC & VPD SECURITY',
    titleAr: 'طبقة منطق الأعمال PL/SQL وعزل الفروع VPD',
    titleEn: 'Modular PL/SQL Core & Virtual Private Database',
    descAr: 'عزل تام لبيانات الفروع والشركات على مستوى صفوف قاعدة البيانات عبر سياسات VPD، مع مصفوفات صلاحيات RBAC دقيقة وسجل تدقيق غير قابل للتعديل.',
    descEn: 'Strict database-level row isolation via Virtual Private Database (VPD) predicates, modular PL/SQL APIs, granular RBAC authorization, and tamper-proof audit logs.',
    specs: ['DBMS_RLS / VPD', 'PL/SQL Packages', 'Fine-Grained RBAC', 'Immutable Audit'],
    code: `DBMS_RLS.ADD_POLICY('ERP','INVOICES','VPD_BRANCH',\n  policy_function => 'PKG_VPD.BRANCH_PREDICATE');`
  },
  4: {
    kicker: 'TIER 04 • ORACLE CORE & AUTONOMOUS AI',
    titleAr: 'نواة Oracle Database 23ai ومحرك الذكاء الاصطناعي',
    titleEn: 'Oracle Database 19c/23ai Core & Multi-Agent AI',
    descAr: 'تخزين مؤسسي عالي الاعتمادية مع تقسيم الجداول (Partitioning)، فهارس Oracle Text، تخزين BLOB الآمن، ومحرك وكلاء ذكاء اصطناعي متصل بقواعد بيانات متجهية.',
    descEn: 'High-reliability relational core featuring table partitioning, Oracle Text OCR indexing, secure BLOB storage, and vector-augmented multi-agent AI reasoning.',
    specs: ['Oracle DB 19c/23ai', 'AI Vector Search', 'Qdrant + Redis', 'AWR Tuned'],
    code: `CREATE VECTOR INDEX idx_kb_vec ON ai_knowledge(emb)\n  ORGANIZATION NEIGHBOR PARTITIONS;`
  }
};

// ============================================================================
// 5. Rich Tabbed Project Case-Study Data
// ============================================================================
const PROJECT_DETAILS = {
  proj1: {
    titleAr: 'نظام ERPSmartCore & ERP University',
    titleEn: 'ERPSmartCore & University ERP Platform',
    tag: 'Oracle APEX 24.x • PL/SQL • VPD Multi-Branch',
    overviewAr: `<h4>نظرة عامة تنفيذية</h4><p>نظام تخطيط موارد مؤسسات متكامل صُمم خصيصاً للجامعات والمؤسسات التعليمية الكبرى لإدارة الدورة الأكاديمية والمالية والإدارية بالكامل من منصة موحدة.</p><ul><li><strong>بوابات متكاملة:</strong> بوابات مخصصة للطلاب، أعضاء هيئة التدريس، التسجيل، والمحاسبة المالية.</li><li><strong>تجربة مستخدم مخصصة:</strong> ثيم مؤسسي متقدم (Universal Theme Custom CSS) يدعم الوضع الليلي والنهاري وكافة الشاشات.</li><li><strong>إدارة شاملة:</strong> القبول والتسجيل، الجداول الدراسية، رصد الدرجات اللحظي، والفوترة والتحصيل الإلكتروني.</li></ul>`,
    overviewEn: `<h4>Executive Overview</h4><p>A comprehensive Academic & Administrative ERP built for large universities, uniting student lifecycle management, registrar operations, financials, and HR in one command platform.</p><ul><li><strong>Role-Specific Portals:</strong> Dedicated portals for students, faculty, registrars, deans, and finance teams.</li><li><strong>Custom Enterprise UX:</strong> Bespoke Universal Theme CSS framework with seamless dark/light and RTL/LTR support.</li><li><strong>End-to-End Automation:</strong> Admissions, dynamic course scheduling, real-time grading, and electronic fee billing.</li></ul>`,
    archAr: `<h4>المعمارية والأمان البنكي</h4><ul><li><strong>عزل الفروع عبر VPD:</strong> تطبيق سياسات Virtual Private Database وربطها بسياق جلسة APEX (SYS_CONTEXT) لضمان استحالة تسرب بيانات أي فرع أو كلية.</li><li><strong>حزم PL/SQL معيارية:</strong> فصل كامل لمنطق الأعمال والقيود المحاسبية داخل حزم قاعدة بيانات عالية الأداء.</li><li><strong>مصفوفة صلاحيات RBAC:</strong> تحكم دقيق على مستوى الصفحة والزر والحقل مع سجل تدقيق كامل لكل حركة.</li></ul>`,
    archEn: `<h4>Architecture & Security</h4><ul><li><strong>VPD Branch Isolation:</strong> Database-enforced Virtual Private Database policies bound to APEX session contexts guaranteeing zero cross-branch exposure.</li><li><strong>Modular PL/SQL Layer:</strong> Clean encapsulation of academic rules and accounting ledgers inside tuned database packages.</li><li><strong>Granular RBAC & Audit:</strong> Page, component, and row-level authorization backed by immutable audit trails.</li></ul>`,
    metricsAr: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">25,000+</strong><span>طالب ومستخدم نشط</span></div><div class="modal-metric-box"><strong dir="ltr">120+</strong><span>شاشة APEX تفاعلية</span></div><div class="modal-metric-box"><strong dir="ltr">&lt; 0.4s</strong><span>متوسط تحميل الصفحة</span></div></div><p>تم تحسين استعلامات التسجيل والنتائج تحت ذروة الضغط الفصلي مع ثبات كامل في الاستجابة بنسبة استقرار 99.9%.</p>`,
    metricsEn: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">25,000+</strong><span>Active Students &amp; Staff</span></div><div class="modal-metric-box"><strong dir="ltr">120+</strong><span>Interactive APEX Pages</span></div><div class="modal-metric-box"><strong dir="ltr">&lt; 0.4s</strong><span>Average Page Load</span></div></div><p>Sustained sub-400ms latency during peak semester registration loads with 99.9% production uptime.</p>`
  },
  proj2: {
    titleAr: 'منصة AlKadasi AI Intelligence Center',
    titleEn: 'AlKadasi AI Intelligence Center',
    tag: '10 Autonomous Agents • FastAPI • Qdrant • ORDS',
    overviewAr: `<h4>نظرة عامة تنفيذية</h4><p>منصة استخبارات تقنية مؤتمتة تعتمد على 10 وكلاء ذكاء اصطناعي متخصصين لجمع وتقييم وتصنيف أحدث نماذج الذكاء الاصطناعي وتقديم توصيات تنفيذية فورية.</p><ul><li><strong>شبكة 10 وكلاء مستقلين:</strong> وكلاء للأخبار، النماذج، التسعير، الأوراق البحثية، أطر العمل، GitHub، خوادم MCP، التقييم، التوصية، والتوجيه الذكي.</li><li><strong>تكامل أصيل مع Oracle APEX:</strong> تغذية مباشرة لشاشات وتقارير APEX عبر واجهات JSON REST قياسية.</li></ul>`,
    overviewEn: `<h4>Executive Overview</h4><p>An autonomous Multi-Agent AI intelligence platform powered by 10 specialized agents that continuously discover, benchmark, and rank emerging AI models and tooling.</p><ul><li><strong>10 Specialist Agents:</strong> Dedicated agents for News, Models, Pricing, Papers, Frameworks, GitHub, MCP, Evaluation, Recommendation, and Routing.</li><li><strong>Native APEX Readiness:</strong> Structured JSON REST APIs designed specifically for Oracle APEX REST Data Sources.</li></ul>`,
    archAr: `<h4>المعمارية والتكامل</h4><ul><li><strong>طبقة FastAPI + ORDS:</strong> واجهات REST عالية الأداء محمية عبر OAuth2 ومصممة للاستهلاك الفوري داخل Oracle APEX.</li><li><strong>البحث المتجهي Qdrant + Redis:</strong> تخزين التضمينات الدلالية مع طبقة كاش فائقة السرعة واسترجاع فوري.</li><li><strong>حاويات Docker معزولة:</strong> نشر سحابي مرن مع مراقبة صحة الوكلاء وتقارير أسبوعية آلية.</li></ul>`,
    archEn: `<h4>Architecture & Integration</h4><ul><li><strong>FastAPI + ORDS Layer:</strong> High-throughput OAuth2-protected REST APIs tailored for zero-friction APEX ingestion.</li><li><strong>Qdrant Vector DB + Redis:</strong> Semantic embeddings store paired with sub-millisecond Redis caching and graceful fallbacks.</li><li><strong>Containerized Orchestration:</strong> Dockerized microservices with health telemetry and automated executive digests.</li></ul>`,
    metricsAr: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">10</strong><span>وكيل ذكاء مستقل</span></div><div class="modal-metric-box"><strong dir="ltr">42ms</strong><span>استجابة API عبر الكاش</span></div><div class="modal-metric-box"><strong dir="ltr">24/7</strong><span>رصد وتقييم مؤتمت</span></div></div><p>تقليص وقت البحث التقني وتقييم الحلول المؤسسية بأكثر من 85% عبر التقارير المؤتمتة والتوصيات الذكية.</p>`,
    metricsEn: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">10</strong><span>Autonomous Agents</span></div><div class="modal-metric-box"><strong dir="ltr">42ms</strong><span>Cached API Latency</span></div><div class="modal-metric-box"><strong dir="ltr">24/7</strong><span>Automated Monitoring</span></div></div><p>Reduced enterprise AI research and technology evaluation turnaround by over 85% via automated synthesis.</p>`
  },
  proj3: {
    titleAr: 'نظام إدارة الوثائق والأرشفة الإلكترونية (Archive ECM)',
    titleEn: 'Archive Management & ECM System',
    tag: 'Oracle 19c/23ai • Oracle Text OCR • BLOB • APEX',
    overviewAr: `<h4>نظرة عامة تنفيذية</h4><p>نظام أرشفة إلكتروني وحوكمة وثائق مؤسسي مبني بنسبة 100% داخل قاعدة بيانات أوراكل مع 14 شاشة APEX تفاعلية وسير عمل اعتمادات متعدد المراحل.</p><ul><li><strong>دورة حياة كاملة للمستند:</strong> مسودة ← تقديم ← مراجعة ← اعتماد ← أرشفة ← إتلاف/إلغاء وفق سياسات الحفظ.</li><li><strong>إدارة الإصدارات التلقائية:</strong> حفظ تاريخ التعديلات ومنع التعارض المتزامن عبر Optimistic Locking.</li></ul>`,
    overviewEn: `<h4>Executive Overview</h4><p>A high-security Enterprise Content Management (ECM) suite built 100% natively inside Oracle Database with 14 tailored APEX pages and multi-stage approval workflows.</p><ul><li><strong>Full Document Lifecycle:</strong> Enforced state machine from Draft → Review → Approval → Archive with retention governance.</li><li><strong>Automated Versioning:</strong> Complete revision history with optimistic locking (ROW_VERSION_ID) preventing overwrites.</li></ul>`,
    archAr: `<h4>المعمارية والأمان</h4><ul><li><strong>تخزين BLOB آمن داخل القاعدة:</strong> التخلص من مخاطر الملفات الخارجية وتوحيد النسخ الاحتياطي والتشفير داخل Oracle DB.</li><li><strong>محرك بحث Oracle Text (CONTEXT):</strong> بحث فوري داخل العناوين والوسوم ومحتوى الـ OCR لملايين الوثائق.</li><li><strong>سجل تدقيق غير قابل للتعديل:</strong> توثيق كل عملية عرض أو تحميل أو تعديل بالوقت والمستخدم وعنوان IP.</li></ul>`,
    archEn: `<h4>Architecture & Security</h4><ul><li><strong>Encrypted In-DB BLOB Storage:</strong> Zero external filesystem exposure with unified Oracle backup and security controls.</li><li><strong>Oracle Text Full-Text Search:</strong> Instant CONTEXT indexing across metadata, tags, and OCR extracted text.</li><li><strong>Immutable Audit Logs:</strong> Every view, download, and state change captured with actor, timestamp, and IP.</li></ul>`,
    metricsAr: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">14</strong><span>صفحة APEX متكاملة</span></div><div class="modal-metric-box"><strong dir="ltr">100%</strong><span>تخزين مشفر In-DB</span></div><div class="modal-metric-box"><strong dir="ltr">&lt; 1s</strong><span>بحث نصي OCR فوري</span></div></div><p>استرجاع فوري للوثائق المؤسسية مع امتثال كامل لمعايير التدقيق والحوكمة الداخلية.</p>`,
    metricsEn: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">14</strong><span>Integrated APEX Pages</span></div><div class="modal-metric-box"><strong dir="ltr">100%</strong><span>In-DB Secure BLOB</span></div><div class="modal-metric-box"><strong dir="ltr">&lt; 1s</strong><span>Full-Text OCR Search</span></div></div><p>Instant retrieval across massive document repositories with full compliance and audit traceability.</p>`
  },
  proj4: {
    titleAr: 'نظام إدارة العيادات والمراكز الطبية (Dental & Healthcare ERP)',
    titleEn: 'Dental Clinic & Healthcare ERP',
    tag: 'Oracle APEX • Interactive Dental Chart • Billing',
    overviewAr: `<h4>نظرة عامة تنفيذية</h4><p>منصة طبية شاملة لعيادات الأسنان والمراكز التخصصية تجمع بين السجل الطبي الإلكتروني، المخطط السني التفاعلي، جدول المواعيد، والمحاسبة الطبية.</p><ul><li><strong>المخطط السني التفاعلي:</strong> توثيق مرئي لحالة كل سن، الإجراءات العلاجية، والصور الشعاعية لكل زيارة.</li><li><strong>إدارة الطوابير والمواعيد:</strong> تقويم ذكي للأطباء يقلل أوقات الانتظار وينظم الزيارات المتكررة.</li></ul>`,
    overviewEn: `<h4>Executive Overview</h4><p>An integrated clinical ERP built for multi-doctor dental clinics and medical centers uniting EHR, visual dental charting, appointment queues, and medical billing.</p><ul><li><strong>Interactive Dental Chart:</strong> Visual per-tooth procedure charting, treatment plans, and X-ray attachments.</li><li><strong>Smart Queue & Calendar:</strong> Multi-practitioner scheduling minimizing patient wait times.</li></ul>`,
    archAr: `<h4>المعمارية والتقنيات</h4><ul><li><strong>واجهة تفاعلية داخل APEX:</strong> دمج رسوميات SVG تفاعلية مع Dynamic Actions وحزم PL/SQL لحفظ حالات الأسنان لحظياً.</li><li><strong>ربط العيادة بالفوترة والتأمين:</strong> تحويل تلقائي للإجراءات المعتمدة إلى فواتير أو مطالبات تأمينية وأقساط مرضى.</li></ul>`,
    archEn: `<h4>Architecture & Engineering</h4><ul><li><strong>Custom Interactive SVG Canvas:</strong> Seamless integration of interactive tooth diagrams with APEX Dynamic Actions and PL/SQL APIs.</li><li><strong>Automated Clinical Billing:</strong> Real-time conversion of clinical procedures into invoices, installments, and insurance claims.</li></ul>`,
    metricsAr: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">3x</strong><span>سرعة توثيق الزيارة</span></div><div class="modal-metric-box"><strong dir="ltr">0</strong><span>تعارض في المواعيد</span></div><div class="modal-metric-box"><strong dir="ltr">100%</strong><span>تزامن طبي ومالي</span></div></div><p>تحسين تجربة المريض وتسريع دورة التحصيل المالي داخل المراكز الطبية متعددة الأطباء.</p>`,
    metricsEn: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">3x</strong><span>Faster Charting</span></div><div class="modal-metric-box"><strong dir="ltr">0</strong><span>Booking Conflicts</span></div><div class="modal-metric-box"><strong dir="ltr">100%</strong><span>Clinic-Finance Sync</span></div></div><p>Streamlined patient flow and eliminated billing leakage across multi-practitioner clinics.</p>`
  },
  proj5: {
    titleAr: 'نظام إدارة شركات الدعاية والإعلان (Advertising ERP)',
    titleEn: 'Advertising & Media ERP',
    tag: 'Oracle APEX • Billboard Matrix • Contracts • BI',
    overviewAr: `<h4>نظرة عامة تنفيذية</h4><p>نظام مؤسسي متخصص لشركات الإعلانات الخارجية واللوحات الرقمية لإدارة المساحات الإعلانية، حملات العملاء، العقود، والأرباح التشغيلية.</p><ul><li><strong>مصفوفة جدولة اللوحات:</strong> عرض مرئي فوري للوحات الشاغرة، المحجوزة، أو قيد الصيانة عبر الفترات الزمنية.</li><li><strong>عقود وفواتير آلية:</strong> إصدار العقود وجدولة الدفعات مع تنبيهات تلقائية قبل انتهاء الحملات.</li></ul>`,
    overviewEn: `<h4>Executive Overview</h4><p>A purpose-built ERP for outdoor advertising networks and media agencies managing billboard inventories, digital screen slots, client contracts, and ROI analytics.</p><ul><li><strong>Billboard Matrix Scheduler:</strong> Visual real-time grid showing booked, available, and maintenance asset slots.</li><li><strong>Contract Lifecycle Automation:</strong> Automated invoicing milestones and renewal notifications.</li></ul>`,
    archAr: `<h4>المعمارية والتحليلات</h4><ul><li><strong>محرك منع التداخل الزمني:</strong> تحقق صارم داخل PL/SQL يمنع الحجز المزدوج لأي لوحة إعلانية في نفس الفترة.</li><li><strong>لوحات تحكم العائد والإشغال:</strong> تقارير Oracle APEX Charts تحليلية تقيس ربحية كل موقع جغرافي وكل عميل.</li></ul>`,
    archEn: `<h4>Architecture & Analytics</h4><ul><li><strong>Collision-Free Booking Engine:</strong> Database-level date-range validation preventing double-bookings across assets.</li><li><strong>Yield & Occupancy BI:</strong> Live APEX executive dashboards tracking billboard utilization and location ROI.</li></ul>`,
    metricsAr: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">87%+</strong><span>متوسط نسبة الإشغال</span></div><div class="modal-metric-box"><strong dir="ltr">0</strong><span>حجوزات متضاربة</span></div><div class="modal-metric-box"><strong dir="ltr">Live</strong><span>تحليلات العائد ROI</span></div></div><p>رفع كفاءة استغلال الأصول الإعلانية وضمان تحصيل الدفعات في مواعيدها بدقة عالية.</p>`,
    metricsEn: `<div class="modal-metrics-grid"><div class="modal-metric-box"><strong dir="ltr">87%+</strong><span>Asset Occupancy</span></div><div class="modal-metric-box"><strong dir="ltr">0</strong><span>Slot Collisions</span></div><div class="modal-metric-box"><strong dir="ltr">Live</strong><span>Location ROI BI</span></div></div><p>Maximized outdoor asset utilization and automated recurring contract collections.</p>`
  }
};

// ============================================================================
// 6. Main Portfolio Controller
// ============================================================================
const PortfolioApp = {
  lang: localStorage.getItem('alkadasi_lang') || 'ar',
  theme: localStorage.getItem('alkadasi_theme') || 'dark',
  activeWbTab: 'vpd',
  activeArchTier: 1,
  activeModalProject: null,
  activeModalTab: 'overview',
  simTimer: null,
  estState: {
    type: 'erp',
    features: new Set(['vpd', 'theme']),
    scale: 'medium'
  },

  init() {
    this.applyTheme(this.theme, false);
    this.applyLanguage(this.lang, false);
    this.renderWorkbench('vpd');
    this.renderArchInspector(1);
    this.updateEstimator();
    this.setupNavigation();
    this.setupSpotlightAndTilt();
    this.setupScrollEffects();
    this.setupTypingEffect();
    this.setupWorkbenchEvents();
    this.setupProjectsFilter();
    this.setupArchitectureEvents();
    this.setupEstimatorEvents();
    this.setupModalEvents();
    this.setupCommandPalette();
    this.setupContactAndCopy();
    this.setupAmbientCanvas();
  },

  // --------------------------------------------------------------------------
  // Theme & Language Engine
  // --------------------------------------------------------------------------
  applyTheme(theme, notify = false) {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('alkadasi_theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#050811' : '#f8fafc');
    if (notify) {
      this.showToast(this.t(theme === 'dark' ? 'toast_theme_dark' : 'toast_theme_light'));
    }
  },

  toggleTheme() {
    this.applyTheme(this.theme === 'dark' ? 'light' : 'dark', true);
  },

  applyLanguage(lang, notify = false) {
    this.lang = lang;
    const isAr = lang === 'ar';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.body.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    localStorage.setItem('alkadasi_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang]?.[key]) el.textContent = translations[lang][key];
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (translations[lang]?.[key]) el.setAttribute('placeholder', translations[lang][key]);
    });

    const langBtnText = document.getElementById('langBtnText');
    if (langBtnText) langBtnText.textContent = isAr ? 'EN' : 'عربي';

    this.renderArchInspector(this.activeArchTier);
    this.updateEstimator();
    if (this.activeModalProject) this.renderModalBody();
    this.renderCommandItems('');

    if (notify) this.showToast(this.t('toast_lang_switched'));
  },

  toggleLanguage() {
    this.applyLanguage(this.lang === 'ar' ? 'en' : 'ar', true);
  },

  t(key) {
    return translations[this.lang]?.[key] || translations.ar[key] || key;
  },

  // --------------------------------------------------------------------------
  // Toast Notification System
  // --------------------------------------------------------------------------
  showToast(message, isError = false) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' toast-error' : ''}`;
    toast.innerHTML = `<span class="toast-dot"></span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  },

  // --------------------------------------------------------------------------
  // Navigation & Mobile Drawer
  // --------------------------------------------------------------------------
  setupNavigation() {
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => this.toggleTheme());
    document.getElementById('langToggleBtn')?.addEventListener('click', () => this.toggleLanguage());

    const mobileBtn = document.getElementById('mobileNavToggle');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        mobileBtn.classList.toggle('open', isOpen);
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
      });
      navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('active');
          mobileBtn.classList.remove('open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  // --------------------------------------------------------------------------
  // Scroll Progress, Active Spy, Reveal Choreography & Easing Counters
  // --------------------------------------------------------------------------
  setupScrollEffects() {
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('scrollProgressBar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const ringFill = document.getElementById('scrollRingFill');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const circumference = 2 * Math.PI * 20;

    const onScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (progressBar) progressBar.style.width = `${ratio * 100}%`;
      if (ringFill) ringFill.style.strokeDashoffset = String(circumference * (1 - ratio));
      navbar?.classList.toggle('scrolled', scrollY > 36);
      scrollTopBtn?.classList.toggle('visible', scrollY > 380);

      // Active Nav Scroll-Spy
      let currentId = 'home';
      sections.forEach(sec => {
        if (scrollY >= sec.offsetTop - 150) currentId = sec.id;
      });
      document.querySelectorAll('.nav-links .nav-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Scroll Reveal Observer (with ultra-reliable viewport check fallback)
    const revealEls = Array.from(document.querySelectorAll('.reveal-up'));
    const checkVisibleReveals = () => {
      const vh = window.innerHeight || 900;
      revealEls.forEach(el => {
        if (el.classList.contains('in-view')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.04 && rect.bottom > -60) {
          el.classList.add('in-view');
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const revObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '40px 0px 40px 0px' });
      revealEls.forEach(el => revObserver.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('in-view'));
    }

    window.addEventListener('scroll', checkVisibleReveals, { passive: true });
    requestAnimationFrame(checkVisibleReveals);
    setTimeout(checkVisibleReveals, 250);

    // Precision Animated Counters (requestAnimationFrame cubic ease-out)
    const counters = document.querySelectorAll('.counter-number');
    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1600;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = (decimals > 0 ? val.toFixed(decimals) : Math.floor(val).toLocaleString()) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = (decimals > 0 ? target.toFixed(decimals) : target.toLocaleString()) + suffix;
      };
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.45 });
      counters.forEach(el => counterObserver.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  },

  // --------------------------------------------------------------------------
  // Cursor Spotlight on Cards & Subtle 3D Tilt on Hero Workbench
  // --------------------------------------------------------------------------
  setupSpotlightAndTilt() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    document.querySelectorAll('.spotlight-card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    const tiltCard = document.getElementById('heroWorkbench');
    if (tiltCard) {
      tiltCard.addEventListener('pointermove', (e) => {
        if (window.innerWidth < 1024) return;
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltCard.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      });
      tiltCard.addEventListener('pointerleave', () => {
        tiltCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }
  },

  // --------------------------------------------------------------------------
  // Kinetic Typing Effect
  // --------------------------------------------------------------------------
  setupTypingEffect() {
    const el = document.getElementById('typingText');
    if (!el) return;
    const phrases = [
      'Oracle APEX 24.x',
      'Enterprise ERP & VPD',
      'Multi-Agent AI Systems',
      'PL/SQL & AWR Tuning',
      'ORDS REST Microservices'
    ];
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    const loop = () => {
      const word = phrases[pIdx];
      if (deleting) {
        cIdx--;
        el.textContent = word.slice(0, cIdx);
      } else {
        cIdx++;
        el.textContent = word.slice(0, cIdx);
      }
      let delay = deleting ? 38 : 78;
      if (!deleting && cIdx === word.length) {
        delay = 2200;
        deleting = true;
      } else if (deleting && cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        delay = 360;
      }
      setTimeout(loop, delay);
    };
    setTimeout(loop, 2000);
  },

  // --------------------------------------------------------------------------
  // Interactive Hero Workbench (Tabs, Run Simulation, Copy)
  // --------------------------------------------------------------------------
  wbTimers: [],

  clearWbTimers() {
    this.wbTimers.forEach(id => clearTimeout(id));
    this.wbTimers = [];
  },

  renderWorkbench(tabKey) {
    const data = WORKBENCH_TABS[tabKey];
    if (!data) return;
    this.clearWbTimers();
    this.activeWbTab = tabKey;

    const codeContainer = document.getElementById('workbenchCode');
    const metricTag = document.getElementById('wbMetricTag');
    const consoleBox = document.getElementById('workbenchConsole');
    const consoleMsg = document.getElementById('wbConsoleMsg');

    if (codeContainer) {
      codeContainer.innerHTML = data.html
        .map((line, i) => `<div class="code-line"><span class="code-ln">${i + 1}</span><span>${line}</span></div>`)
        .join('');
    }
    if (metricTag) metricTag.textContent = data.metric;
    if (consoleBox && consoleMsg) {
      consoleBox.classList.remove('running');
      consoleBox.querySelector('.console-badge').textContent = 'READY';
      consoleMsg.textContent = data.simSteps[2];
    }
  },

  setupWorkbenchEvents() {
    document.querySelectorAll('.wb-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.wb-tab').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        this.renderWorkbench(btn.getAttribute('data-wb-tab'));
      });
    });

    document.getElementById('wbCopyBtn')?.addEventListener('click', () => {
      const snippet = WORKBENCH_TABS[this.activeWbTab]?.raw || '';
      this.copyText(snippet, this.activeWbTab.toUpperCase() + ' Snippet');
    });

    document.getElementById('wbRunBtn')?.addEventListener('click', () => {
      const data = WORKBENCH_TABS[this.activeWbTab];
      const consoleBox = document.getElementById('workbenchConsole');
      const consoleMsg = document.getElementById('wbConsoleMsg');
      if (!data || !consoleBox || !consoleMsg) return;

      this.clearWbTimers();
      const badge = consoleBox.querySelector('.console-badge');
      consoleBox.classList.add('running');
      badge.textContent = 'EXEC';
      consoleMsg.textContent = data.simSteps[0];

      this.wbTimers.push(setTimeout(() => {
        consoleMsg.textContent = data.simSteps[1];
      }, 650));
      this.wbTimers.push(setTimeout(() => {
        consoleBox.classList.remove('running');
        badge.textContent = 'PASS';
        consoleMsg.textContent = data.simSteps[2];
      }, 1450));
    });
  },

  // --------------------------------------------------------------------------
  // Projects Filter & Inquire Shortcut
  // --------------------------------------------------------------------------
  setupProjectsFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    const grid = document.getElementById('projectsGrid');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        grid?.classList.toggle('is-filtered', filter !== 'all');

        cards.forEach(card => {
          const match = filter === 'all' || card.getAttribute('data-category') === filter;
          if (match) {
            card.classList.remove('is-hidden');
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            setTimeout(() => card.classList.add('is-hidden'), 220);
          }
        });
      });
    });

    // "Request Similar" quick action
    document.querySelectorAll('[data-inquire-project]').forEach(btn => {
      btn.addEventListener('click', () => {
        const projName = btn.getAttribute('data-inquire-project');
        const msgField = document.getElementById('userMessage');
        if (msgField) {
          msgField.value = this.lang === 'ar'
            ? `مرحباً، أود الاستفسار عن تطوير نظام مشابه لـ (${projName}) لمؤسستنا.`
            : `Hello, I would like to inquire about building a system similar to (${projName}).`;
        }
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        this.showToast(this.t('toast_service_selected'));
      });
    });

    // Service Card Quick Select
    document.querySelectorAll('[data-select-service]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-select-service');
        const sel = document.getElementById('projectType');
        if (sel && val) sel.value = val;
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        this.showToast(this.t('toast_service_selected'));
      });
    });
  },

  // --------------------------------------------------------------------------
  // Interactive 4-Tier Architecture Explorer & Request Simulator
  // --------------------------------------------------------------------------
  renderArchInspector(tierNum) {
    this.activeArchTier = tierNum;
    const data = ARCH_TIERS[tierNum];
    const inspector = document.getElementById('archInspector');
    if (!data || !inspector) return;

    const isAr = this.lang === 'ar';
    inspector.innerHTML = `
      <div>
        <span class="inspector-kicker" dir="ltr">${data.kicker}</span>
        <h4 class="inspector-title">${isAr ? data.titleAr : data.titleEn}</h4>
        <p class="inspector-desc">${isAr ? data.descAr : data.descEn}</p>
        <div class="inspector-specs" dir="ltr">
          ${data.specs.map(s => `<span class="inspector-spec-pill">${s}</span>`).join('')}
        </div>
      </div>
      <pre class="inspector-code" dir="ltr"><code>${data.code}</code></pre>
    `;

    document.querySelectorAll('.arch-node').forEach(node => {
      node.classList.toggle('active', Number(node.getAttribute('data-tier')) === tierNum);
    });
  },

  runArchSimulation(flowType) {
    const nodes = Array.from(document.querySelectorAll('.arch-node'));
    if (this.simTimer) clearInterval(this.simTimer);
    nodes.forEach(n => n.classList.remove('sim-pulse'));

    const sequences = {
      erp: [1, 2, 3, 4],
      ai: [1, 2, 4, 2, 1],
      vpd: [1, 3, 4, 3]
    };
    const seq = sequences[flowType] || [1, 2, 3, 4];
    let step = 0;

    const runStep = () => {
      nodes.forEach(n => n.classList.remove('sim-pulse'));
      if (step >= seq.length) {
        clearInterval(this.simTimer);
        this.simTimer = null;
        return;
      }
      const tier = seq[step];
      const activeNode = nodes.find(n => Number(n.getAttribute('data-tier')) === tier);
      if (activeNode) activeNode.classList.add('sim-pulse');
      this.renderArchInspector(tier);
      step++;
    };

    runStep();
    this.simTimer = setInterval(runStep, 560);
  },

  setupArchitectureEvents() {
    document.querySelectorAll('.arch-node').forEach(node => {
      node.addEventListener('click', () => {
        this.renderArchInspector(Number(node.getAttribute('data-tier')));
      });
    });

    document.querySelectorAll('.arch-sim-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.arch-sim-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.runArchSimulation(btn.getAttribute('data-sim-flow'));
      });
    });
  },

  // --------------------------------------------------------------------------
  // Interactive Project Scope & Blueprint Configurator
  // --------------------------------------------------------------------------
  updateEstimator() {
    const isAr = this.lang === 'ar';
    const { type, features, scale } = this.estState;

    const typeMeta = {
      erp: { ar: 'معمارية Enterprise ERP متكاملة', en: 'Enterprise ERP Blueprint', baseWeeks: 6, stack: ['Oracle APEX 24.x', 'Oracle DB 23ai', 'PL/SQL Core'] },
      apex: { ar: 'تحديث وتطوير تطبيق Oracle APEX', en: 'Oracle APEX Modernization Blueprint', baseWeeks: 3, stack: ['Oracle APEX 24.x', 'Universal Theme', 'Dynamic Actions'] },
      ecm: { ar: 'معمارية أرشفة ووثائق ECM', en: 'Enterprise ECM Archiving Blueprint', baseWeeks: 4, stack: ['Oracle Text OCR', 'Encrypted BLOBs', 'Oracle APEX 24.x'] },
      ai: { ar: 'منصة ذكاء اصطناعي Multi-Agent', en: 'Multi-Agent AI Integration Blueprint', baseWeeks: 4, stack: ['FastAPI', 'Qdrant Vector DB', 'ORDS REST', '10 AI Agents'] }
    };

    const scaleMult = { small: 0.75, medium: 1, enterprise: 1.5 };
    const extraWeeks = features.size * 0.8;
    const minW = Math.max(2, Math.round((typeMeta[type].baseWeeks + extraWeeks) * scaleMult[scale]));
    const maxW = minW + (scale === 'enterprise' ? 5 : 3);

    const stack = [...typeMeta[type].stack];
    if (features.has('vpd')) stack.push('VPD Multi-Tenant');
    if (features.has('theme')) stack.push('Bespoke CSS UX');
    if (features.has('ai_agents') && !stack.includes('10 AI Agents')) stack.push('AI Agents Layer');
    if (features.has('ords') && !stack.includes('ORDS REST')) stack.push('ORDS OAuth2');
    if (features.has('bi')) stack.push('Executive BI Charts');
    if (features.has('tuning')) stack.push('AWR Indexing');

    const titleEl = document.getElementById('estBlueprintTitle');
    const timeEl = document.getElementById('estTimelineVal');
    const secEl = document.getElementById('estSecurityVal');
    const stackEl = document.getElementById('estStackTags');
    const delivEl = document.getElementById('estDeliverables');

    if (titleEl) titleEl.textContent = isAr ? typeMeta[type].ar : typeMeta[type].en;
    if (timeEl) timeEl.textContent = isAr ? `${minW} - ${maxW} أسابيع` : `${minW} – ${maxW} Weeks`;
    if (secEl) {
      secEl.textContent = features.has('vpd')
        ? (isAr ? 'أمان بنكي VPD + RBAC' : 'Banking-Grade VPD + RBAC')
        : (isAr ? 'أمان مؤسسي قياسي RBAC' : 'Enterprise RBAC Standard');
    }
    if (stackEl) {
      stackEl.innerHTML = stack.map(tag => `<span class="est-stack-tag">${tag}</span>`).join('');
    }
    if (delivEl) {
      const items = isAr
        ? [
            'مخطط قاعدة بيانات ERD ومستند معمارية كامل',
            'تطبيق متجاوب يدعم العربية والإنجليزية (RTL/LTR)',
            'ضمان استقرار وأداء مضبوط في بيئة الإنتاج'
          ]
        : [
            'Complete ERD schema & architectural specification',
            'Responsive bilingual interface (RTL/LTR ready)',
            'Production-tuned performance & stability handover'
          ];
      delivEl.innerHTML = items.map(txt =>
        `<div class="est-deliv-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>${txt}</span></div>`
      ).join('');
    }
  },

  setupEstimatorEvents() {
    document.querySelectorAll('#estSystemType .est-choice').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#estSystemType .est-choice').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.estState.type = btn.getAttribute('data-val');
        this.updateEstimator();
      });
    });

    document.querySelectorAll('#estFeatures .est-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const feat = btn.getAttribute('data-feat');
        if (this.estState.features.has(feat)) {
          this.estState.features.delete(feat);
          btn.classList.remove('active');
        } else {
          this.estState.features.add(feat);
          btn.classList.add('active');
        }
        this.updateEstimator();
      });
    });

    document.querySelectorAll('#estScale .est-scale-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#estScale .est-scale-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.estState.scale = btn.getAttribute('data-scale');
        this.updateEstimator();
      });
    });

    document.getElementById('estSendWhatsapp')?.addEventListener('click', () => {
      const title = document.getElementById('estBlueprintTitle')?.textContent || '';
      const timeline = document.getElementById('estTimelineVal')?.textContent || '';
      const stack = Array.from(document.querySelectorAll('#estStackTags .est-stack-tag')).map(el => el.textContent).join(', ');
      const text = encodeURIComponent(
        `*طلب مخطط مشروع - AlKadasi Soft*\n\n` +
        `📌 *المعمارية المقترحة:* ${title}\n` +
        `⏱️ *المدة التقديرية:* ${timeline}\n` +
        `⚙️ *المكدس التقني:* ${stack}\n\n` +
        `أرغب بمناقشة تفاصيل هذا المشروع مع المطور.`
      );
      this.showToast(this.t('toast_wa_opening'));
      window.open(`https://wa.me/${CONTACT_CONFIG.phoneIntl}?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  },

  // --------------------------------------------------------------------------
  // Rich Tabbed Project Case-Study Modal
  // --------------------------------------------------------------------------
  openProjectModal(projectId) {
    if (!PROJECT_DETAILS[projectId]) return;
    this.activeModalProject = projectId;
    this.activeModalTab = 'overview';

    document.querySelectorAll('.modal-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-modal-tab') === 'overview');
    });
    this.renderModalBody();

    const modal = document.getElementById('projectModal');
    modal?.classList.add('active');
    modal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  },

  renderModalBody() {
    const data = PROJECT_DETAILS[this.activeModalProject];
    if (!data) return;
    const isAr = this.lang === 'ar';

    const titleEl = document.getElementById('modalTitle');
    const tagEl = document.getElementById('modalTag');
    const contentEl = document.getElementById('modalContent');
    const waBtn = document.getElementById('modalWhatsappBtn');

    if (titleEl) titleEl.textContent = isAr ? data.titleAr : data.titleEn;
    if (tagEl) tagEl.textContent = data.tag;

    if (contentEl) {
      if (this.activeModalTab === 'overview') contentEl.innerHTML = isAr ? data.overviewAr : data.overviewEn;
      else if (this.activeModalTab === 'architecture') contentEl.innerHTML = isAr ? data.archAr : data.archEn;
      else contentEl.innerHTML = isAr ? data.metricsAr : data.metricsEn;
    }

    if (waBtn) {
      const projTitle = isAr ? data.titleAr : data.titleEn;
      const msg = encodeURIComponent(`مرحباً AlKadasi Soft، أود الاستفسار عن تطوير نظام مشابه لـ: ${projTitle}`);
      waBtn.href = `https://wa.me/${CONTACT_CONFIG.phoneIntl}?text=${msg}`;
    }
  },

  closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal?.classList.remove('active');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  },

  setupModalEvents() {
    document.querySelectorAll('[data-project-id]').forEach(btn => {
      btn.addEventListener('click', () => this.openProjectModal(btn.getAttribute('data-project-id')));
    });

    document.querySelectorAll('.modal-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeModalTab = btn.getAttribute('data-modal-tab');
        this.renderModalBody();
      });
    });

    document.getElementById('modalCloseBtn')?.addEventListener('click', () => this.closeProjectModal());
    document.getElementById('modalCloseFooterBtn')?.addEventListener('click', () => this.closeProjectModal());
    document.getElementById('projectModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'projectModal') this.closeProjectModal();
    });
  },

  // --------------------------------------------------------------------------
  // Command Palette (Ctrl + K / Cmd + K)
  // --------------------------------------------------------------------------
  getCommandItems() {
    const isAr = this.lang === 'ar';
    return [
      { label: isAr ? 'الانتقال إلى الأنظمة والمشاريع' : 'Go to Enterprise Systems', cat: 'NAV', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: isAr ? 'الانتقال إلى المعمارية التفاعلية' : 'Go to Interactive Architecture', cat: 'NAV', run: () => document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: isAr ? 'مخطط المشروع الذكي' : 'Open Scope Blueprint Planner', cat: 'TOOL', run: () => document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: isAr ? 'فتح محادثة واتساب مباشرة (771990767)' : 'Open Direct WhatsApp (771990767)', cat: 'CONTACT', run: () => window.open(`https://wa.me/${CONTACT_CONFIG.phoneIntl}`, '_blank', 'noopener,noreferrer') },
      { label: isAr ? 'نسخ رقم المطور (771990767)' : 'Copy Developer Phone (771990767)', cat: 'COPY', run: () => this.copyText(CONTACT_CONFIG.phoneLocal, CONTACT_CONFIG.phoneDisplay) },
      { label: isAr ? 'نسخ البريد الإلكتروني (alkadasisw@gmail.com)' : 'Copy Email (alkadasisw@gmail.com)', cat: 'COPY', run: () => this.copyText(CONTACT_CONFIG.email, CONTACT_CONFIG.email) },
      { label: isAr ? 'تبديل الوضع الليلي / النهاري' : 'Toggle Dark / Light Theme', cat: 'UI', run: () => this.toggleTheme() },
      { label: isAr ? 'تبديل اللغة (عربي / English)' : 'Switch Language (AR / EN)', cat: 'UI', run: () => this.toggleLanguage() },
      { label: 'ERPSmartCore & University ERP', cat: 'PROJECT', run: () => this.openProjectModal('proj1') },
      { label: 'AlKadasi AI Intelligence Center', cat: 'PROJECT', run: () => this.openProjectModal('proj2') },
      { label: 'Archive Management & ECM System', cat: 'PROJECT', run: () => this.openProjectModal('proj3') }
    ];
  },

  renderCommandItems(query) {
    const list = document.getElementById('cmdList');
    if (!list) return;
    const q = (query || '').trim().toLowerCase();
    const items = this.getCommandItems().filter(item =>
      !q || item.label.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q)
    );

    list.innerHTML = '';
    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${idx === 0 ? ' selected' : ''}`;
      btn.innerHTML = `<span>${item.label}</span><span class="cmd-item-cat" dir="ltr">${item.cat}</span>`;
      btn.addEventListener('click', () => {
        this.closeCommandPalette();
        item.run();
      });
      list.appendChild(btn);
    });
  },

  openCommandPalette() {
    const overlay = document.getElementById('cmdPalette');
    const input = document.getElementById('cmdInput');
    if (!overlay) return;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    if (input) {
      input.value = '';
      this.renderCommandItems('');
      setTimeout(() => input.focus(), 50);
    }
  },

  closeCommandPalette() {
    const overlay = document.getElementById('cmdPalette');
    overlay?.classList.remove('active');
    overlay?.setAttribute('aria-hidden', 'true');
  },

  setupCommandPalette() {
    document.getElementById('cmdOpenBtn')?.addEventListener('click', () => this.openCommandPalette());
    document.getElementById('footerCmdTrigger')?.addEventListener('click', () => this.openCommandPalette());

    const overlay = document.getElementById('cmdPalette');
    const input = document.getElementById('cmdInput');

    overlay?.addEventListener('click', (e) => {
      if (e.target === overlay) this.closeCommandPalette();
    });

    input?.addEventListener('input', (e) => this.renderCommandItems(e.target.value));

    input?.addEventListener('keydown', (e) => {
      const items = Array.from(document.querySelectorAll('#cmdList .cmd-item'));
      if (!items.length) return;
      const currIdx = items.findIndex(i => i.classList.contains('selected'));

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[currIdx]?.classList.remove('selected');
        items[(currIdx + 1) % items.length].classList.add('selected');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[currIdx]?.classList.remove('selected');
        items[(currIdx - 1 + items.length) % items.length].classList.add('selected');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        items[currIdx >= 0 ? currIdx : 0]?.click();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay?.classList.contains('active')) this.closeCommandPalette();
        else this.openCommandPalette();
      } else if (e.key === 'Escape') {
        this.closeCommandPalette();
        this.closeProjectModal();
      }
    });
  },

  // --------------------------------------------------------------------------
  // Copy to Clipboard & Contact Form Dispatch (WhatsApp 771990767 + Email)
  // --------------------------------------------------------------------------
  copyText(text, label) {
    const done = () => this.showToast(`${this.t('toast_copied')} ${label || text}`);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => this.fallbackCopy(text, done));
    } else {
      this.fallbackCopy(text, done);
    }
  },

  fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
    cb();
  },

  setupContactAndCopy() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-copy');
        this.copyText(val, val);
      });
    });

    const form = document.getElementById('contactForm');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleWhatsAppSubmit();
    });

    document.getElementById('emailSubmitBtn')?.addEventListener('click', () => {
      this.handleEmailSubmit();
    });
  },

  validateContactForm() {
    const nameEl = document.getElementById('userName');
    const msgEl = document.getElementById('userMessage');
    const name = nameEl?.value.trim() || '';
    const message = msgEl?.value.trim() || '';

    nameEl?.classList.toggle('input-error', !name);
    msgEl?.classList.toggle('input-error', !message);

    if (!name || !message) {
      this.showToast(this.t('toast_form_error'), true);
      (!name ? nameEl : msgEl)?.focus();
      return null;
    }

    const typeSelect = document.getElementById('projectType');
    return {
      name,
      phone: document.getElementById('userPhone')?.value.trim() || '-',
      email: document.getElementById('userEmail')?.value.trim() || '-',
      typeText: typeSelect?.options[typeSelect.selectedIndex]?.text || '',
      message
    };
  },

  handleWhatsAppSubmit() {
    const data = this.validateContactForm();
    if (!data) return;

    const waText = encodeURIComponent(
      `*طلب استشارة / مشروع جديد - AlKadasi Soft*\n\n` +
      `👤 *الاسم:* ${data.name}\n` +
      `📱 *الهاتف:* ${data.phone}\n` +
      `📧 *البريد:* ${data.email}\n` +
      `📌 *نوع المشروع:* ${data.typeText}\n\n` +
      `💬 *التفاصيل:*\n${data.message}`
    );

    this.showToast(this.t('toast_wa_opening'));
    window.open(`https://wa.me/${CONTACT_CONFIG.phoneIntl}?text=${waText}`, '_blank', 'noopener,noreferrer');
  },

  handleEmailSubmit() {
    const data = this.validateContactForm();
    if (!data) return;

    const subject = encodeURIComponent(`AlKadasi Soft Inquiry: ${data.typeText} (${data.name})`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nProject Type: ${data.typeText}\n\nDetails:\n${data.message}`
    );

    this.showToast(this.t('toast_mail_opening'));
    window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
  },

  // --------------------------------------------------------------------------
  // 60fps Lightweight Interactive Neural Constellation Canvas
  // --------------------------------------------------------------------------
  setupAmbientCanvas() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((w * h) / 28000), 46);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.9
      }));
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      const dotColor = isDark ? 'rgba(56, 189, 248, 0.55)' : 'rgba(2, 132, 199, 0.4)';
      const lineRGB = isDark ? '56, 189, 248' : '2, 132, 199';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 135) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - md / 160) * 0.28})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });

    resize();
    draw();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  PortfolioApp.init();
});

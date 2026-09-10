/**
 * AlKadasi Soft - Interactive Portfolio Engine
 * Author: AlKadasi Soft (Oracle APEX & AI Enterprise Architect)
 * Features: Bilingual (AR/EN), Theme Switcher, Project Filter & Modal, Stat Counters, WhatsApp Dispatch
 */

// --------------------------------------------------------------------------
// 1. Bilingual Translations Dictionary (Arabic & English)
// --------------------------------------------------------------------------
const translations = {
  ar: {
    // Navigation
    nav_home: "الرئيسة",
    nav_about: "عن الخبير",
    nav_capabilities: "الكفاءات والتقنيات",
    nav_projects: "الأنظمة والمشاريع",
    nav_architecture: "المعمارية المؤسسية",
    nav_services: "الخدمات",
    nav_contact: "تواصل معنا",
    nav_apex_portal: "بوابة APEX ↗",
    nav_cta: "طلب استشارة",

    // Hero Section
    hero_badge: "مهندس حلول Oracle APEX المؤسسية ودمج الذكاء الاصطناعي",
    hero_title_prefix: "نبني أنظمة برمجية",
    hero_title_highlight: "مؤسسية فائقة الأمان والقوة",
    hero_title_suffix: "بتقنيات أوراكل والذكاء الاصطناعي",
    hero_subtitle: "خبير رائد في هندسة وتطوير أنظمة الـ ERP الكبرى، أتمتة الأعمال، تأمين قواعد بيانات Oracle، وبناء منصات الذكاء الاصطناعي متعددة الوكلاء المتكاملة مع تطبيقات المؤسسات.",
    hero_btn_projects: "استكشف سابقة الأعمال",
    hero_btn_contact: "تواصل مع المطور",
    hero_tech_title: "التقنيات الأساسية:",
    stat_experience: "سنوات خبرة متقدمة",
    stat_systems: "أنظمة مؤسسية منجزة",
    stat_security: "أمان VPD ومطابقة المعايير",
    stat_agents: "وكلاء ذكاء اصطناعي مدمجين",

    // Counters
    counter_years: "سنوات خبرة في Oracle",
    counter_apps: "نظام ERP ومؤسسي مكتمل",
    counter_records: "سجل بيانات معالج بسلاسة",
    counter_satisfaction: "نسبة استقرار وموثوقية الأنظمة",

    // Capabilities Section
    cap_badge: "القدرات التقنية الجوهرية",
    cap_title: "كفاءات رائدة في بيئة أوراكل السحابية والمؤسسية",
    cap_subtitle: "نجمع بين القوة المتوارثة لقواعد بيانات أوراكل وسرعة تطوير Oracle APEX مع أحدث تقنيات الذكاء الاصطناعي.",
    cap1_title: "هندسة واجهات وتطبيقات Oracle APEX",
    cap1_desc: "تطوير تطبيقات فائقة السرعة والاستجابة، تخصيص Universal Theme عبر CSS/JS المتقدم، وتصميم تقارير تفاعلية (Interactive Grids/Reports) ونماذج معقدة.",
    cap1_item1: "تصميم واجهات معاصرة وشاشات تفاعلية ديناميكية",
    cap1_item2: "تخصيص كامل لـ Universal Theme و CSS مخصص",
    cap1_item3: "تطوير إضافات Plugins و Dynamic Actions متقدمة",

    cap2_title: "معمارية قواعد بيانات أوراكل و PL/SQL",
    cap2_desc: "تصميم المخططات العلاقية المعقدة، كتابة حزم (Packages) وإجراءات مخزنة فائقة الأداء، وضبط استعلامات SQL ومعالجة ملايين السجلات (Tuning & AWR).",
    cap2_item1: "بناء حزم PL/SQL ضخمة لمنطق الأعمال الداخلي",
    cap2_item2: "ضبط وتحسين أداء الاستعلامات وفهارس Oracle Text",
    cap2_item3: "تقسيم الجداول (Partitioning) وإدارة التخزين BLOB",

    cap3_title: "الأمان المؤسسي والـ Multi-Tenancy (VPD)",
    cap3_desc: "تطبيق معايير الأمان البنكي عبر سياسات الأمان الافتراضية (Virtual Private Database - VPD) لعزل بيانات الفروع والشركات، وإدارة الصلاحيات الدقيقة (RBAC).",
    cap3_item1: "عزل كامل لبيانات الشركات المتعددة عبر VPD",
    cap3_item2: "مصفوفات صلاحيات أمنية دقيقة (Roles & Permissions)",
    cap3_item3: "سجل تدقيق شامل (Audit Trail) لجميع الحركات الحساسة",

    cap4_title: "دمج الذكاء الاصطناعي وخدمات REST APIs",
    cap4_desc: "ربط بيئات أوراكل و APEX مع وكلاء الذكاء الاصطناعي الحديثة عبر Oracle REST Data Services (ORDS)، خوادم FastAPI، وبنوك المعرفة المتجهية (Vector DBs).",
    cap4_item1: "بناء واجهات REST APIs متوافقة كلياً مع APEX",
    cap4_item2: "تطوير أنظمة Multi-Agent ذكية لمراقبة القرارات",
    cap4_item3: "تضمين الذكاء الاصطناعي في نماذج الأعمال اليومية",

    // Projects Section
    proj_badge: "معرض الأعمال والأنظمة",
    proj_title: "أنظمة عملاقة تعمل في بيئات الإنتاج الحقيقية",
    proj_subtitle: "نماذج من الأنظمة المؤسسية التي تم تصميمها وتطويرها ونشرها بنجاح.",
    filter_all: "كافة الأنظمة",
    filter_apex: "أنظمة Oracle APEX & ERP",
    filter_ai: "الذكاء الاصطناعي Multi-Agent",
    filter_sec: "الأمان وقواعد البيانات",

    proj1_title: "نظام ERPSmartCore & ERP University",
    proj1_desc: "نظام تخطيط موارد مؤسسات ضخم مصمم للجامعات والمؤسسات التعليمية الكبرى؛ يشمل الشؤون الأكاديمية، الفوترة، إدارة الطلاب، ثيمات CSS مخصصة، وعزل الفروع بتقنية VPD.",
    
    proj2_title: "AlKadasi AI Intelligence Center",
    proj2_desc: "منصة ذكاء اصطناعي مؤتمتة متعددة الوكلاء (10 Autonomous Agents) تراقب وتقيم وتوصي بأحدث تقنيات الذكاء الاصطناعي مع واجهة REST API متوافقة مع Oracle APEX.",

    proj3_title: "Archive Management & ECM System",
    proj3_desc: "نظام أرشفة إلكتروني مؤسسي متكامل مبني بالكامل داخل Oracle Database مع 14 صفحة APEX، بحث نصي كامل بأوراكل Text، دورة حياة المستندات وسجل تدقيق تفصيلي.",

    proj4_title: "Dental Clinic & Healthcare ERP",
    proj4_desc: "نظام متكامل لإدارة المراكز الطبية وعيادات الأسنان يشمل السجلات الإلكترونية، المخططات السنية، مواعيد الأطباء، الفواتير، ومتابعة العلاجات.",

    proj5_title: "Advertising & Media ERP",
    proj5_desc: "حل مؤسسي لشركات الدعاية والإعلان لإدارة الحملات التسويقية، جدولة شاشات ولوحات الإعلانات الخارجية، وإدارة العقود والمدفوعات.",

    proj_btn_details: "عرض التفاصيل المعمارية ←",

    // Architecture Visualizer Section
    arch_badge: "التكامل والمعمارية التقنية",
    arch_title: "معمارية مؤسسية ثلاثية الطبقات فائقة الموثوقية",
    arch_subtitle: "تكامل سلس بين طبقة العرض والواجهات، وطبقة الأعمال والأمان، ونواة البيانات والذكاء الاصطناعي.",
    arch_node1_title: "واجهات المستخدم الحديثة",
    arch_node1_desc: "صفحات Oracle APEX سريعة الاستجابة، Universal Theme معدل، وتطبيقات ويب حديثة.",
    arch_node2_title: "بوابة الربط و REST Services",
    arch_node2_desc: "خوادم ORDS و FastAPI للتبادل اللحظي للبيانات المشفرة JSON ومصادقة OAUTH2.",
    arch_node3_title: "طبقة المنطق والأمان (VPD)",
    arch_node3_desc: "حزم PL/SQL وسياسات أمان Virtual Private Database لعزل الفروع متعددة المستأجرين.",
    arch_node4_title: "قواعد البيانات ونواة الذكاء الاصطناعي",
    arch_node4_desc: "Oracle Database 19c/23c مع معالجة المتجهات (AI Vector Search) ووكلاء الذكاء الاصطناعي.",

    // Services Section
    serv_badge: "خدماتنا المؤسسية",
    serv_title: "حلول استشارية وتطويرية مخصصة لأعمالك",
    serv_subtitle: "نساعد الشركات والمؤسسات على تحويل عملياتها المعقدة إلى أنظمة رقمية سريعة وموثوقة.",
    serv1_title: "تطوير أنظمة ERP مخصصة",
    serv1_desc: "بناء وتفصيل حلول تخطيط موارد المؤسسات وفق الاحتياجات الدقيقة لمنشأتك، مع ربط كافة الأقسام المالية والإدارية واللوجستية في لوحة تحكم واحدة.",
    serv2_title: "تحديث وترقية تطبيقات Oracle APEX",
    serv2_desc: "إعادة هيكلة واجهات وتطبيقات APEX القديمة ونقلها إلى أحدث الإصدارات مع تطبيق واجهات عصرية (Modern UX/UI) تدعم كافة الأجهزة.",
    serv3_title: "فحص وضبط أداء قواعد البيانات (Performance Tuning)",
    serv3_desc: "تحليل استعلامات SQL البطيئة، إعادة تصميم الفهارس، قراءة تقارير AWR، وتحسين استهلاك الذاكرة والمعالج لتسريع الاستجابة بأضعاف مضاعفة.",
    serv4_title: "دمج الذكاء الاصطناعي مع أنظمة المؤسسات",
    serv4_desc: "إضافة قدرات الذكاء الاصطناعي التوليدي، معالجة اللغة الطبيعية، والتحليل التنبؤي للبيانات مباشرة داخل واجهات وتطبيقات Oracle APEX.",

    // Contact Section
    contact_badge: "بدء التعاون",
    contact_title: "هل لديك مشروع أو تحتاج استشارة متخصصة؟",
    contact_subtitle: "تواصل معنا مباشرة لنناقش متطلبات نظامك ونحدد أفضل الحلول المعمارية والتقنية لتنفيذه.",
    contact_direct_title: "قنوات التواصل المباشرة:",
    channel_wa_title: "واتساب مباشر للمطور",
    channel_mail_title: "البريد الإلكتروني المباشر",
    channel_web_title: "موقع الخدمات الحالي",
    form_name: "الاسم الكامل",
    form_name_ph: "اكتب اسمك الكريم",
    form_email: "البريد الإلكتروني",
    form_email_ph: "example@domain.com",
    form_type: "نوع الاستشارة أو المشروع",
    form_type_erp: "تطوير نظام ERP متكامل",
    form_type_apex: "تطوير أو ترقية تطبيق Oracle APEX",
    form_type_tuning: "ضبط أداء واستشارات أوراكل (DB Tuning)",
    form_type_ai: "دمج حلول الذكاء الاصطناعي",
    form_msg: "تفاصيل المشروع أو الاستفسار",
    form_msg_ph: "اشرح لنا باختصار طبيعة النظام المطلوب أو المشكلة التقنية...",
    form_submit: "إرسال عبر الواتساب فوراً",
    form_submit_mail: "إرسال عبر البريد الإلكتروني",

    // Footer
    footer_desc: "الريادة في هندسة وتطوير أنظمة Oracle APEX والحلول المؤسسية المتقدمة وتقنيات الذكاء الاصطناعي.",
    footer_quick_links: "روابط سريعة",
    footer_services: "خدماتنا",
    footer_contact_info: "معلومات الاتصال",
    footer_rights: "جميع الحقوق محفوظة © 2026 AlKadasi Soft. تم التطوير بأعلى معايير الجودة المؤسسية."
  },

  en: {
    // Navigation
    nav_home: "Home",
    nav_about: "About Expert",
    nav_capabilities: "Capabilities & Tech",
    nav_projects: "Enterprise Systems",
    nav_architecture: "Enterprise Architecture",
    nav_services: "Services",
    nav_contact: "Contact Us",
    nav_apex_portal: "APEX Portal ↗",
    nav_cta: "Consultation",

    // Hero Section
    hero_badge: "Senior Oracle APEX Enterprise Architect & AI Specialist",
    hero_title_prefix: "Engineering Secure,",
    hero_title_highlight: "High-Performance Enterprise",
    hero_title_suffix: "Software with Oracle & AI",
    hero_subtitle: "Leading specialist in architecting and delivering mission-critical ERP solutions, corporate workflow automation, Oracle database hardening (VPD), and building multi-agent AI ecosystems integrated with enterprise systems.",
    hero_btn_projects: "Explore Portfolio",
    hero_btn_contact: "Contact Developer",
    hero_tech_title: "Core Stack:",
    stat_experience: "Years Enterprise Experience",
    stat_systems: "Production Systems Deployed",
    stat_security: "VPD Security & Compliance",
    stat_agents: "Integrated AI Agents",

    // Counters
    counter_years: "Years of Oracle Mastery",
    counter_apps: "Enterprise & ERP Systems",
    counter_records: "Records Processed Flawlessly",
    counter_satisfaction: "System Stability & Uptime",

    // Capabilities Section
    cap_badge: "Core Technical Pillars",
    cap_title: "Proven Excellence in Oracle Cloud & Enterprise Ecosystems",
    cap_subtitle: "Fusing the battle-tested resilience of Oracle Databases with rapid APEX development and next-generation AI agents.",
    cap1_title: "Oracle APEX Enterprise Engineering",
    cap1_desc: "Crafting ultra-responsive applications, deep Universal Theme customization with tailored CSS/JS, and building sophisticated Interactive Grids/Reports and master-detail forms.",
    cap1_item1: "Modern aesthetic UI and dynamic interactive pages",
    cap1_item2: "Full Universal Theme engineering & bespoke CSS",
    cap1_item3: "Custom plugins & sophisticated Dynamic Actions",

    cap2_title: "Oracle Database Architecture & PL/SQL",
    cap2_desc: "Designing intricate relational schemas, mission-critical PL/SQL packages, stored procedures, sub-second query performance tuning (AWR), and massive data handling.",
    cap2_item1: "Large-scale PL/SQL packages for core business logic",
    cap2_item2: "Query tuning, execution plans & Oracle Text indexes",
    cap2_item3: "Table partitioning, LOB/BLOB handling & architecture",

    cap3_title: "Enterprise Multi-Tenancy & VPD Hardening",
    cap3_desc: "Enforcing banking-grade Virtual Private Database (VPD) security policies to isolate branch/tenant data seamlessly, backed by fine-grained RBAC permission matrices.",
    cap3_item1: "Rock-solid multi-tenant isolation via VPD policies",
    cap3_item2: "Granular RBAC role and permission matrix engineering",
    cap3_item3: "Comprehensive tamper-proof audit trails for all events",

    cap4_title: "Enterprise AI & RESTful Microservices",
    cap4_desc: "Connecting Oracle APEX with autonomous AI agents and modern frameworks through ORDS, FastAPI endpoints, vector search databases, and Docker pipelines.",
    cap4_item1: "High-throughput APEX-compatible JSON REST endpoints",
    cap4_item2: "Multi-agent autonomous intelligence architectures",
    cap4_item3: "Practical GenAI injection into daily corporate workflows",

    // Projects Section
    proj_badge: "Proven Solutions Portfolio",
    proj_title: "Battle-Tested Systems Powering Real Organizations",
    proj_subtitle: "A showcase of enterprise-grade architectures designed, built, and deployed to production.",
    filter_all: "All Systems",
    filter_apex: "Oracle APEX & ERP",
    filter_ai: "AI Multi-Agent Center",
    filter_sec: "Security & Database",

    proj1_title: "ERPSmartCore & University ERP",
    proj1_desc: "A massive, full-lifecycle ERP platform designed for universities and educational institutions. Covers student admissions, grading, financials, HR, custom responsive themes, and VPD branch security.",

    proj2_title: "AlKadasi AI Intelligence Center",
    proj2_desc: "A production-ready Multi-Agent AI Platform (10 Autonomous Agents) that monitors, evaluates, and ranks AI technologies, offering Oracle APEX-compatible JSON REST endpoints and vector embeddings.",

    proj3_title: "Archive Management & ECM System",
    proj3_desc: "An enterprise document archiving system built 100% inside Oracle Database with 14 APEX pages, Oracle Text full-text search, multi-stage approval workflows, and immutable audit logs.",

    proj4_title: "Dental Clinic & Healthcare ERP",
    proj4_desc: "Complete medical ERP solution for healthcare facilities and dental clinics featuring electronic patient charts, doctor appointment scheduling, billing, and clinical procedure tracking.",

    proj5_title: "Advertising & Media ERP",
    proj5_desc: "Enterprise operations software for outdoor billboard networks and media agencies, streamlining campaign management, digital screen slots, invoicing, and contract renewals.",

    proj_btn_details: "View Architecture Details →",

    // Architecture Visualizer Section
    arch_badge: "Enterprise System Blueprint",
    arch_title: "Three-Tier Highly Resilient Architecture",
    arch_subtitle: "Seamless synergy between modern presentation layers, secure transactional logic, and autonomous intelligence pipelines.",
    arch_node1_title: "Modern Client Interfaces",
    arch_node1_desc: "Responsive Oracle APEX 24.x Universal Theme pages, custom CSS frameworks, and executive dashboards.",
    arch_node2_title: "ORDS & REST Integration",
    arch_node2_desc: "Encrypted microservices, FastAPI gateways, and real-time JSON web credentials with OAuth2.",
    arch_node3_title: "Logic & Security Tier (VPD)",
    arch_node3_desc: "Battle-tested PL/SQL packages, Row-Level Security (RLS/VPD) multi-tenant scoping, and audit layers.",
    arch_node4_title: "Oracle DB Core & AI Engine",
    arch_node4_desc: "Oracle Database 19c/23c, AI Vector Search, automated data retention, and multi-agent AI processors.",

    // Services Section
    serv_badge: "Enterprise Offerings",
    serv_title: "Tailored Solutions & High-Impact Consulting",
    serv_subtitle: "Empowering organizations to transform complex operational bottlenecks into lightning-fast digital assets.",
    serv1_title: "Custom Enterprise ERP Development",
    serv1_desc: "End-to-end development of bespoke ERP systems tailored to your exact organizational structure, unifying finance, HR, inventory, and operations into one command center.",
    serv2_title: "Oracle APEX Modernization & Redesign",
    serv2_desc: "Overhauling legacy APEX or Oracle Forms applications into state-of-the-art web apps with modern glassmorphic UI, responsive layouts, and lightning-fast user experiences.",
    serv3_title: "Database Performance Tuning & Optimization",
    serv3_desc: "In-depth AWR analysis, slow query refactoring, index restructuring, and memory optimization to boost transactional throughput by up to 10x.",
    serv4_title: "Enterprise AI & Autonomous Agent Integration",
    serv4_desc: "Embedding generative AI, intelligent search, and autonomous multi-agent pipelines directly into your operational Oracle workflows.",

    // Contact Section
    contact_badge: "Initiate Collaboration",
    contact_title: "Have a Project or Require Senior Oracle Consultation?",
    contact_subtitle: "Get in touch directly to discuss your system requirements, architecture feasibility, or deployment roadmap.",
    contact_direct_title: "Direct Channels:",
    channel_wa_title: "Direct WhatsApp with Developer",
    channel_mail_title: "Direct Professional Email",
    channel_web_title: "Current Web Portal",
    form_name: "Full Name",
    form_name_ph: "Your Name",
    form_email: "Business Email",
    form_email_ph: "example@domain.com",
    form_type: "Project or Consultation Type",
    form_type_erp: "Complete Custom ERP System",
    form_type_apex: "Oracle APEX Development or Upgrade",
    form_type_tuning: "Oracle Database Tuning & Security",
    form_type_ai: "Enterprise AI Integration",
    form_msg: "Project Details or Inquiry",
    form_msg_ph: "Briefly outline your project requirements, scope, or technical challenge...",
    form_submit: "Send via WhatsApp Immediately",
    form_submit_mail: "Send via Business Email",

    // Footer
    footer_desc: "Setting the benchmark in Oracle APEX engineering, enterprise architecture, database hardening, and AI multi-agent integration.",
    footer_quick_links: "Quick Navigation",
    footer_services: "Capabilities",
    footer_contact_info: "Direct Contact",
    footer_rights: "All rights reserved © 2026 AlKadasi Soft. Engineered to enterprise standards."
  }
};

// Detailed architectural data for modal views
const projectDetails = {
  proj1: {
    titleAr: "نظام ERPSmartCore & ERP University",
    titleEn: "ERPSmartCore & University ERP Platform",
    tagAr: "Oracle APEX 24.x • PL/SQL • VPD Security",
    tagEn: "Oracle APEX 24.x • PL/SQL • VPD Security",
    descAr: `
      <h3>نظرة عامة على النظام:</h3>
      <p>نظام تخطيط موارد مؤسسات متكامل مصمم خصيصاً للمؤسسات الأكاديمية والجامعات الكبرى، يغطي دورة العمل التعليمية والمالية والإدارية بالكامل.</p>
      
      <h4>المعمارية التقنية والمكونات:</h4>
      <ul>
        <li><strong>أمان الفروع (Virtual Private Database - VPD):</strong> عزل كامل لبيانات الكليات والفروع من خلال سياسات RLS وقيد تلقائي لسياق الجلسة (SYS_CONTEXT).</li>
        <li><strong>تخصيص Universal Theme:</strong> ثيم CSS عالي الأناقة صُمم خصيصاً (erp_university_theme.css) لدعم الوضعين الليلي والنهاري وتجاوب كامل مع الشاشات.</li>
        <li><strong>بوابة الطالب والأستاذ:</strong> شاشات تسجيل مقررات، جداول دراسية، رصد درجات لحظي، وسداد رسوم إلكتروني.</li>
        <li><strong>مصفوفة الصلاحيات:</strong> مصفوفة متقدمة من الأدوار والصلاحيات (Admin, Dean, Instructor, Registrar, Accountant, Student).</li>
      </ul>

      <h4>أهم المقاييس المنجزة:</h4>
      <p>معالجة سجلات أكثر من 25,000 طالب، أكثر من 120 شاشة تفاعلية، وسرعة استجابة للصفحات تقل عن 0.4 ثانية بفضل تحسين استعلامات SQL.</p>
    `,
    descEn: `
      <h3>System Overview:</h3>
      <p>A comprehensive Academic & Administrative ERP tailored for high-enrollment universities and educational institutions, managing the end-to-end student lifecycle, financials, and staff.</p>

      <h4>Technical Architecture & Highlights:</h4>
      <ul>
        <li><strong>Branch Security (Virtual Private Database - VPD):</strong> Complete multi-branch isolation via database-level RLS policies mapped to application session contexts.</li>
        <li><strong>Universal Theme Engineering:</strong> Custom bespoke CSS framework (erp_university_theme.css) providing ultra-crisp aesthetics, dark/light adaptation, and mobile responsiveness.</li>
        <li><strong>Student & Faculty Portals:</strong> Course registration, dynamic grade entry, lecture schedules, and electronic fee collection.</li>
        <li><strong>Enterprise RBAC Matrix:</strong> Multi-tiered permissions covering academic deans, department heads, registrars, and bursars.</li>
      </ul>

      <h4>Impact & Performance:</h4>
      <p>Engineered to handle 25,000+ active students across 120+ interactive APEX pages, sustaining sub-400ms page load times through meticulous query tuning.</p>
    `
  },

  proj2: {
    titleAr: "منصة AlKadasi AI Intelligence Center",
    titleEn: "AlKadasi AI Intelligence Center",
    tagAr: "Multi-Agent AI • FastAPI • Python • Qdrant • Docker",
    tagEn: "Multi-Agent AI • FastAPI • Python • Qdrant • Docker",
    descAr: `
      <h3>نظرة عامة على المنصة:</h3>
      <p>منصة ذكاء اصطناعي مؤتمتة تعتمد على شبكة من 10 وكلاء ذاتيي التصرف (Autonomous Agents) لجمع وتحليل وتقييم نماذج الذكاء الاصطناعي وتقديم التوصيات الذكية.</p>

      <h4>المعمارية والترابط مع Oracle APEX:</h4>
      <ul>
        <li><strong>10 وكلاء متخصصين:</strong> (News, Models, Pricing, Research Papers, Frameworks, GitHub, MCP, Evaluation, Recommendation, Router).</li>
        <li><strong>واجهة REST API متوافقة مع APEX:</strong> تم بناء مخرجات JSON خصيصاً لتتغذى منها شاشات وتقارير Oracle APEX مباشرة عبر Web Credentials.</li>
        <li><strong>بنوك بيانات متجهة وتخزين مؤقت:</strong> ربط مع Qdrant لحفظ التضمينات المتجهية و Redis للاستجابة فائقة السرعة.</li>
        <li><strong>لوحات تحكم متطورة:</strong> شاشات تفاعلية عبر Streamlit و APEX Dashboard لمراقبة أداء الوكلاء والتقارير الأسبوعية المؤتمتة.</li>
      </ul>
    `,
    descEn: `
      <h3>Platform Overview:</h3>
      <p>A multi-agent AI intelligence platform driven by 10 specialized autonomous agents that continuously track, evaluate, rank, and recommend emerging AI technologies.</p>

      <h4>Architecture & Oracle APEX Synergy:</h4>
      <ul>
        <li><strong>10 Autonomous Specialists:</strong> Dedicated agents for News, Models, Token Pricing, Papers, MCP Servers, Evaluation, and Routing.</li>
        <li><strong>APEX-Ready REST API:</strong> FastAPI endpoints delivering structured JSON engineered specifically for Oracle APEX REST Data Sources.</li>
        <li><strong>Vector Database & Caching:</strong> Integrated with Qdrant vector store and Redis caching for instant retrieval and fallbacks.</li>
        <li><strong>Operational Dashboards:</strong> Comprehensive Streamlit visual analytics alongside APEX monitoring views.</li>
      </ul>
    `
  },

  proj3: {
    titleAr: "نظام إدارة الوثائق والأرشفة الإلكترونية (Archive ECM)",
    titleEn: "Archive Management & ECM System",
    tagAr: "Oracle 19c/23c • PL/SQL Packages • Oracle Text • APEX",
    tagEn: "Oracle 19c/23c • PL/SQL Packages • Oracle Text • APEX",
    descAr: `
      <h3>نظرة عامة على النظام:</h3>
      <p>نظام أرشفة إلكتروني وحفظ وثائق مؤسسي مبني بالكامل داخل قاعدة بيانات Oracle ومصمم لربط واجهات Oracle APEX مع أداء فائق في التخزين والبحث.</p>

      <h4>المعمارية والمميزات الفنية:</h4>
      <ul>
        <li><strong>دورة حياة المستند الكاملة:</strong> (مسودة → تقديم → قيد المراجعة → معتمد → مرفوض → مؤرشف → ملغي).</li>
        <li><strong>تخزين محلي آمن 100%:</strong> حفظ الملفات والمستندات كـ BLOBs داخل قاعدة البيانات مع حماية التشفير وبدون الحاجة لمستودعات خارجية.</li>
        <li><strong>بحث نصي فائق السرعة (Oracle Text):</strong> فهرسة الكلمات الدلالية ونصوص الـ OCR والملخصات لتمكين البحث الفوري في ملايين الوثائق.</li>
        <li><strong>إصدارات المستندات التلقائية (Versioning):</strong> تتبع التعديلات وحفظ النسخ السابقة ومنع التعديل المتزامن الخاطئ (Optimistic Locking).</li>
      </ul>
    `,
    descEn: `
      <h3>System Overview:</h3>
      <p>A high-security Enterprise Content Management (ECM) and Document Archiving System designed natively inside Oracle Database with 14 customized APEX pages.</p>

      <h4>Technical Architecture & Features:</h4>
      <ul>
        <li><strong>Rigorous Document Lifecycle:</strong> Managed state machine (Draft → Submitted → Under Review → Approved → Rejected → Archived).</li>
        <li><strong>Native In-Database Storage:</strong> Documents secured as encrypted BLOBs with complete isolation and zero external file-storage dependencies.</li>
        <li><strong>Oracle Text (CONTEXT) Indexing:</strong> High-speed full-text search across titles, descriptions, tags, and OCR extracted texts.</li>
        <li><strong>Automated Version Control & Audit:</strong> Row-level versioning, optimistic locking (ROW_VERSION_ID), and immutable audit logs.</li>
      </ul>
    `
  },

  proj4: {
    titleAr: "نظام إدارة العيادات والمراكز الطبية (Dental & Healthcare ERP)",
    titleEn: "Dental Clinic & Healthcare ERP",
    tagAr: "Oracle APEX • Medical Records • Billing • Scheduling",
    tagEn: "Oracle APEX • Medical Records • Billing • Scheduling",
    descAr: `
      <h3>نظرة عامة على النظام:</h3>
      <p>حل متكامل لإدارة المراكز الطبية وعيادات الأسنان، يربط السجلات الطبية للمرضى مع العيادات والمختبرات والمحاسبة.</p>

      <h4>المميزات الفنية:</h4>
      <ul>
        <li><strong>المخطط السني الرقمي التفاعلي (Interactive Dental Chart):</strong> واجهة تفاعلية لرسم وتوثيق علاجات الأسنان والإجراءات الطبية.</li>
        <li><strong>إدارة المواعيد والانتظار:</strong> تقويم ذكي لجدولة مواعيد الأطباء وتقليل وقت انتظار المرضى.</li>
        <li><strong>الفوترة والتأمين:</strong> إدارة الفواتير والمدفوعات والمطالبات التأمينية بدقة وسهولة.</li>
      </ul>
    `,
    descEn: `
      <h3>System Overview:</h3>
      <p>A modern healthcare management suite designed for multi-doctor clinics and dental surgery centers, integrating patient care with billing and operations.</p>

      <h4>Key Highlights:</h4>
      <ul>
        <li><strong>Interactive Dental Charting:</strong> Custom visual canvas for charting dental procedures, tooth conditions, and treatment plans.</li>
        <li><strong>Smart Appointment Scheduling:</strong> Multi-practitioner calendar with appointment reminders and queue management.</li>
        <li><strong>Billing & Insurance Claims:</strong> Streamlined invoicing, installment plans, and insurance coverage verification.</li>
      </ul>
    `
  },

  proj5: {
    titleAr: "نظام إدارة شركات الدعاية والإعلان (Advertising ERP)",
    titleEn: "Advertising & Media ERP",
    tagAr: "Oracle APEX • Billboard Scheduling • Contracts • Finance",
    tagEn: "Oracle APEX • Billboard Scheduling • Contracts • Finance",
    descAr: `
      <h3>نظرة عامة على النظام:</h3>
      <p>نظام متخصص لإدارة أصول الإعلانات الخارجية واللوحات الإلكترونية، وحملات العملاء التسويقية، ومتابعة العقود والتحصيلات.</p>

      <h4>المميزات الفنية:</h4>
      <ul>
        <li><strong>جدولة مساحات اللوحات والشاشات:</strong> تقويم تفاعلي يوضح حالة كل لوحة (شاغرة، محجوزة، قيد الصيانة).</li>
        <li><strong>إدارة العقود والأقساط:</strong> توليد العقود الرقمية ومتابعة استحقاق الدفعات والتنبيهات التلقائية.</li>
        <li><strong>تقارير الأرباح والإشغال:</strong> لوحات تحكم بيانية توضح نسب إشغال الأصول الإعلانية والعائد المالي لكل موقع.</li>
      </ul>
    `,
    descEn: `
      <h3>System Overview:</h3>
      <p>A specialized ERP engineered for outdoor media companies and advertising agencies managing billboard networks, digital hoardings, and client campaigns.</p>

      <h4>Key Highlights:</h4>
      <ul>
        <li><strong>Visual Asset Slot Booking:</strong> Interactive matrix scheduler indicating available, booked, and maintenance slots.</li>
        <li><strong>Contract Lifecycle & Invoicing:</strong> Automated billing milestones, renewal alerts, and payment collections.</li>
        <li><strong>Occupancy & Yield Analytics:</strong> Real-time financial dashboards measuring billboard ROI and location performance.</li>
      </ul>
    `
  }
};

// --------------------------------------------------------------------------
// 2. Application State & Controller
// --------------------------------------------------------------------------
const AppState = {
  currentLang: localStorage.getItem('alkadasi_lang') || 'ar',
  currentTheme: localStorage.getItem('alkadasi_theme') || 'dark',

  init() {
    this.applyTheme(this.currentTheme);
    this.applyLanguage(this.currentLang);
    this.setupEventListeners();
    this.setupIntersectionObservers();
    this.setupTypingEffect();
  },

  applyTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('alkadasi_theme', theme);

    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  },

  toggleTheme() {
    const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(nextTheme);
  },

  applyLanguage(lang) {
    this.currentLang = lang;
    const isAr = lang === 'ar';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.body.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    localStorage.setItem('alkadasi_lang', lang);

    // Update Text Elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // Update Placeholders with data-i18n-ph
    const phElements = document.querySelectorAll('[data-i18n-ph]');
    phElements.forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (translations[lang] && translations[lang][key]) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });

    // Update Lang Toggle Button Label
    const langBtnText = document.getElementById('langBtnText');
    if (langBtnText) {
      langBtnText.textContent = isAr ? 'English' : 'العربية';
    }
  },

  toggleLanguage() {
    const nextLang = this.currentLang === 'ar' ? 'en' : 'ar';
    this.applyLanguage(nextLang);
  },

  setupEventListeners() {
    // Theme toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Language toggle
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', () => this.toggleLanguage());
    }

    // Mobile nav toggle
    const mobileNavBtn = document.getElementById('mobileNavToggle');
    const navLinks = document.getElementById('navLinks');
    if (mobileNavBtn && navLinks) {
      mobileNavBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
      });
      // Close menu on nav-link click
      navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
      });
    }

    // Sticky Navbar on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }
      this.updateActiveNav();
    });

    // Project Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'flex';
            setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => { card.style.display = 'none'; }, 250);
          }
        });
      });
    });

    // Project Details Modal
    const modal = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const detailButtons = document.querySelectorAll('[data-project-id]');

    detailButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project-id');
        this.openProjectModal(projectId);
      });
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', () => this.closeProjectModal());
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeProjectModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeProjectModal();
    });

    // Contact Form - WhatsApp & Email Dispatch
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleContactSubmit();
      });
    }

    const emailSubmitBtn = document.getElementById('emailSubmitBtn');
    if (emailSubmitBtn) {
      emailSubmitBtn.addEventListener('click', () => {
        this.handleEmailSubmit();
      });
    }
  },

  openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    const isAr = this.currentLang === 'ar';
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');

    if (modalTitle) modalTitle.textContent = isAr ? data.titleAr : data.titleEn;
    if (modalContent) modalContent.innerHTML = isAr ? data.descAr : data.descEn;

    modal?.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal?.classList.remove('active');
    document.body.style.overflow = '';
  },

  updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink?.classList.add('active');
      } else {
        navLink?.classList.remove('active');
      }
    });
  },

  setupIntersectionObservers() {
    // Number Counters
    const counterElements = document.querySelectorAll('.counter-number');
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetNumber = parseInt(target.getAttribute('data-target'), 10);
          const suffix = target.getAttribute('data-suffix') || '';
          this.animateNumber(target, targetNumber, suffix);
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));
  },

  animateNumber(element, target, suffix) {
    let start = 0;
    const duration = 1800;
    const stepTime = 25;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        element.textContent = target.toLocaleString() + suffix;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(start).toLocaleString() + suffix;
      }
    }, stepTime);
  },

  setupTypingEffect() {
    const typingElement = document.getElementById('typingText');
    if (!typingElement) return;

    const words = [
      "Oracle APEX 24.x",
      "Enterprise ERP Systems",
      "PL/SQL & High-Performance DB",
      "Multi-Agent AI Intelligence",
      "Banking-Grade VPD Security"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 40 : 90;

      if (!isDeleting && charIndex === currentWord.length) {
        speed = 2000; // Pause at full word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
      }

      setTimeout(type, speed);
    };

    type();
  },

  handleContactSubmit() {
    const name = document.getElementById('userName')?.value.trim();
    const email = document.getElementById('userEmail')?.value.trim();
    const typeSelect = document.getElementById('projectType');
    const typeText = typeSelect?.options[typeSelect.selectedIndex]?.text || '';
    const message = document.getElementById('userMessage')?.value.trim();

    if (!name || !message) {
      alert(this.currentLang === 'ar' ? 'يرجى كتابة الاسم والرسالة أولاً' : 'Please provide your name and message.');
      return;
    }

    // Format WhatsApp Message
    const waText = encodeURIComponent(
      `*طلب استشارة / مشروع جديد - AlKadasi Soft*\n\n` +
      `👤 *الاسم:* ${name}\n` +
      `📧 *البريد:* ${email || 'غير محدد'}\n` +
      `📌 *نوع المشروع:* ${typeText}\n\n` +
      `💬 *التفاصيل:*\n${message}`
    );

    // Target WhatsApp link (Replace with user's phone if available, or direct international format)
    const waUrl = `https://api.whatsapp.com/send?text=${waText}`;
    window.open(waUrl, '_blank');
  },

  handleEmailSubmit() {
    const name = document.getElementById('userName')?.value.trim();
    const email = document.getElementById('userEmail')?.value.trim();
    const typeSelect = document.getElementById('projectType');
    const typeText = typeSelect?.options[typeSelect.selectedIndex]?.text || 'Enterprise Inquiry';
    const message = document.getElementById('userMessage')?.value.trim();

    const subject = encodeURIComponent(`Inquiry from AlKadasi Soft Portfolio: ${typeText} (${name})`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject Type: ${typeText}\n\nMessage Details:\n${message}`
    );

    window.location.href = `mailto:alkadasisoft@gmail.com?subject=${subject}&body=${body}`;
  }
};

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  AppState.init();
});

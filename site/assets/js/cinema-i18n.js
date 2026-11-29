/* Cinematic EN / AR language pack — loaded before cinema.js */
window.CINEMA_I18N = {
  en: {
    copy: {
      ui: { lang: "中文", site: "Full site", pdf: "PDF (FR)", scroll: "Scroll" },
      rail: ["Opening", "Context", "System", "Model", "RIMU", "Foundation", "2031", "Decision"],
      hero: {
        kicker: "NOUAKCHOTT · 2026–2031 · CHINA — MAURITANIA",
        title1: "Two countries",
        title2: "One platform",
        sub: "An official channel, a super-app and a sovereign compute base. One architecture linking China and West Africa.",
        cta: "Enter the story",
        site: "View full site",
        net: { china: "China", mauritania: "Mauritania", hub: "Nouakchott", africa: "West Africa" },
        stats: [
          { value: "2.5 M", label: "monthly active users · 2031" },
          { value: "150–220 M", label: "USD annual revenue · 2031" },
          { value: "30–40 k", label: "direct + ecosystem jobs · 5 years" }
        ]
      },
      constat: {
        kicker: "01 · CONTEXT",
        title1: "Four bottlenecks",
        title2: "A systemic answer",
        lead: "The problem is not a lack of projects. It is the absence of a system that connects flows, rules and uses.",
        line: "The answer is not another website. It is a system.",
        beforeLabel: "Today",
        beforeValue: "< 20%",
        beforeDesc: "adult digital accounts",
        afterLabel: "With the platform · 2031",
        afterValue: "≈ 50%",
        afterDesc: "adult digital accounts"
      },
      systeme: {
        kicker: "02 · ARCHITECTURE",
        title1: "Three pillars",
        title2: "Six sectors, four layers",
        lead: "One system, not a sum of projects: a bilateral entry point, a super-app and a sovereign compute base.",
        line: "Everything connects."
      },
      modele: {
        kicker: "03 · THE LIVING MODEL",
        lead: "Four scenes to see how the system actually works.",
        tabs: ["Capital", "Goods", "Showroom", "Payments"],
        pause: "Pause", resume: "Resume", replay: "Replay",
        revKicker: "2031 REVENUE · COMMON LEDGER",
        revTotal: "TOTAL", revTotalVal: "150–220 M USD",
        slides: [
          { no: "01 / 04", kicker: "CAPITAL", title1: "Capital enters", title2: "the system",
            lead: "From investors to projects, from projects to jobs: the first loop finances the country's capacity.",
            tag: "CAPITAL", img: "../img/cinema/capital.jpg", pos: "center 46%",
            metrics: [
              { v: "800 M–1.2 B", l: "USD investment intentions" },
              { v: "5–8", l: "projects in a substantive phase" },
              { v: "30–40 k", l: "direct + ecosystem jobs · 5 years" }
            ],
            nodes: [
              { x: 7, t: "CHINA", b: "Investors" },
              { x: 32, t: "PLATFORM", b: "Bankable projects" },
              { x: 58, t: "MAURITANIA", b: "Works · jobs" },
              { x: 84, t: "RETURN", b: "Capacity · reinvestment" }
            ] },
          { no: "02 / 04", kicker: "GOODS", title1: "From ship", title2: "to truck",
            lead: "Nouakchott becomes the hub: containers, customs, trucks, circulation to the showroom and the sub-region.",
            tag: "GOODS", img: "../img/cinema/port.jpg", pos: "center 48%",
            metrics: [
              { v: "800 M–2 B", l: "USD/year of goods transit" },
              { v: "5 markets", l: "served from the hub" },
              { v: "1 hub", l: "Nouakchott · storage · distribution" }
            ],
            nodes: [
              { x: 7, t: "CARGO", b: "Containers" },
              { x: 32, t: "PORT", b: "Customs · unloading" },
              { x: 58, t: "TRUCKS", b: "Nouakchott hub" },
              { x: 84, t: "WEST AFRICA", b: "Buyers" }
            ] },
          { no: "03 / 04", kicker: "SHOWROOM · RIMU", title1: "We see", title2: "We order",
            lead: "A physical showroom and a shop in your pocket: products, prices, sellers, orders — one journey.",
            tag: "SHOWROOM · RIMU", img: "../img/cinema/showroom.jpg", pos: "center 46%",
            phone: "assets/img/rimu/02-marche.webp", price: "PRODUCTS · PRICES · SELLER", coin: "RIMP · payment",
            metrics: [
              { v: "15–60 s", l: "short videos · light formats" },
              { v: "FR · AR · EN", l: "launch languages" },
              { v: "Live · Shop · Jobs", l: "one account" }
            ],
            nodes: [
              { x: 7, t: "BUYER", b: "Sees · compares" },
              { x: 32, t: "SHOWROOM", b: "Seller · products" },
              { x: 58, t: "RIMU", b: "Order · mobile" },
              { x: 84, t: "RIMP", b: "Payment" }
            ] },
          { no: "04 / 04", kicker: "PAYMENTS · REVENUE", title1: "Money returns", title2: "to the circuit",
            lead: "Every order, content and payment feeds one ledger: revenue stays in ouguiyas and finances the next step.",
            tag: "PAYMENTS · REVENUE", img: "../img/cinema/payment.jpg", pos: "center 42%",
            metrics: [
              { v: "2.5 M", l: "monthly active users · 2031" },
              { v: "2.8 M", l: "RIMP wallets" },
              { v: "40 min/day", l: "daily time spent" }
            ],
            nodes: [
              { x: 7, t: "CREATORS", b: "Content · audience" },
              { x: 32, t: "MERCHANTS", b: "Sales · orders" },
              { x: 58, t: "RIMP", b: "Payments" },
              { x: 84, t: "COMMON LEDGER", b: "Revenue · reinvestment" }
            ],
            revenue: [
              { n: "RIMU · content", v: "30–50 M" },
              { n: "RIMP · payments", v: "90–140 M" },
              { n: "Calcul · AI", v: "30–40 M" }
            ] }
        ]
      },
      rimu: {
        kicker: "04 · DAILY LIFE", title1: "A day", title2: "One app",
        lead: "Content, goods, jobs and public services: RIMU connects everyday uses in one experience.",
        line: "The operating system of daily life.",
        facts: [
          { value: "FR · AR · EN", label: "launch languages" },
          { value: "15–60 s", label: "short videos and light formats" },
          { value: "Live · Shop · Jobs", label: "one account" }
        ]
      },
      ia: {
        kicker: "05 · FOUNDATION", title1: "Data and models", title2: "stay in the country",
        lead: "Four layers, three phases, one rule: data, models and the ledger stay on national territory.",
        statement1: "One rule.", statement2: "Data and models stay in the country.",
        phases: [
          { year: "2026", name: "Inference and moderation", fig: "18 months · ≈ 1 MW" },
          { year: "2027–29", name: "Training / inference", fig: "36 months · ≈ 2–3 MW" },
          { year: "2030–31", name: "Modular extension", fig: "≈ 2–3 MW" }
        ],
        stats: [
          { value: "≈ 100", label: "accelerator cards · phase 1" },
          { value: "≈ 1 MW", label: "power · phase 1" },
          { value: "30–40 M", label: "USD compute revenue · 2031" }
        ]
      },
      impact: {
        kicker: "06 · 2031", title1: "What this", title2: "changes",
        lead: "An ambitious scenario, traced end to end: users, revenue, accounts, jobs. Every figure has a source or an assumption.",
        line: "From a transit point to a services hub.",
        hub: { name: "Nouakchott", sub: "West African hub" },
        note: "Ambitious scenario · non-contractual figures · methodology available on the full site."
      },
      decision: {
        kicker: "07 · DECISION", title1: "Five decisions", title2: "One channel",
        lead: "Without any major upfront budget and without confirming amounts that are already agreed: five points to clarify at the same time.",
        line: "Open the channel, now.",
        contact: "AUREON DIGITAL · Nouakchott, Mauritania",
        email: "contact@aureondigital.mr"
      }
    },
    arrays: {
      problems: [
        { label: "national recommendation rule", text: "Young people's screen time is exported, without a national rule." },
        { label: "adult digital accounts", text: "Cash circulates outside the circuit and remains hard to audit." },
        { label: "central model hosted in country", text: "Data, models and moderation are hosted abroad." },
        { label: "single price drives growth (4.5%)", text: "Raw minerals and unprocessed catch carry revenue." }
      ],
      pillars: [
        { name: "Bilateral platform", value: "5–8 projects" },
        { name: "RIMU", value: "2.5 M users" },
        { name: "AI compute", value: "≈ 100 cards" }
      ],
      businesses: [
        { name: "Projects & investment", value: "5–8 projects" },
        { name: "Wholesale trade", value: "300–800 M USD" },
        { name: "Consumer goods", value: "80–150 M USD" },
        { name: "Finance & RIMP", value: "2.8 M wallets" },
        { name: "Training & talent", value: "1,000–3,000" },
        { name: "Health & telemedicine", value: "8–15 points" }
      ],
      layers: [
        { name: "Experience layer", kw: "RIMU · light web · low bandwidth" },
        { name: "Middleware layer", kw: "Identity · content · RIMP payment" },
        { name: "Intelligence layer", kw: "Recommendation · moderation · transcription" },
        { name: "Infrastructure layer", kw: "Tier III · GPU · green power" }
      ],
      phones: [
        { caption: "The feed", sub: "Short videos and lives" },
        { caption: "The product", sub: "See, choose, order" },
        { caption: "The market", sub: "Buy, sell, pay" }
      ],
      impact: [
        { value: "2.5 M", label: "monthly active users · 2031" },
        { value: "150–220 M", label: "USD annual revenue · 2031" },
        { value: "2.8 M", label: "RIMP wallets" },
        { value: "30–40 k", label: "direct + ecosystem jobs · 5 years" }
      ],
      hub: [{ name: "China" }, { name: "Senegal" }, { name: "Mali" }, { name: "Côte d'Ivoire" }, { name: "West Africa" }],
      decisions: [
        { title: "Organisation and policies", status: "To clarify" },
        { title: "Sites and project lists", status: "To clarify" },
        { title: "Funding and budget", status: "To clarify" },
        { title: "Finance and regulations", status: "To clarify" },
        { title: "Diplomacy and data", status: "To clarify" }
      ]
    }
  },
  ar: {
    copy: {
      ui: { lang: "中文", site: "الموقع الكامل", pdf: "ملف PDF (FR)", scroll: "مرّر" },
      rail: ["الافتتاح", "السياق", "النظام", "النموذج", "RIMU", "القاعدة", "2031", "القرار"],
      hero: {
        kicker: "نواكشوط · 2026–2031 · الصين — موريتانيا",
        title1: "دولتان",
        title2: "منصة واحدة",
        sub: "قناة رسمية، وتطبيق شامل، وقاعدة حوسبة سيادية. بنية واحدة تربط الصين وغرب أفريقيا.",
        cta: "ادخل القصة",
        site: "عرض الموقع الكامل",
        net: { china: "الصين", mauritania: "موريتانيا", hub: "نواكشوط", africa: "غرب أفريقيا" },
        stats: [
          { value: "2.5 مليون", label: "مستخدم نشط شهرياً · 2031" },
          { value: "150–220 مليون", label: "دولار إيرادات سنوية · 2031" },
          { value: "30–40 ألف", label: "وظائف مباشرة ووظائف المنظومة · 5 سنوات" }
        ]
      },
      constat: {
        kicker: "01 · السياق",
        title1: "أربع عوائق",
        title2: "إجابة نظامية",
        lead: "المشكلة ليست نقص المشاريع، بل غياب نظام يربط التدفقات والقواعد والاستخدامات.",
        line: "الإجابة ليست موقعاً إضافياً، بل نظام.",
        beforeLabel: "اليوم",
        beforeValue: "أقل من 20%",
        beforeDesc: "حسابات رقمية للبالغين",
        afterLabel: "مع المنصة · 2031",
        afterValue: "نحو 50%",
        afterDesc: "حسابات رقمية للبالغين"
      },
      systeme: {
        kicker: "02 · البنية",
        title1: "ثلاث ركائز",
        title2: "ستة قطاعات، أربع طبقات",
        lead: "نظام واحد، لا مجموع مشاريع: نقطة دخول ثنائية، وتطبيق شامل، وقاعدة حوسبة سيادية.",
        line: "كل شيء متصل."
      },
      modele: {
        kicker: "03 · النموذج الحي",
        lead: "أربعة مشاهد لفهم كيف يعمل النظام فعلاً.",
        tabs: ["رأس المال", "السلع", "المعرض", "المدفوعات"],
        pause: "إيقاف", resume: "متابعة", replay: "إعادة",
        revKicker: "إيرادات 2031 · السجل المشترك",
        revTotal: "الإجمالي", revTotalVal: "150–220 مليون دولار",
        slides: [
          { no: "01 / 04", kicker: "رأس المال", title1: "رأس المال يدخل", title2: "النظام",
            lead: "من المستثمرين إلى المشاريع، ومن المشاريع إلى الوظائف: الدائرة الأولى تمول قدرة البلد.",
            tag: "رأس المال", img: "../img/cinema/capital.jpg", pos: "center 46%",
            metrics: [
              { v: "800 مليون–1.2 مليار", l: "دولار نوايا استثمار" },
              { v: "5–8", l: "مشاريع في مرحلة جدية" },
              { v: "30–40 ألف", l: "وظائف مباشرة ووظائف المنظومة · 5 سنوات" }
            ],
            nodes: [
              { x: 7, t: "الصين", b: "المستثمرون" },
              { x: 32, t: "المنصة", b: "مشاريع قابلة للتمويل" },
              { x: 58, t: "موريتانيا", b: "ورش · وظائف" },
              { x: 84, t: "العائد", b: "القدرة · إعادة الاستثمار" }
            ] },
          { no: "02 / 04", kicker: "السلع", title1: "من السفينة", title2: "إلى الشاحنة",
            lead: "تصبح نواكشوط المركز: حاويات وجمارك وشاحنات ودوران نحو المعرض والمنطقة.",
            tag: "السلع", img: "../img/cinema/port.jpg", pos: "center 48%",
            metrics: [
              { v: "800 مليون–2 مليار", l: "دولار سلع تمر سنوياً" },
              { v: "5 أسواق", l: "تُخدم من المركز" },
              { v: "مركز واحد", l: "نواكشوط · تخزين · توزيع" }
            ],
            nodes: [
              { x: 7, t: "الشحن", b: "حاويات" },
              { x: 32, t: "الميناء", b: "جمارك · تفريغ" },
              { x: 58, t: "الشاحنات", b: "مركز نواكشوط" },
              { x: 84, t: "غرب أفريقيا", b: "المشترون" }
            ] },
          { no: "03 / 04", kicker: "المعرض · RIMU", title1: "نرى", title2: "نطلب",
            lead: "معرض فعلي ومتجر في الجيب: منتجات وأسعار وبائعون وطلب — رحلة واحدة.",
            tag: "المعرض · RIMU", img: "../img/cinema/showroom.jpg", pos: "center 46%",
            phone: "assets/img/rimu/02-marche.webp", price: "منتجات · أسعار · بائع", coin: "RIMP · دفع",
            metrics: [
              { v: "15–60 ثانية", l: "فيديوهات قصيرة · صيغ خفيفة" },
              { v: "FR · AR · EN", l: "لغات الإطلاق" },
              { v: "بث · متجر · وظائف", l: "حساب واحد" }
            ],
            nodes: [
              { x: 7, t: "المشتري", b: "يرى · يقارن" },
              { x: 32, t: "المعرض", b: "البائع · المنتجات" },
              { x: 58, t: "RIMU", b: "الطلب · الهاتف" },
              { x: 84, t: "RIMP", b: "الدفع" }
            ] },
          { no: "04 / 04", kicker: "المدفوعات · الإيرادات", title1: "المال يعود", title2: "إلى الدائرة",
            lead: "كل طلب ومحتوى ودفع يغذي سجلاً واحداً: تبقى الإيرادات بالأوقية وتمول الخطوة التالية.",
            tag: "المدفوعات · الإيرادات", img: "../img/cinema/payment.jpg", pos: "center 42%",
            metrics: [
              { v: "2.5 مليون", l: "مستخدم نشط شهرياً · 2031" },
              { v: "2.8 مليون", l: "محفظة RIMP" },
              { v: "40 دقيقة/يوم", l: "الوقت اليومي" }
            ],
            nodes: [
              { x: 7, t: "المبدعون", b: "محتوى · جمهور" },
              { x: 32, t: "التجار", b: "مبيعات · طلبات" },
              { x: 58, t: "RIMP", b: "مدفوعات" },
              { x: 84, t: "السجل المشترك", b: "إيرادات · إعادة استثمار" }
            ],
            revenue: [
              { n: "RIMU · المحتوى", v: "30–50 مليون" },
              { n: "RIMP · المدفوعات", v: "90–140 مليون" },
              { n: "Calcul · الذكاء الاصطناعي", v: "30–40 مليون" }
            ] }
        ]
      },
      rimu: {
        kicker: "04 · الحياة اليومية", title1: "يوم واحد", title2: "تطبيق واحد",
        lead: "المحتوى والسلع والوظائف والخدمات العامة: RIMU يربط الاستخدامات اليومية في تجربة واحدة.",
        line: "نظام تشغيل الحياة اليومية.",
        facts: [
          { value: "FR · AR · EN", label: "لغات الإطلاق" },
          { value: "15–60 ثانية", label: "فيديوهات قصيرة وصيغ خفيفة" },
          { value: "بث · متجر · وظائف", label: "حساب واحد" }
        ]
      },
      ia: {
        kicker: "05 · القاعدة", title1: "البيانات والنماذج", title2: "تبقى في البلد",
        lead: "أربع طبقات وثلاث مراحل وقاعدة واحدة: البيانات والنماذج والسجل تبقى على التراب الوطني.",
        statement1: "قاعدة واحدة.", statement2: "البيانات والنماذج تبقى في البلد.",
        phases: [
          { year: "2026", name: "الاستنتاج والمراجعة", fig: "18 شهراً · نحو 1 ميغاواط" },
          { year: "2027–29", name: "التدريب / الاستنتاج", fig: "36 شهراً · نحو 2–3 ميغاواط" },
          { year: "2030–31", name: "توسع معياري", fig: "نحو 2–3 ميغاواط" }
        ],
        stats: [
          { value: "نحو 100", label: "بطاقة تسريع · المرحلة 1" },
          { value: "نحو 1 ميغاواط", label: "الطاقة · المرحلة 1" },
          { value: "30–40 مليون", label: "دولار إيرادات الحوسبة · 2031" }
        ]
      },
      impact: {
        kicker: "06 · 2031", title1: "ما يغيّره", title2: "هذا",
        lead: "سيناريو طموح، متتبع من البداية إلى النهاية: مستخدمون وإيرادات وحسابات ووظائف. كل رقم له مصدر أو افتراض.",
        line: "من نقطة عبور إلى مركز خدمات.",
        hub: { name: "نواكشوط", sub: "مركز غرب أفريقيا" },
        note: "سيناريو طموح · أرقام غير تعاقدية · المنهجية متاحة في الموقع الكامل."
      },
      decision: {
        kicker: "07 · القرار", title1: "خمسة قرارات", title2: "قناة واحدة",
        lead: "دون تمويل مسبق كبير ودون تأكيد مبالغ متفق عليها: خمس نقاط للتوضيح في الوقت نفسه.",
        line: "افتح القناة، الآن.",
        contact: "أوريون ديجيتال · نواكشوط، موريتانيا",
        email: "contact@aureondigital.mr"
      }
    },
    arrays: {
      problems: [
        { label: "قاعدة وطنية للتوصية", text: "وقت شاشة الشباب يُصدَّر دون قاعدة وطنية." },
        { label: "حسابات رقمية للبالغين", text: "النقد يدور خارج الدائرة ويصعب تدقيقه." },
        { label: "نموذج مركزي مستضاف في البلد", text: "البيانات والنماذج والمراجعة مستضافة في الخارج." },
        { label: "سعر واحد يقود النمو (4.5%)", text: "الخامات والمنتجات غير المصنعة تحمل الإيرادات." }
      ],
      pillars: [
        { name: "المنصة الثنائية", value: "5–8 مشاريع" },
        { name: "RIMU", value: "2.5 مليون مستخدم" },
        { name: "حوسبة الذكاء الاصطناعي", value: "نحو 100 بطاقة" }
      ],
      businesses: [
        { name: "المشاريع والاستثمار", value: "5–8 مشاريع" },
        { name: "تجارة الجملة", value: "300–800 مليون دولار" },
        { name: "السلع الاستهلاكية", value: "80–150 مليون دولار" },
        { name: "المال و RIMP", value: "2.8 مليون محفظة" },
        { name: "التدريب والمواهب", value: "1,000–3,000" },
        { name: "الصحة والطب عن بعد", value: "8–15 نقطة" }
      ],
      layers: [
        { name: "طبقة التجربة", kw: "RIMU · ويب خفيف · نطاق منخفض" },
        { name: "الطبقة الوسيطة", kw: "هوية · محتوى · دفع RIMP" },
        { name: "الطبقة الذكية", kw: "توصية · مراجعة · نسخ" },
        { name: "طبقة البنية التحتية", kw: "Tier III · GPU · طاقة خضراء" }
      ],
      phones: [
        { caption: "الخلاصة", sub: "فيديوهات قصيرة وبث مباشر" },
        { caption: "المنتج", sub: "شاهد، اختر، اطلب" },
        { caption: "السوق", sub: "بيع، شراء، دفع" }
      ],
      impact: [
        { value: "2.5 مليون", label: "مستخدم نشط شهرياً · 2031" },
        { value: "150–220 مليون", label: "دولار إيرادات سنوية · 2031" },
        { value: "2.8 مليون", label: "محفظة RIMP" },
        { value: "30–40 ألف", label: "وظائف مباشرة ووظائف المنظومة · 5 سنوات" }
      ],
      hub: [{ name: "الصين" }, { name: "السنغال" }, { name: "مالي" }, { name: "ساحل العاج" }, { name: "غرب أفريقيا" }],
      decisions: [
        { title: "التنظيم والسياسات", status: "لتوضيح" },
        { title: "المواقع وقوائم المشاريع", status: "لتوضيح" },
        { title: "التمويل والميزانية", status: "لتوضيح" },
        { title: "المال واللوائح", status: "لتوضيح" },
        { title: "الدبلوماسية والبيانات", status: "لتوضيح" }
      ]
    }
  }
};

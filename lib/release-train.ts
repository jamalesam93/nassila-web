/** Public release train — user-facing only. App semver ≠ Sanad SNN checkpoints. */

export const CURRENT_RELEASE = {
  version: '3.0.3',
  codenameEn: 'Zero-Setup Local AI & In-App Updates',
  codenameAr: 'الذكاء المحلي المُدار والتحديث التلقائي',
  date: '2026-12-26',
  workers: {
    maktabOcr: 'live',
    shahid: 'live',
  },
} as const

export type ReleaseTrainEntry = {
  version: string
  codenameEn: string
  codenameAr: string
  status: 'shipped' | 'planned'
  summaryEn: string
  summaryAr: string
}

/** Upcoming / not yet shipped — user-visible focus only. */
export const RELEASE_TRAIN: ReleaseTrainEntry[] = [
  {
    version: '3.1.0',
    codenameEn: 'Masdar Auto + Bibliography Redesign',
    codenameAr: 'مصدر آلي + إعادة تصميم المراجع',
    status: 'planned',
    summaryEn:
      'Redesigned one-click Bibliography Studio flow (single smart input, unified Clean & Verify pipeline, always-visible Style & Export bar) paired with auto cited-PDF ingest, configurable library proxy prefixes, page provenance chips, and Zenodo/GitHub Resolve — built natively on Tauri v2.',
    summaryAr:
      'إعادة تصميم شاملة لقسم المراجع بتجربة سلسة بنقرة واحدة (حقل إدخال ذكي موحّد، ومسار تنظيف وتحقق مدمج، وشريط أسلوب وتصدير ظاهر دائمًا) بالتكامل مع الاستيعاب الآلي لملفات PDF المستشهد بها، وبادئات بروكسي المكتبات الجامعية، وشارات توثيق الصفحة، ومطابقة Zenodo وGitHub على Tauri v2.',
  },
  {
    version: '3.2.0',
    codenameEn: 'Tasnif Risk',
    codenameAr: 'تصنيف المخاطر',
    status: 'planned',
    summaryEn:
      'Retraction and correction flags, preprint-to-published resolution, and predatory-list update cadence.',
    summaryAr:
      'تنبيهات الأبحاث المسحوبة والمصححة، ومطابقة المسودات بالنسخ المنشورة، وتحديث دوري لقوائم المجلات المشبوهة.',
  },
]

export const SHIPPED_CODENAMES: ReleaseTrainEntry[] = [
  {
    version: '3.0.3',
    codenameEn: 'Zero-Setup Local AI & In-App Updates',
    codenameAr: 'الذكاء المحلي المُدار والتحديث التلقائي',
    status: 'shipped',
    summaryEn:
      'One-click managed local AI runtime (resumable downloads for llama.cpp Vulkan/CPU, bilingual Sanad 7B DKL-5.6G, and EmbeddingGemma Q8_0 with Dual-Process Split & crash-safe Windows Job Object cleanup), Ed25519-signed in-app updates for NSIS/MSI installs, and clean formatted Markdown release notes inside About Nassila.',
    summaryAr:
      'بيئة ذكاء محلي مُدارة بنقرة واحدة (تنزيل قابل للاستئناف لمحرك llama.cpp وسند 7B DKL-5.6G وEmbeddingGemma مع فصل عمليات يمنع تعارض ذاكرة VRAM وتنظيف تلقائي عند الإغلاق)، وتحديثات موقّعة داخل التطبيق لنسخ NSIS وMSI، وعرض منسّق لملخص الإصدارات بصيغة Markdown.',
  },
  {
    version: '3.0.2',
    codenameEn: 'Native Intelligence Wiring & Codebase Hardening',
    codenameAr: 'ربط الذكاء الأصيل وتحصين الشفرة',
    status: 'shipped',
    summaryEn:
      'Wired vendored Rust maktab-cite (DocumentIr, exact UTF-16 spans, live outline) and optional local EmbeddingGemma retrieval end-to-end, trimmed 8,000+ redundant lines of code and 221 unused i18n keys, and shipped 6 accuracy fixes from a live 8-manuscript EN/AR audit.',
    summaryAr:
      'ربط مكتبة maktab-cite الأصلية في Rust والاسترجاع الدلالي المحلي لـ EmbeddingGemma بالكامل، وتقليص أكثر من 8,000 سطر زائد و221 مفتاح ترجمة غير مستخدم، مع 6 إصلاحات دقة مستخلصة من تدقيق حي لثماني مخطوطات عربية وإنجليزية.',
  },
  {
    version: '3.0.1',
    codenameEn: 'Native Stability & Audit Accuracy',
    codenameAr: 'استقرار الأصيلة ودقة التدقيق',
    status: 'shipped',
    summaryEn:
      '28 bug fixes from real-world EN/AR multi-manuscript audits: working Document Outline jump/highlight, async non-blocking Rust extraction/OCR, Tauri v2 drag-and-drop, Nassila 2.x settings migration, deterministic Sanad temperature (0.0) & /v1 URL normalization, external links in OS browser, decimal/Elsevier/Arabic bibliography header fixes, and Arabic validation localization.',
    summaryAr:
      '28 إصلاحًا بناءً على تدقيق فعلي لمخطوطات عربية وإنجليزية: تفعيل الانتقال والتحديد في فهرس المخطوطة، وتشغيل استخراج Rust وOCR دون تجميد الواجهة، والسحب والإفلات في Tauri v2، وترحيل إعدادات ناسيلا 2.x تلقائيًا، وضبط درجة حرارة سند على 0.0 وتوحيد روابط /v1، وفتح الروابط الخارجية في المتصفح، وتحسين عناوين المراجع العربية والرقمية، وتعريب رسائل التحقق.',
  },
  {
    version: '3.0.0',
    codenameEn: 'Nassila Native',
    codenameAr: 'ناسيلا الأصيلة',
    status: 'shipped',
    summaryEn:
      'Windows Tauri v2 desktop migration with vendored native Rust maktab-core (DOCX/PDF, pure-Rust hayro rasterizer, Apache-2.0 Waraqa OCR with ~25.8 MB Base pack & optional on-demand +171 MB Layout+Tables pack), Editorial Studio UI redesign, built-in Check for Updates, and a 33 MB standalone executable.',
    summaryAr:
      'الانتقال في ويندوز إلى إطار Tauri v2 ونواة Rust أصلية مدمجة (maktab-core لمعالجة DOCX وPDF وتصيير hayro ومحرك Waraqa للتعرف الضوئي بحزمة أساسية ~25.8 م.ب وحزمة تخطيط وجداول اختيارية +171 م.ب عند الحاجة)، وتصميم Editorial Studio الجديد، وميزة التحقق من التحديثات، في ملف تنفيذي مستقل بحجم 33 ميجابايت.',
  },
  {
    version: '2.2.0',
    codenameEn: 'Sanad Arabic',
    codenameAr: 'سند عربي',
    status: 'shipped',
    summaryEn:
      'Bilingual English & Arabic L3 passage grounding powered by Sanad 7B (Q6_K recommended default, Q5_K_M for 8 GB VRAM), llama.cpp desktop/server runner (:8080) with automatic legacy preset migration, Arabic-Indic digit parity, and Arabic Sanad setup copy polish.',
    summaryAr:
      'توثيق الادعاءات بالمصدر (L3) ثنائي اللغة بالعربية والإنجليزية عبر نموذج سند 7B (يُوصى بـ Q6_K افتراضيًا وQ5_K_M لذاكرة VRAM بسعة 8 جيجابايت)، ومشغّل تطبيق llama.cpp لسطح المكتب (:8080) مع ترحيل تلقائي للإعدادات السابقة، وتكافؤ الأرقام المشرقية، وتنقيح نصوص إعداد سند بالعربية.',
  },
  {
    version: '2.1.2',
    codenameEn: 'Arabic localization & security hardening',
    codenameAr: 'تدقيق التعريب والتحصين الأمني',
    status: 'shipped',
    summaryEn:
      'Comprehensive Arabic translation audit and native 6-form CLDR pluralization. Upgraded to Electron 42 and PDF.js 6, zero npm audit vulnerabilities, hardened PDF.js worker resource lifecycle, and zero-dependency Windows icon generation.',
    summaryAr:
      'تدقيق شامل للتعريب والمصطلحات الأكاديمية مع دعم صيغ الجمع الست لقواعد CLDR. ترقية Electron 42 وPDF.js 6، وتصفير ثغرات الحزم، وإحكام دورة تنظيف مهام PDF.js، وتوليد أيقونة ويندوز دون حزم وسيطة.',
  },
  {
    version: '2.1.1',
    codenameEn: 'Arabic OCR fidelity',
    codenameAr: 'دقة OCR العربي',
    status: 'shipped',
    summaryEn:
      'Arabic scan lines stay in reading order. Legacy-encoded Arabic text layers are sent to OCR. An optional Indra download reads Arabic scans; Paddle covers any page Indra cannot. Arabic L3 grounding stays unvalidated.',
    summaryAr:
      'أسطر المسح العربي تبقى بترتيب القراءة. طبقات النص العربي ذات الترميز القديم تُرسَل إلى OCR. بعد التنزيل يقرأ Indra المسح العربي، ويغطي Paddle الصفحة التي يعجز عنها. تثبيت L3 بالعربية يبقى غير مُتحقّق.',
  },
  {
    version: '2.1.0',
    codenameEn: 'Maktab Arabic',
    codenameAr: 'مكتب عربي',
    status: 'shipped',
    summaryEn:
      'Production Arabic scan OCR via the packaged Paddle PP-OCRv5 adapter, plus Arabic-aware citation mapping. Arabic L3 grounding stays unvalidated.',
    summaryAr:
      'OCR عربي إنتاجي لمسح PDF عبر محوّل Paddle PP-OCRv5 المعبأ، مع تعيين واعٍ بالعربية للاستشهادات. تثبيت L3 بالعربية يبقى غير مُتحقّق.',
  },
  {
    version: '2.0.0',
    codenameEn: 'MaktabOCR + Shahid',
    codenameAr: 'مكتب OCR + شاهد',
    status: 'shipped',
    summaryEn:
      'Maktab OCR with native PDF inspection and selective scan fallback; Shahid multimodal table and figure evidence extraction; verified end-to-end grounding with offline stability.',
    summaryAr:
      'OCR مكتب مع الفحص الأصلي لملفات PDF والرجوع التلقائي للمسح الضوئي؛ استخراج أدلة الجداول والأشكال عبر شاهد متعدد الوسائط؛ تحقق التوثيق المتكامل مع استقرار تام دون اتصال.',
  },
  {
    version: '1.10.1',
    codenameEn: 'Packaged network parity',
    codenameAr: 'تماسك النسخة المعبأة',
    status: 'shipped',
    summaryEn:
      'Keep-my-title / DOI lookup / autocorrect online step / input-bar Resolve now work in installed builds (registry calls moved to main process); predatory list update reports failure.',
    summaryAr:
      'أبقِ عنواني / البحث عن DOI / خطوة التحسين أونلاين / زر Resolve في شريط الإدخال تعمل الآن في النسخة المثبّتة (نُقلت استدعاءات السجلات إلى العملية الرئيسية)؛ وتحديث قائمة المجلات المفترسة يبلّغ عن الفشل.',
  },
  {
    version: '1.10.0',
    codenameEn: 'Masdar Papers',
    codenameAr: 'أوراق مصدر',
    status: 'shipped',
    summaryEn:
      'Wayback availability-gated archive links; bibliography dedupe; folder-scan PDF attach with review list + targeted re-audit; Raqim Resolve works again for titles and URLs.',
    summaryAr:
      'روابط أرشيف Wayback عند توفر لقطة؛ دمج المراجع المكررة؛ إرفاق PDF من مجلد بقائمة مراجعة + إعادة تدقيق موجّه؛ حل رقيم يعمل من جديد للعناوين والروابط.',
  },
  {
    version: '1.8.0',
    codenameEn: 'Sanad 9B',
    codenameAr: 'سند 9B',
    status: 'shipped',
    summaryEn:
      'Sole-tier Sanad registry (9B FT-5 default); Qwen3.5 thinking handling (no-thinking template on the web, token budget, in-app repair).',
    summaryAr:
      'سجل سند بمستوى واحد (الافتراضي 9B FT-5)؛ معالجة تفكير Qwen3.5 (قالب بلا تفكير على الويب، ميزانية رموز، إصلاح داخل التطبيق).',
  },
  {
    version: '1.7.0',
    codenameEn: 'Integrity Bundle',
    codenameAr: 'حزمة النزاهة',
    status: 'shipped',
    summaryEn:
      'Structured DOCX manuscript import; dirty-close warning; preflight mapping breakdown; audit rate limiting and mid-LLM cancel.',
    summaryAr:
      'استيراد مخطوطة DOCX منظم؛ تحذير عند الإغلاق مع عمل غير محفوظ؛ تفصيل ربط الاقتباسات في مرحلة ما قبل الإرسال؛ تحديد معدل التدقيق وإلغاء LLM في منتصف التنفيذ.',
  },
  {
    version: '1.6.0',
    codenameEn: 'Maktab Loop',
    codenameAr: 'حلقة مكتب',
    status: 'shipped',
    summaryEn:
      'OCR golden fixtures; one-upload loop; source chunking; cache controls; deterministic Sharh summaries; source-PDF attach.',
    summaryAr:
      'نماذج OCR ذهبية؛ حلقة برفع واحد؛ تقطيع المصادر؛ ضوابط التخزين المؤقت؛ ملخصات شرح حتمية؛ إرفاق PDF المصدر.',
  },
  {
    version: '1.5.0',
    codenameEn: 'Raqim Web',
    codenameAr: 'رقيم ويب',
    status: 'shipped',
    summaryEn:
      'Webpage metadata resolver (OG, DC, Schema.org); host extractors (GitHub, Kaggle, HF, YouTube, Substack); Wayback Machine archive; Tier A Rust WASM engine.',
    summaryAr:
      'محلّل البيانات الوصفية لصفحات الويب (OG, DC, Schema.org)؛ مستخرجات المضيفين (GitHub, Kaggle, HF, YouTube, Substack)؛ أرشيف وFormat Wayback Machine؛ محرك Rust WASM Tier A.',
  },
  {
    version: '1.4.0',
    codenameEn: 'Raqim Statute',
    codenameAr: 'رقيم تشريع',
    status: 'shipped',
    summaryEn:
      'Legislation Resolve (US/UK/.gov); statute line-merge; Masdar page hints; preflight mapping coverage; submission integrity bundle export.',
    summaryAr:
      'حل تشريعات (أمريكا/بريطانيا/.gov)؛ دمج أرقام التشريع؛ تلميحات صفحة مصدر؛ تغطية ربط الاقتباسات؛ تصدير حزمة نزاهة التقديم.',
  },
  {
    version: '1.3.1',
    codenameEn: 'Maktab OCR hardening',
    codenameAr: 'تقوية OCR مكتب',
    status: 'shipped',
    summaryEn:
      'OCR packaging; Arabic Tesseract deferred (prefer DOCX); eng/fra packs only; smaller installer.',
    summaryAr:
      'تغليف OCR؛ تأجيل Tesseract العربي (يُفضَّل DOCX)؛ حزم eng/fra فقط؛ مثبّت أصغر.',
  },
  {
    version: '1.3.0',
    codenameEn: 'Sharh-lite',
    codenameAr: 'موجز شرح',
    status: 'shipped',
    summaryEn:
      'Ouroboros train through Sharh-lite: audit scheduler, quote chips, Raqim Repair/Resolve, Masdar attach, projects, evidence summary.',
    summaryAr:
      'قطار أوروبوروس حتى موجز شرح: جدولة التدقيق، رقائق الاقتباس، إصلاح/حل رقيم، إرفاق مصدر، المشاريع، ملخص الأدلة.',
  },
  {
    version: '1.2.1',
    codenameEn: 'Masdar UX',
    codenameAr: 'تفاعل مصدر',
    status: 'shipped',
    summaryEn:
      'Audit in-progress panel; DOI↔title conflict manual-only; Copy evidence and Jump to Bibliography; icon polish (I2).',
    summaryAr:
      'لوحة تدقيق أثناء التشغيل؛ تعارض DOI↔العنوان يدوياً فقط؛ نسخ الأدلة والانتقال إلى المراجع؛ تحسين الأيقونات.',
  },
  {
    version: '1.2.0',
    codenameEn: 'Masdar-lite',
    codenameAr: 'موجز مصدر',
    status: 'shipped',
    summaryEn: 'Open-access PDF text in grounding; live N/M audit progress during long runs.',
    summaryAr: 'نص PDF مفتوح الوصول في التثبيت؛ تقدم تدقيق N/M مباشر أثناء التشغيلات الطويلة.',
  },
  {
    version: '1.1.3',
    codenameEn: 'Polish',
    codenameAr: 'تهذيب',
    status: 'shipped',
    summaryEn: 'Audit/export notifications; lighter in-app Sanad setup (full guide on this website).',
    summaryAr: 'إشعارات التدقيق/التصدير؛ إعداد سند أخف داخل التطبيق (الدليل الكامل على الموقع).',
  },
  {
    version: '1.1.2',
    codenameEn: 'Raqim Bridge',
    codenameAr: 'مِعبر رقيم',
    status: 'shipped',
    summaryEn: 'Send manuscript references to Bibliography; audit from curated library.',
    summaryAr: 'نقل مراجع المخطوطة إلى رقيم؛ التدقيق من مكتبة منسّقة.',
  },
  {
    version: '1.1.1',
    codenameEn: 'Bibliography-first',
    codenameAr: 'المَراجع أولاً',
    status: 'shipped',
    summaryEn: 'Loop hints to curate references before audit; DOCX import parity.',
    summaryAr: 'تلميحات لتنظيم المراجع قبل التدقيق؛ استيراد DOCX.',
  },
  {
    version: '1.1.0',
    codenameEn: 'Sanad',
    codenameAr: 'سَنَد',
    status: 'shipped',
    summaryEn: 'Manuscript loop with L3 passage grounding and Sanad setup.',
    summaryAr: 'حلقة مخطوطة مع توثيق سند L3 وإعداد سند.',
  },
]

export type SanadCheckpoint = {
  id: string
  tierEn: string
  tierAr: string
  modelId: string
  hfUrl: string
  vram: string
  roleEn: string
  roleAr: string
}

/** S/FT = Sanad checkpoint labels. Independent of app semver (e.g. app 1.8.0 ≠ FT-6). */
export const SANAD_CHECKPOINTS: SanadCheckpoint[] = [
  {
    id: 'FT-7L',
    tierEn: 'Sole tier · 7B (Jais-3-7B, EN + AR)',
    tierAr: 'المستوى الوحيد · 7B (Jais-3-7B، العربية والإنجليزية)',
    modelId: 'nassila-sanad-7b',
    hfUrl: 'https://huggingface.co/QinEmPeRoR93/nassila-sanad-7b',
    vram: '~6.0 GB (DKL-5.6G, 8 GB+ VRAM) / ~9.6 GB (Q8_0)',
    roleEn: 'Single Sanad model — FT-7L / v131; DKL-5.6G recommended default for 8 GB+ VRAM',
    roleAr: 'نموذج سند الوحيد — FT-7L / v131؛ يُوصى بـ DKL-5.6G افتراضيًا لذاكرة VRAM بسعة 8 جيجابايت فأكثر',
  },
  {
    id: 'FT-6',
    tierEn: '9B (Superseded — English only)',
    tierAr: '9B (مستبدَل — إنجليزي فقط)',
    modelId: 'nassila-sanad-9b',
    hfUrl: 'https://huggingface.co/QinEmPeRoR93/nassila-sanad-9b',
    vram: '~6.9 GB (Q6_K)',
    roleEn: 'Superseded by Sanad 7B (FT-7L); English-only FT-6 / v119 release kept on Hugging Face for legacy use',
    roleAr: 'استُبدل بنموذج سند 7B (FT-7L)؛ وتظل نسخة FT-6 / v119 الإنجليزية فقط متاحة على Hugging Face للاستخدام القديم',
  },
  {
    id: 'S15',
    tierEn: '4B (Retired)',
    tierAr: '4B (متقاعد)',
    modelId: 'nassila-sanad-4b',
    hfUrl: 'https://huggingface.co/QinEmPeRoR93/nassila-sanad-4b',
    vram: '~3.3 GB',
    roleEn: 'Retired — abstract-era default tier',
    roleAr: 'متقاعد — المستوى الافتراضي من عصر الملخصات',
  },
  {
    id: 'S14',
    tierEn: '12B (Retired)',
    tierAr: '12B (متقاعد)',
    modelId: 'nassila-sanad-12b',
    hfUrl: 'https://huggingface.co/QinEmPeRoR93/nassila-sanad-12b',
    vram: '~9.1 GB',
    roleEn: 'Retired — abstract-era quality tier',
    roleAr: 'متقاعد — مستوى الجودة من عصر الملخصات',
  },
  {
    id: 'S12',
    tierEn: 'E4B (Retired)',
    tierAr: 'E4B (متقاعد)',
    modelId: 'nassila-sanad-e4b',
    hfUrl: 'https://huggingface.co/QinEmPeRoR93/nassila-sanad-e4b',
    vram: '~5.8 GB',
    roleEn: 'Retired — legacy default-tier model',
    roleAr: 'متقاعد — نموذج المستوى الافتراضي القديم',
  },
]

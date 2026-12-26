## [3.0.3] — 2026-12-26 · Zero-Setup Local AI & In-App Updates

### Added

- **One-click managed local AI runtime.** Settings → Local Models now downloads and runs `llama.cpp` (Vulkan GPU / CPU), bilingual **Sanad 7B (`DKL-5.6G`)**, and **EmbeddingGemma (`Q8_0`)** automatically with resumable downloads, Dual-Process Split (CPU embeddings + GPU Sanad so 8 GB GPUs never collide), ephemeral loopback ports, and automatic shutdown when you close Nassila.
- **Ed25519-signed in-app updates (NSIS & MSI).** Check for updates and install directly inside **About Nassila** with a live progress bar and cryptographic signature verification (portable builds retain a direct release-page link).
- **Formatted Markdown release notes.** Release notes inside **About Nassila** now render headings, bold text, inline code, bullet lists, and links cleanly without text clipping.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [3.0.2] — 2026-12-26 · Native Intelligence Wiring & Codebase Hardening

### Added

- **End-to-end native Rust `maktab-cite` & optional local `maktab-embed`.** DOCX, PDF, and plain-text ingestion now produces exact Rust UTF-16 citation spans and live Document Outline headings, paired with optional loopback-only local EmbeddingGemma retrieval for heading classification, cross-script citation matching, and hybrid excerpt retrieval.

### Fixed

- **8-manuscript EN/AR audit accuracy fixes.** Fixed numeric `ref-N` matching in Sanad L3 claim filtering, Vancouver short page-range normalization (`1404–12` → `1404–1412`), heading re-analysis after semantic classification, Arabic `لائحة المصادر والمراجع` + numbered subheadings, PRISMA TextBox skipping + detached `[N]` PDF markers, and front-matter author `<sup>1</sup>` suppression.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [3.0.1] — 2026-12-26 · Native Stability & Audit Accuracy

### Fixed

- **Document Outline & Tauri v2 polish.** Clicking any heading in the Manuscript Document Outline now highlights and scrolls accurately to wrapped prose (EN & AR). Fixed Manuscript drag-and-drop in Tauri v2, routed external HTTPS links to your default browser, fixed `Sanad 7B` header popover clipping, wired `More → Duplicates` and `References → Select Style`, and fixed `Export plain text (.txt)` with a clean fallback when no style is selected.
- **Rust backend & 2.x upgrade hardening.** Made all heavy DOCX/PDF/OCR/embedding Rust IPC commands asynchronous so the window never freezes during scanned-PDF OCR; closed a source-artifact allowlist gap; normalized `/v1` Sanad base URLs and set deterministic `temperature: 0.0`; added automatic one-time migration from Nassila 2.x `%APPDATA%\Nassila` user data into `~/.nassila`.
- **Higher EN & AR citation & grounding accuracy.** Filtered author-affiliation `<sup>1</sup>`, year ranges `(2022–2026)`, and location-year phrases (`in Taiz (2017)`); added support for decimal subsection reference headers (`6.2 References`), Elsevier inline `**References** [1]`, Arabic `لائحة المصادر والمراجع` with preserved category subheadings, and scientific abbreviations (`E. coli`, `spp.`).
- **Arabic RTL & UI cleanup.** Localized citation validation messages in Arabic, cleared stale footer status on Undo/Clear, removed duplicate Manuscript word counts, and removed stale `Raqim`/`Masdar` UI labels.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [3.0.0] — 2026-12-25 · Nassila Native

### Added

- **Native Tauri v2 desktop shell & vendored `maktab-core` (Rust).** Replaces Electron and bundled Chromium with a `33 MB` standalone Windows executable, linking native Rust DOCX/PDF parsing, deterministic quality gating, citation mapping, pure-Rust `hayro` rasterization, and optional local `Q8_0` EmbeddingGemma-2 retrieval in-process.
- **Editorial Studio UI redesign.** Crisp Alabaster (light) & Deep Obsidian (dark) palette with 15 bundled offline fonts (IBM Plex Sans + Arabic, Paper Mono, Cascadia Code Arabic), collapsible sidebar with live Document Outline, Studio tabs (*Manuscript*, *Sources table*, *Visuals & tables*), `Ctrl+K` Command Palette, and Focus Mode.
- **Maktab OCR (Waraqa) with on-demand packs.** Settings → General now manages the ~25.8 MB Apache-2.0 **Base OCR pack** (`lines.onnx`, `v1-int8.onnx`, `english.onnx`) and the optional **on-demand +171 MB Layout & Tables pack** (`layout.onnx`, `tables.onnx`) with live download progress and one-click removal.
- **Built-in Check for Updates.** Check GitHub Releases directly from **Help → Check for Updates…** or the **About** modal.

### Removed

- **Electron & legacy JS/WASM OCR stack.** Removed Electron, Mammoth, PDF.js, Tesseract.js, PaddleOCR, Indra OCR, and 279 legacy npm packages (zero `.wasm` or `pdf.worker` frontend assets).

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [2.2.0] — 2026-12-19 · Sanad Arabic

### Added

- **Bilingual English & Arabic passage grounding (Sanad 7B).** `nassila-sanad-7b` is now the sole active Sanad tier, supporting full-text claim grounding in both English and Arabic. **`Q6_K`** (~7.4 GB) is the recommended default, **`Q5_K_M`** (~6.5 GB) is the safe 8 GB VRAM tier, **`Q4_K_M`** (~5.6 GB) is a compact fallback with reduced Arabic precision, and **`Q3_K_M`** and lower are excluded.
- **`llama.cpp` desktop & server runner (`http://localhost:8080`).** Replaces legacy LM Studio and Ollama presets with `llama.cpp` (requires build `>= b13432`) alongside `vLLM`, `Cloud API`, and `Custom`. Saved legacy presets and `:1234` / `:11434` base URLs migrate automatically to `llama.cpp` on startup.

### Fixed

- **Arabic-Indic numeral parity.** Arabic-Indic (`٠–٩`) and Eastern Arabic-Indic (`۰–۹`) numerals are normalized before citation stripping and numeric checks, so Arabic bracketed citations like `[١]` and matching numbers (`8` vs `٨`) no longer trigger false contradictions.
- **Thinking-trace cleanup & response budget.** Strips model thinking tags automatically before parsing structured grounding JSON and raises the completion budget for longer multi-claim passages.

### Changed

- **Arabic Sanad setup copy.** Audited and refined Arabic labels and guidance across the Sanad setup modal and Local models settings.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [2.1.2] — 2026-10-27 · Arabic localization & security hardening

### Added

- **Full 6-form CLDR Arabic pluralization.** Comprehensive support for native Arabic plural forms (`zero`, `one`, `two`, `few`, `many`, `other`) across citations, detected issues, and verification tallies.
- **Zero-dependency icon generator.** Replaced `to-ico` and removed 85 legacy transitive packages in favor of an inline DIB stream encoder producing a bit-for-bit identical Windows icon.

### Fixed

- **Arabic translation & terminology audit.** Audited all UI copy and native menus to replace literal translations and calques with standard scholarly terminology (e.g. predatory journals as `دوريات ومجلات وهمية / افتراسية`).
- **PDF.js worker cleanup.** Systematic `loadingTask.destroy()` cleanup prevents worker memory leaks during high-volume manuscript and folder-scan auditing.

### Security

- **Electron & PDF.js upgrades.** Upgraded Electron to `42.11.18` (clearing 14 CVE advisories) and PDF.js to `6.4.299`.
- **0 dependency vulnerabilities.** Resolved all transitive vulnerabilities in `adm-zip`, `@xmldom/xmldom`, `postcss`, and `vite`. Both `npm audit --omit=dev` and full audit report zero vulnerabilities.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [2.1.1] — 2026-10-23 · Arabic OCR fidelity

### Fixed

- **Arabic scan lines stay in reading order.** Recognized Arabic used to come out bottom-to-top. Each line is now kept in place.
- **Legacy Arabic fonts are sent to OCR.** A PDF whose Arabic text layer decodes to the wrong characters is flagged instead of being read as bibliography text.
- **Arabic quotes tolerate spelling variants.** Diacritics and a trailing period versus an Arabic comma no longer mark a supported quote as weak.

### Added

- **Optional Indra download.** Settings → Local models can fetch Arabic OCR weights (about 14 MB). They are not bundled. Once installed, Indra reads Arabic scans, and PaddleOCR reads any page Indra cannot. Without the download, scanned Arabic PDFs stay on the packaged Paddle adapter.

### Changed

- **Smaller Windows install.** Native libraries for other operating systems are no longer included.
- **Arabic L3 grounding stays unvalidated.** That work remains **2.2.0**.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [2.1.0] — 2026-09-18 · Maktab Arabic

### Added

- **Production Arabic scan OCR** — scanned Arabic PDFs use the packaged Paddle PP-OCRv5 adapter on your machine. Broken font-encoding Arabic PDFs still need a **DOCX**. Tesseract Arabic is not the primary path.
- **Arabic-aware citation mapping** — Arabic bibliography headings, Arabic-Indic numbers, and Arabic author-year cites map to bibliography keys.

### Changed

- **Arabic L3 grounding stays unvalidated** — Sanad verdicts on Arabic manuscripts are not a 2.1.0 claim. That work is **2.2.0**.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [2.0.0] — 2026-09-06 · MaktabOCR + Shahid

### Added

- **Maktab OCR (embedded + scan fallback)** — instant vector text extraction for born-digital PDFs with automatic, selective fallback to bundled offline OCR for scanned pages and legacy documents.
- **Pretrained Arabic OCR Adapter** — dedicated offline recognition for scanned and low-contrast Arabic documents, preserving Arabic typography and eliminating character corruption.
- **Shahid Table & Figure Multimodal Evidence** — direct extraction and binding of tables, numerical data cells, and figure captions from complex scholarly manuscripts to verify data-driven claims.
- **End-to-End Grounding Verification** — full verification across full-text manuscripts with verbatim citation evidence matching, zero false-supported claims, and independent claim scoring decoupled from UI triage pills.
- **Two-Tier Review Decoupling** — finding-level UI status (pass/warn/fail) is cleanly separated from individual claim verdicts, ensuring multi-claim analyses and formatting warnings do not obscure verified facts.
- **Abstract-Only Caution Chips** — clear indicators display on paywalled or closed-access citations evaluated only from abstracts, alerting authors when full-text inspection is recommended.
- **Offline Stability & Clean Installation** — verified zero-network installation and execution on Windows workstations with bundled language resources, full local privacy, and strict security boundaries.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [1.10.1] — 2026-08-23 · Packaged network parity

### Fixed

- **"Keep my title — find correct DOI" works in installed builds** — the DOI↔title repair searched Crossref / PubMed / OpenAlex from the sandboxed renderer, which the production security policy blocks, so the button silently did nothing in the installed app (dev runs were unaffected). The registry search now runs in the main process with the same semantics: your title is the trusted anchor, the replacement DOI must genuinely belong to it, and only empty fields fill from the new record.
- **DOI lookup works in installed builds** — the row-level "Find DOI" action and the "Find Missing DOIs" menu used the same blocked path.
- **Autocorrect's online step and the input-bar "Resolve" button work in installed builds** — both were silently blocked by the same security policy; both now resolve through the main process.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

## [1.10.0] — 2026-08-22 · Masdar Papers

### Added

- **Bibliography dedupe** — duplicate references (same DOI, or same title + year) collapse into one audit finding, with citation sites from both numbers preserved. Title-only look-alikes are flagged ambiguous instead of silently merged; Sharh-lite shows the dedupe outcome when it did work.
- **Attach papers by folder** — point the Manuscript loop at a folder of source PDFs: Nassila scans it (up to 200 files, 50 MB each), matches each PDF to your references by first-page DOI or title, and after your confirmation attaches and re-audits only the matched references.
- **Targeted re-audit for multiple refs** — after attaching papers, one run re-grounds exactly the selected entries while other findings stay in place.

### Changed

- **Raqim Resolve works again for titles and URLs** — Resolve previously returned only a placeholder card for paper landing pages and silently dropped moderate title matches. URL rows now search Crossref / PubMed / OpenAlex / DataCite, and title matches with reasonable similarity surface again.
- **Resolve panel field prefill** — switching between DOI / PMID / PMCID / URL / title auto-copies that value from the row into the search box (without overwriting what you typed), and Verify shows exactly which identifier it searched.
- **Honest Wayback links** — the unconditional `[Wayback ↗]` on every URL row is gone. The Resolve panel now links to the Wayback Machine only when a snapshot actually exists, straight to that snapshot.

## [1.8.0] — 2026-08-13 · Sanad 9B

### Added

- **Qwen3.5 thinking handling** — `stripQwenThinkingTraces` runs first in the grounding JSON repair pipeline, so thinking-wrapped model output (with braces/quotes inside the reasoning) parses identically to clean JSON, and clean output passes through byte-identical.
- **Token budget** — `max_tokens: 2048` is sent for Sanad 9B grounding calls to prevent mid-JSON truncation from thinking traces.
- **No-thinking template on the web** — the `--chat-template-file` template for llama.cpp users lives in the [Sanad setup guide](/docs/sanad-setup); the Custom provider preset links there.
- **Sole-tier Sanad registry** — `nassila-sanad-9b` (9B FT-5) is the only Sanad tier: single 9B tier chip; setup modal, presets, hints, and defaults all point at the 9B model. 4B S15 / 12B S14 / E4B S12 retired (abstract-era).

### Changed

- **Sanad default model** — fresh installs default to `nassila-sanad-9b` in LM Studio / Ollama / vLLM presets.

## [1.7.0] — 2026-08-10 · Integrity Bundle

### Added

- **Structured DOCX manuscript import** — Word documents now import with real structure preserved: paragraph blocks plus a heading side-channel (Heading1–6) for smarter segmentation. Bibliography DOCX parsing is unchanged.
- **Dirty-close warning** — closing the window with unsaved work asks for confirmation before the session is lost.
- **Preflight+ mapping breakdown** — Sharh-lite shows matched / ambiguous / unmatched citation counts alongside the coverage percentage.
- **Trust & packaging hardening** — audit rate limiting under concurrency, mid-LLM cancel via `AbortSignal`, and packaged smoke gates on release trains.

## [1.6.0] — 2026-08-05 · Maktab Loop

### Added

- **Maktab OCR golden fixtures** — generated PDF suite (text + scan pages) with byte-level goldens and a real-Tesseract OCR probe in the Windows CI packaging job.
- **Cache controls** — Settings → Storage: inspect and clear the source-artifact and Maktab extraction caches.
- **Review-after-import banner** — a dismissible notice in the loop when PDF import extraction needs human attention.
- **Deterministic Sharh summaries** — richer aggregate coverage/passage/claim summaries with a localized headline and per-finding copy (EN/AR).
- **Masdar source-PDF attach** — attach a local PDF for any cited source and re-ground just that reference (single-reference re-audit).
- **RTL acceptance pass** — swept layout-direction strays to logical utilities across panels and settings.

## [1.5.0] — 2026-07-29 · Raqim Web

### Added

- **Maktab Tier A Rust WASM Engine** — integrated `@firecrawl/pdf-inspector-wasm` into PDF manuscript extraction. Accelerates text-based PDF ingest by 10–20× (~10–50ms execution), extracts Markdown headings (`# Intro`) and vector/heuristic Markdown tables (`| ... |`), with fallback to `pdfjs-dist` and Tesseract OCR.
- **Raqim Web metadata resolver** — deterministic webpage metadata resolution (`webpage-metadata.ts`) extracting Open Graph (`og:*`), Dublin Core (`dc.*`), Schema.org JSON-LD, and HTML meta tags.
- **Host-specific platform extractors** — structured title/publisher extraction for GitHub repositories (`owner/repo`), Kaggle datasets, Hugging Face models/datasets, Substack, Medium, and YouTube videos.
- **Wayback Machine archive integration** — automatic fallback link generation (`web.archive.org/web/*/${url}`) and `[Wayback ↗]` action on webpage URL citations.
- **IPC bridge** — `registry:resolveWebpageMetadata` exposed via `window.api` for packaged Electron app parity (bypasses renderer CORS).
- **Raqim Resolve UX** — "Fetch webpage metadata" button and inline Wayback Machine archive link.
- **Parser & access date support** — plain-text parser extracts `accessed` dates and auto-classifies URL-only references as `type: 'webpage'`.

## [1.4.0] — 2026-07-21 · Raqim Statute

### Added

- **Legislation Resolve** — US federal (`congress.gov`, `govinfo.gov`, `uscode.house.gov`), UK `legislation.gov.uk`, and generic `.gov` official catalogue URLs; EU ELI from 1.3.x retained.
- **Raqim Resolve UX** — legislation-specific panel hint; provider labels for US federal, UK legislation, official catalogue, and grey-web stubs.
- **Statute import** — merge statute numbers split across PDF/DOCX lines when importing bibliography plain text.
- **Masdar chunking** — paragraph/page-aware excerpt selection with page hints on cite sites.
- **Preflight+** — citation-mapping coverage warnings; abstract-only and no-source flags.
- **Submission integrity bundle** — export JSON from Sharh-lite (preflight + evidence summary + provenance index; no manuscript body).

## [1.3.1] — 2026-07-20 · Maktab OCR hardening

### Fixed

- **OCR packaging** — on-device Enhanced OCR works reliably in Windows installers (canvas / Tesseract natives).
- **Character-reversed Arabic PDFs** — detect broken ToUnicode encoding; prefer **DOCX** instead of OCR.

### Changed

- **Arabic Tesseract deferred** — Arabic-heavy PDFs keep embedded text and warn to use **DOCX**. Enhanced OCR runs **eng/fra** only for Latin scans until vision/LLM OCR.
- **Installer size** — unused Arabic tessdata pack removed (~12 MB); Latin packs remain.

## [1.3.0] — 2026-07-20 · Sharh-lite

### Added

- **Faster manuscript audits** — main-process scheduling with live progress and reliable cancel.
- **Quote-verification chips** — see whether a supporting quote was found, separately from the Sanad claim verdict.
- **Raqim Repair** — stronger verify for PMCID, arXiv, publisher URLs, and common parser edge cases; safer handling when DOI and title disagree.
- **Raqim Resolve** — repair panel: search by title, DOI, PMID, PMCID, or URL; ranked suggestions from scholarly registries plus Hugging Face, Kaggle, and GitHub (you choose what to apply).
- **Masdar attach** — attach your own PDF for a cited reference and re-ground that source offline.
- **Projects + Help** — save/open `.nassila` projects; first-run bibliography tip; Help menu links to this website.
- **OCR language packs** — bundled English and French for scanned Latin PDFs (Arabic pack later deferred in **1.3.1**).
- **Sharh-lite** — deterministic evidence summary (claim counts and suggested next actions).

### Fixed

- Windows installer / taskbar / shortcut icons show Nassila branding correctly.
- DOCX and PDF bibliography import counts align more closely with paste (fewer merged or false-split references).

## [1.2.1] — 2026-07-17 · Masdar UX

### Added

- **Audit in-progress panel** — cited-sources table grows during the run; detail panel stays locked until the audit finishes.
- **DOI↔title conflict — manual-only** — Verify no longer auto-patches conflict rows; choose keep-title (find DOI) or keep-DOI (update title). Predatory-list sync no longer clears the yellow conflict panel.
- **Shortcuts** — Ctrl/Cmd+Enter runs audit; **Copy evidence** and **Jump to Bibliography** on findings.
- **Icon polish** — toast, network, dropdown, toolbar, and source-link affordances.

### Deferred

- Per-reference **attach PDF** and **quote-verification chips** → shipped in **1.3.0**.

## [1.2.0] — 2026-07-15 · Masdar-lite

### Added

- **Open-access PDF text in grounding** — when Unpaywall finds a PDF, Nassila extracts text for passage grounding (not abstract-only).
- **Incremental audit progress** — cited-sources table fills as each reference completes; live **N / M** progress.
- **Scanned-PDF OCR (O1)** — on-device OCR fallback for hard-to-extract PDFs (English / French; Arabic later deferred in **1.3.1**).
- **Icon system** — consistent Lucide icons for issue severity and common controls.

### Fixed

- Bibliography PDF import in development no longer fails on the pdf.js worker.
- Duplicate Online indicator removed from the status bar (header only).

## [1.1.3] — 2026-06-29 · Polish

### Added

- **Notifications** — in-app toasts for verify, autocorrect, export, and related actions; optional OS notification when a manuscript audit finishes in the background.
- **Sanad setup** — lighter in-app modal with links to the full website guide.

### Changed

- Arabic UI glossary-aligned copy across workers, modes, and panels.
- Bibliography busy state shows a clearer task-specific status strip.

### Fixed

- Windows app icon in taskbar/titlebar for dev and builds.
- Network status false Offline flapping; **Retry connection** when Offline.
- DOI↔title identity conflicts surface clearer resolution choices.
- Placeholder webpage titles like `()` replaced from fetched metadata during autocorrect.

## [1.1.2] — 2026-06-27 · Raqim Bridge

### Added

- **Bibliography bridge** — send manuscript References to Bibliography; audit from curated library with `manuscript-ref:N` cite-key preservation.

### Fixed

- **Bibliography PDF import** — manuscript-grade PDF text layout so numbered reference lists split correctly (DOCX parity).
- **Verify references (packaged app)** — unified L1+L2 runs in the main process so verification works in release builds.
- **PDF `9. References` heading** — IMRAD-style numbered reference headings on PDF export.
- **L3 rollup** — deduplicated insufficient-evidence reasons across cite sites.
- **Cited-sources table** — opaque sticky header on scroll.

### Changed

- **Loop audit detail** — compact layer summary and cite-site list.

## [1.1.1] — 2026-06-27 · Bibliography-first

### Added

- **Bibliography-first workflow** — loop hints when references should be curated before audit.
- **Bibliography DOCX import** — shared manuscript-grade reference extraction.
- **Journal search (CrossRef)** — online journal target search from Bibliography.

### Fixed

- **DOI from `https://doi.org/...` URLs** — plain-text parser populates DOI when only a doi.org link is present.
- Manuscript segmentation — numbered section headings no longer swallowed as bibliography.

### Changed

- Settings clarifies Unpaywall email is **not** university paywall login.

## [1.1.0] — 2026-06-27 · Sanad

### Added

- **Manuscript loop** — upload DOCX/PDF, run full audit (L1 registry + L2 metadata + L3 passage grounding), cited-sources table, and evidence detail.
- **Passage grounding (Sanad)** — local runners (LM Studio, Ollama, vLLM, Custom) and Cloud API; E4B / 12B tier chips; **Set up Sanad** guide modal.
- **Settings → General → Manuscript source fetch** — one-time Unpaywall email for OA full-text lookups.
- **L1 multi-registry fallback** — DOI: Crossref/DataCite → OpenAlex → PubMed; PMID: PubMed → OpenAlex.
- **DOCX references fallback** — numbered bibliography block when no `References` heading.

### Changed

- **Hydra worker tabs removed** — primary surfaces are **Manuscript loop** + **Bibliography**; Tasnif / Sharh inline in loop detail.
- **External Marker PDF CLI removed** — PDF ingest uses bundled pdf.js only.
- **OA fetch** — improved Unpaywall location handling for open-access full text.
- **L3 grounding engine** — JSON repair, retry on parse failure, passage/excerpt caps.

## [1.0.1] — 2026-06-03

### Fixed

- **More** menu closes when clicking outside or choosing an action.
- **Import** hints dismiss when the pointer leaves the button.
- **Vancouver** — citation cards show six authors then “et al.” when there are seven or more.

## [1.0.0] — 2026-05-24

### Added

- Desktop app: import and validate bibliographies (BibTeX, RIS, CSL-JSON, plain text, DOCX/PDF extraction where supported).
- Unified registry verify (Crossref, PubMed, OpenAlex): L1 resolution + L2 metadata alignment (up to 200 rows per run).
- Autocorrect, duplicate detection, predatory-journal flags, CSL export (thousands of styles).
- English and Arabic UI with bilingual product positioning.

[Full history on GitHub](https://github.com/gsakkaf93/Nassila/blob/main/CHANGELOG.md)

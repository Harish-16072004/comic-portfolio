export type RoleId = 'ALL' | 'AI' | 'SWE' | 'DA' | 'DS';

export type ProjectVisualType =
    | 'erp-control-plane'
    | 'nexus-flow'
    | 'energy-forecast'
    | 'antar'
    | 'shackles-py'
    | 'utility-anomaly'
    | 'fancy-store'
    | 'two-wheeler';

export interface RoleMeta {
    id: RoleId;
    label: string;
    shortLabel: string;
    badgeClass: string;
    panelHeaderClass: string;
    tagline: string;
    sfx: string;
}

export interface SkillGroup {
    title: string;
    code: string;
    roleAlignment: string;
    accentBg: string;
    items: string[];
}

export interface ProjectItem {
    id: string;
    issueNumber: string;
    dateTag: string;
    title: string;
    roles: Exclude<RoleId, 'ALL'>[];
    featured?: boolean;
    visualType: ProjectVisualType;
    impactBadge: string;
    hook: string;
    problem: string;
    build: string[];
    impact: string;
    techStack: string[];
    githubUrl: string;
    demoUrl?: string;
}

export interface ArchiveRepoItem {
    id: string;
    name: string;
    dateTag: string;
    category: string;
    summary: string;
    stack: string[];
    githubUrl: string;
    demoUrl?: string;
    readmeNote?: string;
}

export const PROFILE = {
    name: 'HARISH J',
    superTitle: 'THE AI SYSTEMS, BACKEND & DATA CHRONICLES',
    issueTag: 'VOL. 1 • ISSUE #01 • CHENNAI, INDIA',
    priceTag: 'OPEN TO HIRE',
    speechBubble:
        'Welcome to Issue #01! Switch a Role Lens, click any Skill gadget to spotlight matching GitHub repositories, or crack open any comic panel to inspect the architecture.',
    resumeUrl: '/resume.html',
    email: 'harishjaysankar001@gmail.com',
    githubUrl: 'https://github.com/Harish-16072004',
    linkedinUrl: 'https://www.linkedin.com/in/harish-j-57a94b31a',
    heroStats: [
        { label: 'PUBLIC REPOS', value: '13 REPOS' },
        { label: 'AUTOMATED TESTS', value: '85+ TESTS' },
        { label: 'LIVE WEB APPS', value: '5 VERCEL' },
    ],
};

export const ROLES: Record<RoleId, RoleMeta> = {
    ALL: {
        id: 'ALL',
        label: 'All Roles',
        shortLabel: 'ALL ISSUES',
        badgeClass: 'bg-[#FFE14D] text-[#111111]',
        panelHeaderClass: 'bg-halftone-yellow text-[#111111]',
        tagline:
            'Software, AI, and Data Engineer building MCP control planes, Java & Python backends, full-stack TypeScript apps, and ML pipelines.',
        sfx: 'ZAP! ALL ACCESS',
    },
    AI: {
        id: 'AI',
        label: 'AI Engineer',
        shortLabel: 'AI ENG',
        badgeClass: 'bg-[#FF3B30] text-white',
        panelHeaderClass: 'bg-halftone-red text-white',
        tagline:
            'Building zero-trust MCP control planes, warehouse-scoped Amazon Bedrock RAG triage, pgvector retrieval, and Gemini/Whisper Android agents.',
        sfx: 'POW! AI SYSTEMS',
    },
    SWE: {
        id: 'SWE',
        label: 'Backend & Full-Stack',
        shortLabel: 'BACKEND / FS',
        badgeClass: 'bg-[#2563EB] text-white',
        panelHeaderClass: 'bg-halftone-blue text-white',
        tagline:
            'Shipping transactional Java 21 / Spring Boot services, async FastAPI backends, React / Next.js consoles, and PostgreSQL / MySQL schemas.',
        sfx: 'BAM! FULL-STACK',
    },
    DA: {
        id: 'DA',
        label: 'Data & SQL',
        shortLabel: 'DATA & SQL',
        badgeClass: 'bg-[#2EC4B6] text-[#111111]',
        panelHeaderClass: 'bg-halftone-cyan text-[#111111]',
        tagline:
            'Designing relational schemas, PL/pgSQL set-based migrations, interval anomaly audits, and analytical SQL/pandas data pipelines.',
        sfx: 'SCAN! INSIGHTS',
    },
    DS: {
        id: 'DS',
        label: 'ML & Data Science',
        shortLabel: 'DATA SCIENCE',
        badgeClass: 'bg-[#8B5CF6] text-white',
        panelHeaderClass: 'bg-halftone-purple text-white',
        tagline:
            'Training LightGBM quantile forecasters, rolling MAD anomaly detectors, and scikit-learn regression pipelines with leakage-free evaluation and drift monitoring.',
        sfx: 'BOOM! ML MODELS',
    },
};

export const ORIGIN_STORY = [
    {
        panelNum: '01',
        caption: 'THE ORIGIN',
        sfx: 'WHOOSH!',
        bgClass: 'bg-[#FFFDF7]',
        text: 'B.E. Mechanical Engineering (Reg. 2022) at ACGCET, Karaikudi — building campus systems for the Mechanical Engineering Association, Shackles symposium operations, and curriculum CGPA tracking.',
    },
    {
        panelNum: '02',
        caption: 'THE CRAFT',
        sfx: 'CLANG!',
        bgClass: 'bg-white',
        text: 'Shipping multi-stack software across Python, Java 21, TypeScript, and Kotlin — from MCP control planes, Spring Boot ledgers, and async FastAPI backends to LightGBM ML and on-device Android AI.',
    },
    {
        panelNum: '03',
        caption: 'THE MISSION',
        sfx: 'LEVEL UP!',
        bgClass: 'bg-white',
        text: 'Focused on correctness, measurable performance, and safety boundaries: zero-divergence PL/pgSQL benchmarks, Testcontainers concurrency suites, leakage-free ML evaluation, and live web deployments.',
    },
];

export const SKILL_GROUPS: SkillGroup[] = [
    {
        title: 'AI, Agents & ML',
        code: 'GEAR-01',
        roleAlignment: 'AI & Data Science',
        accentBg: 'bg-halftone-red text-white',
        items: [
            'MCP',
            'Amazon Bedrock',
            'Gemini API',
            'Whisper',
            'pgvector',
            'LightGBM',
            'scikit-learn',
            'pandas',
            'NumPy',
            'Evidently AI',
        ],
    },
    {
        title: 'Backend & Mobile',
        code: 'GEAR-02',
        roleAlignment: 'Software Engineer',
        accentBg: 'bg-halftone-cyan text-[#111111]',
        items: [
            'Python',
            'FastAPI',
            'Java 21',
            'Spring Boot',
            'Spring Batch',
            'Kotlin',
            'Jetpack Compose',
            'Shizuku',
        ],
    },
    {
        title: 'Data, SQL & Caching',
        code: 'GEAR-03',
        roleAlignment: 'Data & Persistence',
        accentBg: 'bg-halftone-purple text-white',
        items: [
            'PostgreSQL',
            'MySQL',
            'PL/pgSQL',
            'SQLAlchemy',
            'Flyway',
            'Alembic',
            'Redis / Valkey',
            'Supabase',
        ],
    },
    {
        title: 'Frontend, Cloud & CI',
        code: 'GEAR-04',
        roleAlignment: 'Delivery & UI',
        accentBg: 'bg-halftone-yellow text-[#111111]',
        items: [
            'TypeScript',
            'React',
            'Next.js',
            'Tailwind CSS',
            'Docker',
            'AWS S3',
            'GitHub Actions CI',
            'pytest',
            'JUnit',
            'Testcontainers',
            'Playwright',
        ],
    },
];

export const PROJECTS: ProjectItem[] = [
    {
        id: 'erp-exception-control-plane',
        issueNumber: 'ISSUE #01',
        dateTag: 'DEC 2026',
        title: 'ERP Exception Intelligence & Control Plane',
        roles: ['AI', 'SWE', 'DA'],
        featured: true,
        visualType: 'erp-control-plane',
        impactBadge: '118.91X SPEEDUP • 0-DIFF PARITY',
        hook: 'Zero-trust MCP AI control plane connecting Order-to-Cash PostgreSQL schemas, 3PL webhooks, and pgvector incident memory to triage exceptions and refactor legacy TypeScript batch loops into verified PL/pgSQL.',
        problem:
            'Cross-system 3PL GRN webhook failures, undocumented warehouse SQL overrides, and legacy TypeScript N+1 reconciliation loops cause opaque exceptions and O(N²) batch bottlenecks.',
        build: [
            'Built a Zero-Trust MCP boundary enforcing sqlglot AST SELECT-only allowlisting on o2c_*_view views, column-level security, Luhn & Verhoeff D5 PII scrubbing, and HMAC-SHA256 approval gates with PostgreSQL advisory locks.',
            'Connected o2c-postgres-mcp, process-graph-mcp (NetworkX O2C lineage DAG + override detection), and incident-vector-mcp (pgvector HNSW similarity search) to a FastAPI SSE orchestrator and Next.js 15 operator console.',
            'Implemented tree-sitter TypeScript AST analysis and set-based PL/pgSQL synthesis verified across twin database branches (Neon API v2 or local PostgreSQL clones) using EXCEPT ALL and hashtextextended checksums.',
        ],
        impact:
            'In the 50,000-row benchmark (local_twin_db), cut SQL queries from 242,162 to 1 (99.9996% reduction) and execution latency from 429,498 ms to 3,612 ms (118.91x faster) with 0 row divergence; backed by 20 pytest cases and Playwright E2E.',
        techStack: [
            'Python',
            'FastAPI',
            'MCP',
            'PostgreSQL',
            'pgvector',
            'PL/pgSQL',
            'TypeScript',
            'Next.js',
            'Tailwind CSS',
            'Docker',
            'pytest',
            'Playwright',
        ],
        githubUrl: 'https://github.com/Harish-16072004/erp-exception-control-plane',
    },
    {
        id: 'nexus-flow',
        issueNumber: 'ISSUE #02',
        dateTag: 'DEC 2026',
        title: 'NexusFlow: Transactional Inventory & AI Ops',
        roles: ['SWE', 'AI', 'DA'],
        featured: true,
        visualType: 'nexus-flow',
        impactBadge: '200-THREAD CONCURRENCY • BEDROCK RAG',
        hook: 'Multi-warehouse Java 21 / Spring Boot operations platform pairing an immutable MySQL stock ledger and Spring Batch S3 ingestion with read-only, warehouse-scoped Amazon Bedrock RAG triage.',
        problem:
            'High-concurrency warehouse checkouts, cancellations, and supplier CSV drops risk overselling, deadlocks, duplicate mutations, and cross-tenant data leakage in AI copilots.',
        build: [
            'Implemented deterministic lock ordering by (warehouse_id, sku_id), MySQL append-only stock_ledger_entries triggers, release-once order cancellation, and SHA-256 @Idempotent request gating.',
            'Built fault-tolerant Spring Batch 5 supplier CSV ingestion streaming from AWS S3 / LocalStack with SHA-256 duplicate-file guards, 500-row chunks, and presigned dead-letter CSV exports.',
            'Added read-only warehouse-scoped RAG triage via Amazon Bedrock Converse & Titan Embeddings over a restricted nexus_ai_ro MySQL pool, plus a React 18 + TypeScript + TanStack Query console.',
        ],
        impact:
            'Verified across 15 JUnit and Testcontainers integration tests (MySQL & LocalStack), including 200 concurrent virtual threads on 50 units of stock with zero oversell, plus a 4-job GitHub Actions CI pipeline.',
        techStack: [
            'Java 21',
            'Spring Boot',
            'Spring Batch',
            'MySQL',
            'Flyway',
            'AWS S3',
            'Amazon Bedrock',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Docker',
            'JUnit',
            'Testcontainers',
            'GitHub Actions CI',
        ],
        githubUrl: 'https://github.com/Harish-16072004/nexus-flow',
    },
    {
        id: 'energy-forecast-engine',
        issueNumber: 'ISSUE #03',
        dateTag: 'NOV 2026',
        title: 'Commercial Energy Load & Tariff Engine',
        roles: ['DS', 'DA', 'SWE'],
        visualType: 'energy-forecast',
        impactBadge: '12.57% WAPE • 608K BDG2 ROWS',
        hook: 'End-to-end commercial load forecasting, Time-of-Use tariff & Scope 2 carbon simulator, Redis-cached FastAPI service, and Evidently AI drift monitor.',
        problem:
            'Commercial energy optimization requires leakage-free weather-aware load intervals, uncertainty bounds, utility tariff modeling, and live forecast drift checks.',
        build: [
            'Ingested Building Data Genome Project 2 smart-meter readings and Open-Meteo hourly weather into PostgreSQL, engineering HDD/CDD, cyclical time, and lagged rolling features verified against future leakage.',
            'Trained LightGBM quantile regressors (p10, p50, p90) with chronological 70/15/15 splits across 608,150 training rows and enforced non-crossing prediction intervals.',
            'Exposed /forecast/{site_id} and /simulate-tariff endpoints via FastAPI + Redis caching, logging predictions for rolling WAPE checks and Evidently AI HTML drift reports.',
        ],
        impact:
            'Reduced test WAPE to 0.1257 (12.57%, MAE 17.00 kWh) vs. 0.2091 (20.91%) seasonal naive—a 39.88% relative reduction—with 78.86% 80%-interval coverage and 0.1510 rolling live WAPE across 48 logged intervals.',
        techStack: [
            'Python',
            'LightGBM',
            'scikit-learn',
            'pandas',
            'NumPy',
            'FastAPI',
            'PostgreSQL',
            'SQLAlchemy',
            'Redis / Valkey',
            'Evidently AI',
            'Docker',
            'pytest',
        ],
        githubUrl: 'https://github.com/Harish-16072004/energy-forecast-engine',
    },
    {
        id: 'antar',
        issueNumber: 'ISSUE #04',
        dateTag: 'NOV 2026',
        title: 'Phone Agent (antar): On-Device Android AI',
        roles: ['AI', 'SWE'],
        visualType: 'antar',
        impactBadge: '31 UNIT TESTS • WHISPER + GEMINI',
        hook: 'Android 12+ Jetpack Compose automation agent pairing Accessibility UI-tree control, offline Whisper NPU voice drafts, local Qwen button selection, and consent-gated Gemini planning.',
        problem:
            'Automating mobile UI tasks safely requires strict package allowlisting, sensitive-field redaction, bounded step limits, and explicit user confirmations before external actions.',
        build: [
            'Built Accessibility UI-tree inspection and verified CLICK, TYPE, ENTER, SCROLL, BACK, and HOME actions in Kotlin/Java with Shizuku privileged service support (IPrivilegedControl.aidl) and Jetpack Compose UI.',
            'Integrated offline Whisper NPU voice-to-draft transcription, experimental local Qwen NPU candidate selection, optional Gemini structured-action planning (responseJsonSchema), and a loopback JSON-RPC MCP bridge.',
            'Enforced EncryptedSharedPreferences key storage, banking/password package blocks, editable-value redaction, confirmation overlays, and 12-step / 115-second run bounds.',
        ],
        impact:
            'Passed 31 JUnit host unit tests, 3 androidTest instrumentation suites, a cold-launch YouTube shortcut test, a 3-step search flow, and 12/12 local practice cycles in an 82-second device stability run.',
        techStack: [
            'Kotlin',
            'Jetpack Compose',
            'Shizuku',
            'Whisper',
            'Gemini API',
            'MCP',
            'JUnit',
        ],
        githubUrl: 'https://github.com/Harish-16072004/antar',
    },
    {
        id: 'shackles-py',
        issueNumber: 'ISSUE #05',
        dateTag: 'OCT 2026',
        title: 'Shackles Symposium Async Backend',
        roles: ['SWE', 'DA'],
        visualType: 'shackles-py',
        impactBadge: '16 ORM MODELS • QR & A3 PDF ENGINE',
        hook: 'Async Python 3.12+ / FastAPI backend powering symposium registration, payment verification, atomic ID allocation, QR scanning, 4x4 A3 PDF ID cards, and multi-judge rubrics.',
        problem:
            'Running a multi-event technical symposium requires concurrency-safe ID allocation, team & paper workflows, printable badge generation, and offline-capable station scanning.',
        build: [
            'Architected 16 async SQLAlchemy 2.1 (asyncpg) ORM models, 8 Alembic migrations, 19 repository modules, JWT + bcrypt RBAC guards, and slowapi rate limiting over PostgreSQL 15.',
            'Offloaded QR generation, Jinja2 transactional emails (Resend / SMTP / MailHog), CSV exports, and invite cleanup to Valkey 8 / Redis via ARQ background workers.',
            'Built ReportLab + Pillow + qrcode compositing for 300 PPI 4x4 A3 printable ID card sheets alongside weighted judge marking leaderboards and idempotent QR station scanning.',
        ],
        impact:
            'Shipped a strictly typed (Mypy strict + Ruff configured) backend with Docker Compose infrastructure and an end-to-end async lifecycle integration script covering registration through attendance.',
        techStack: [
            'Python',
            'FastAPI',
            'PostgreSQL',
            'SQLAlchemy',
            'Alembic',
            'Redis / Valkey',
            'Docker',
        ],
        githubUrl: 'https://github.com/Harish-16072004/shackles-py',
    },
    {
        id: 'utility-anomaly-engine',
        issueNumber: 'ISSUE #06',
        dateTag: 'NOV 2026',
        title: 'Utility Bill & Smart-Meter Anomaly Engine',
        roles: ['DA', 'DS', 'SWE'],
        visualType: 'utility-anomaly',
        impactBadge: 'MAD Z-SCORE • BILL RECONCILIATION',
        hook: 'FastAPI audit engine ingesting hourly meter intervals and utility invoices into PostgreSQL to flag frozen meters, rolling MAD spikes, and billed-vs.-metered kWh discrepancies.',
        problem:
            'Telemetry dropouts, sudden load surges, and billing-period invoice variances require outlier-resistant statistical checks and persistent audit trails.',
        build: [
            'Implemented detect_stuck_meter for consecutive flat intervals, detect_interval_spikes using rolling median and 1.4826 * MAD z-scores, and detect_bill_meter_discrepancies with configurable percentage tolerance.',
            'Built BDG2 wide-to-long ingestion scripts and PostgreSQL persistence (meter_intervals, utility_bills, anomaly_findings) via SQLAlchemy.',
            'Served /audit/{site_id}, /findings/{site_id}, and POST /audit/bill endpoints with Redis TTL caching, Docker Compose, and GitHub Actions CI.',
        ],
        impact:
            'Automated flat-streak, spike outlier, overbilling, and clean-baseline validation across 4 pytest unit tests running in GitHub Actions CI.',
        techStack: [
            'Python',
            'FastAPI',
            'pandas',
            'NumPy',
            'PostgreSQL',
            'SQLAlchemy',
            'Redis / Valkey',
            'Docker',
            'pytest',
            'GitHub Actions CI',
        ],
        githubUrl: 'https://github.com/Harish-16072004/utility-anomaly-engine',
    },
    {
        id: 'fancy-store',
        issueNumber: 'ISSUE #07',
        dateTag: 'NOV 2026',
        title: 'Ariya Thangam: Costume Rental Platform',
        roles: ['SWE', 'DA'],
        visualType: 'fancy-store',
        impactBadge: 'LIVE ON VERCEL • ATOMIC SQL RPC',
        hook: 'Full-stack costume rental, date-range availability, condition photo capture, PDF invoicing, and analytics app built with React 19, TypeScript, and Supabase.',
        problem:
            'Managing counter handovers, advance pre-bookings, deposit settlements, and return damage disputes requires race-free stock availability checks and fast document exports.',
        build: [
            'Authored the PostgreSQL schema, Row-Level Security (RLS) policies, storage policies, and atomic process_rental_checkout PL/pgSQL RPC using FOR UPDATE locking to prevent overlapping double-bookings.',
            'Built counter workflows in React 19, TypeScript, Tailwind CSS v4, Zustand, and TanStack Query with integrated web camera condition photo comparison and costume rotation schedules.',
            'Added client-side vector PDF invoice generation (jsPDF + AutoTable), Excel (.xlsx) exports, JSON backup/restore, and Recharts operational analytics.',
        ],
        impact:
            'Deployed live on Vercel for Ariya Thangam Fancy Dress store operations with database-level RLS hardening and atomic checkout transactions.',
        techStack: [
            'TypeScript',
            'React',
            'Tailwind CSS',
            'Supabase',
            'PostgreSQL',
            'PL/pgSQL',
        ],
        githubUrl: 'https://github.com/Harish-16072004/fancy-store',
        demoUrl: 'https://fancy-store-black.vercel.app',
    },
    {
        id: 'two-wheeler-trend-analysis',
        issueNumber: 'ISSUE #08',
        dateTag: 'SEP 2026',
        title: '250–310cc Motorcycle Market & Price ML',
        roles: ['DS', 'DA'],
        visualType: 'two-wheeler',
        impactBadge: 'LOOCV R² 0.64 • 16 PYTEST TESTS',
        hook: 'Exploratory analysis, NumPy feature engineering, VIF multicollinearity diagnostics, and LOOCV-validated scikit-learn regression across 16 Indian 250–310cc motorcycles.',
        problem:
            'Modeling pricing dynamics on a compact 16-motorcycle specification dataset requires honest out-of-sample validation and diagnosing strongly correlated engine metrics.',
        build: [
            'Curated a 16-model dataset across 7 brands and engineered vectorized NumPy affordability (price_per_bhp) and power_to_weight_ratio features.',
            'Diagnosed feature multicollinearity via correlation heatmaps (r = -0.95 for power vs. mileage) and VIF scores alongside 4-panel Matplotlib market trend charts.',
            'Trained a scikit-learn LinearRegression model evaluated with Leave-One-Out Cross-Validation (LOOCV) and Adjusted R², accompanied by an exploratory Jupyter notebook.',
        ],
        impact:
            'Achieved 0.8508 training R² and 0.6410 LOOCV R² (LOOCV MAE ₹25,503), backed by 16 automated pytest unit and chart-generation tests.',
        techStack: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'pytest'],
        githubUrl: 'https://github.com/Harish-16072004/two-wheeler-trend-analysis',
    },
];

export const ARCHIVE_REPOS: ArchiveRepoItem[] = [
    {
        id: 'finance-module',
        name: 'finance-module',
        dateTag: 'MAY 2026',
        category: 'Association Portal',
        summary:
            'Mechanical Engineering Association financial portal for symposium bill tracking, student account ledgers, budget allocations, and Recharts reporting.',
        stack: ['Next.js 16', 'TypeScript', 'NextAuth', 'Google Sheets API', 'Vercel Blob'],
        githubUrl: 'https://github.com/Harish-16072004/finance-module',
        demoUrl: 'https://finance-module-silk.vercel.app',
        readmeNote: 'Template README — scope verified from app routes & services',
    },
    {
        id: 'cgpa-calculator',
        name: 'CGPA_Calculator',
        dateTag: 'JUN 2026',
        category: 'Academic Tool',
        summary:
            'B.E. Mechanical Engineering (Reg. 2022, ACGCET) GPA/CGPA calculator across 58 curriculum subjects using scaled-integer math to prevent float drift.',
        stack: ['Next.js 16', 'React 19', 'TypeScript'],
        githubUrl: 'https://github.com/Harish-16072004/CGPA_Calculator',
        demoUrl: 'https://cgpa-calculator-psi-ruddy.vercel.app',
        readmeNote: 'Template README — spec & curriculum verified in repo',
    },
    {
        id: 'transformers',
        name: 'transformers',
        dateTag: 'OCT 2026',
        category: '3D UI Experiment',
        summary:
            'Interactive 3D Optimus Prime themed login page with mouse tracking, eye-cover password toggle, and auth animation state transitions.',
        stack: ['React 19', 'Three.js', 'R3F', 'GSAP', 'Framer Motion'],
        githubUrl: 'https://github.com/Harish-16072004/transformers',
        demoUrl: 'https://transformers-sooty.vercel.app',
        readmeNote: 'Template README — behavior verified from LoginForm & RobotScene',
    },
    {
        id: 'parking-lot',
        name: 'Parking_Lot',
        dateTag: 'SEP 2025',
        category: 'Java OOP CLI',
        summary:
            'Console-based multi-floor parking lot simulation with gate-based nearest spot lookup, EV charging fees, subscriptions, and Maven CI.',
        stack: ['Java 17', 'Maven', 'GitHub Actions'],
        githubUrl: 'https://github.com/Harish-16072004/Parking_Lot',
        readmeNote: 'No README — scope verified from Java source',
    },
    {
        id: 'comic-portfolio',
        name: 'comic-portfolio',
        dateTag: 'NOV 2026',
        category: 'This Website',
        summary:
            'Comic-book portfolio built with interactive Role Lenses, Skill Gadget filtering, custom SVG blueprints, and GSAP animations.',
        stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Vite'],
        githubUrl: 'https://github.com/Harish-16072004/comic-portfolio',
        demoUrl: 'https://comic-portfolio-beta.vercel.app',
    },
];

export const HONORS_AND_EDU = [
    {
        badge: 'EDUCATION & CAMPUS TOOLS',
        accent: 'bg-halftone-cyan text-[#111111]',
        title: 'B.E. Mechanical Engineering (Reg. 2022)',
        subtitle: 'ACGCET, Karaikudi • Verified in Campus Repos',
        detail: 'Built tools for ACGCET Mechanical Engineering Association finances (finance-module), Shackles symposium operations (shackles-py), and the 58-subject Reg. 2022 CGPA calculator.',
    },
    {
        badge: 'BENCHMARK VERIFIED',
        accent: 'bg-halftone-red text-white',
        title: '50K-Row Batch & Concurrency Proof',
        subtitle: 'erp-exception-control-plane & nexus-flow • Dec 2026',
        detail: 'Achieved 118.91x batch speedup (242,162 queries to 1) with 0 row divergence in PL/pgSQL verification, plus 200-virtual-thread oversell prevention under Testcontainers MySQL.',
    },
    {
        badge: 'ML & ON-DEVICE AI',
        accent: 'bg-halftone-purple text-white',
        title: 'Forecasting, Anomaly & Mobile Validation',
        subtitle: 'energy-forecast-engine & antar • Nov 2026',
        detail: 'Trained LightGBM quantile models across 608,150 BDG2 rows (39.88% WAPE drop) and validated 31 JUnit host tests + 12/12 local device cycles for Phone Agent (antar).',
    },
];

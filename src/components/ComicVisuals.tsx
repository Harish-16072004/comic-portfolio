import { type ProjectVisualType } from '../data/portfolioData';

interface DiagramNode {
    title: string;
    subtitle: string;
    subtitle2?: string;
    fill: string;
    titleColor: string;
    subColor: string;
    sub2Color?: string;
}

interface DiagramSpec {
    left: DiagramNode;
    center: DiagramNode;
    right: DiagramNode;
}

const DIAGRAM_SPECS: Record<ProjectVisualType, DiagramSpec> = {
    'erp-control-plane': {
        left: {
            title: 'O2C + 3PL + TS',
            subtitle: 'Postgres • Legacy',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'MCP + AST ENGINE',
            subtitle: 'sqlglot • PII • DAG',
            subtitle2: 'tree-sitter + pgvector',
            fill: '#FF3B30',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
            sub2Color: '#FFFFFF',
        },
        right: {
            title: 'PROVEN PL/PGSQL',
            subtitle: '118.9x • 0 Diff',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
        },
    },
    'nexus-flow': {
        left: {
            title: 'REACT 18 + JWT',
            subtitle: 'Warehouse Scoped',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'JAVA 21 + SPRING',
            subtitle: 'Lock Order • Batch',
            subtitle2: 'Idempotent APIs',
            fill: '#2563EB',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
            sub2Color: '#FFFFFF',
        },
        right: {
            title: 'MYSQL + BEDROCK',
            subtitle: 'Ledger • S3 • RAG',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
        },
    },
    'energy-forecast': {
        left: {
            title: 'BDG2 + WEATHER',
            subtitle: '608K Rows • SQL',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'LGBM QUANTILE',
            subtitle: 'p10 / p50 / p90',
            subtitle2: '12.57% Test WAPE',
            fill: '#8B5CF6',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
            sub2Color: '#FFFFFF',
        },
        right: {
            title: 'FASTAPI + DRIFT',
            subtitle: 'Redis • Evidently',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
        },
    },
    antar: {
        left: {
            title: 'VOICE + UI TREE',
            subtitle: 'Whisper • A11y',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'BOUNDED PLANNER',
            subtitle: 'Gemini / Local Qwen',
            subtitle2: 'Allowlist + Redact',
            fill: '#FF3B30',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
            sub2Color: '#FFFFFF',
        },
        right: {
            title: 'ANDROID + MCP',
            subtitle: '31 Tests • Shizuku',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
    },
    'shackles-py': {
        left: {
            title: 'FASTAPI + JWT',
            subtitle: 'Async • Rate Limit',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'SQLALCHEMY + ARQ',
            subtitle: '16 Models • Valkey',
            subtitle2: '8 Alembic Migrations',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
            sub2Color: '#111111',
        },
        right: {
            title: 'POSTGRES + PDF',
            subtitle: 'QR • A3 ID Cards',
            fill: '#FF3B30',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
        },
    },
    'utility-anomaly': {
        left: {
            title: 'METERS + BILLS',
            subtitle: 'BDG2 • PostgreSQL',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'ANOMALY AUDIT',
            subtitle: 'Flat Run • MAD Z',
            subtitle2: 'Bill Reconciliation',
            fill: '#8B5CF6',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
            sub2Color: '#FFFFFF',
        },
        right: {
            title: 'FASTAPI + REDIS',
            subtitle: 'Cached Findings API',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
        },
    },
    'fancy-store': {
        left: {
            title: 'REACT 19 + CAM',
            subtitle: 'Zustand • Query',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'SUPABASE + RLS',
            subtitle: 'PL/pgSQL FOR UPDATE',
            subtitle2: 'Date Availability',
            fill: '#2563EB',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
            sub2Color: '#FFFFFF',
        },
        right: {
            title: 'DOCS + CHARTS',
            subtitle: 'jsPDF • XLSX • Live',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
        },
    },
    'two-wheeler': {
        left: {
            title: '250-310CC DATA',
            subtitle: '16 Bikes • 7 Brands',
            fill: '#FFE14D',
            titleColor: '#111111',
            subColor: '#111111',
        },
        center: {
            title: 'NUMPY + VIF EDA',
            subtitle: 'Price/BHP • Power/Wt',
            subtitle2: '4-Panel Diagnostics',
            fill: '#8B5CF6',
            titleColor: '#FFFFFF',
            subColor: '#FFE14D',
            sub2Color: '#FFFFFF',
        },
        right: {
            title: 'SKLEARN + LOOCV',
            subtitle: '0.64 R² • 16 Tests',
            fill: '#2EC4B6',
            titleColor: '#111111',
            subColor: '#111111',
        },
    },
};

export function HeroComicEmblem() {
    return (
        <div className="relative flex aspect-square w-full max-w-[290px] items-center justify-center border-[3.5px] border-[#111111] bg-action-burst p-4 shadow-[7px_7px_0px_0px_#111111]">
            {/* Corner Issue Price Box */}
            <div className="absolute -left-3 -top-3 border-[3px] border-[#111111] bg-white px-2.5 py-1 text-center leading-none shadow-[3px_3px_0px_0px_#111111]">
                <span className="block font-comic-stamp text-[10px] text-[#FF3B30]">EST.</span>
                <span className="font-comic-display text-xl">2026</span>
            </div>

            {/* Illustrated Comic Developer Emblem */}
            <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-[4px_4px_0px_#111111]">
                {/* Shield Frame */}
                <polygon
                    points="120,14 214,52 196,174 120,226 44,174 26,52"
                    fill="#FFFFFF"
                    stroke="#111111"
                    strokeWidth="6"
                />
                <polygon
                    points="120,28 198,60 183,165 120,210 57,165 42,60"
                    fill="#2EC4B6"
                    stroke="#111111"
                    strokeWidth="4"
                />
                {/* Stylised Visor / Coder Character */}
                <circle cx="120" cy="108" r="46" fill="#FFE14D" stroke="#111111" strokeWidth="5" />
                {/* Hair / Crest */}
                <path
                    d="M74 96 C78 58, 162 58, 166 96 L154 78 L136 86 L120 72 L104 86 L86 78 Z"
                    fill="#111111"
                />
                {/* Hero Glasses / AR Visor */}
                <rect x="82" y="96" width="33" height="20" rx="4" fill="#111111" />
                <rect x="125" y="96" width="33" height="20" rx="4" fill="#111111" />
                <line x1="115" y1="104" x2="125" y2="104" stroke="#111111" strokeWidth="5" />
                <line x1="88" y1="102" x2="102" y2="102" stroke="#FFE14D" strokeWidth="3" />
                <line x1="131" y1="102" x2="145" y2="102" stroke="#FFE14D" strokeWidth="3" />
                {/* Confident Grin */}
                <path
                    d="M104 130 Q120 142 136 130"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                />
                {/* Bottom Code Ribbon */}
                <rect
                    x="52"
                    y="162"
                    width="136"
                    height="32"
                    rx="4"
                    fill="#FF3B30"
                    stroke="#111111"
                    strokeWidth="4.5"
                />
                <text
                    x="120"
                    y="184"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Bungee, sans-serif"
                    fontSize="15"
                >
                    &lt;AI • DATA /&gt;
                </text>
            </svg>

            {/* Bottom Right Starburst */}
            <div className="sfx-starburst absolute -bottom-4 -right-4 flex h-16 w-16 rotate-6 items-center justify-center bg-[#FF3B30] text-center font-comic-display text-sm leading-none text-white">
                SHIP
                <br />
                IT!
            </div>
        </div>
    );
}

export function ProjectComicDiagram({ type }: { type: ProjectVisualType }) {
    const spec = DIAGRAM_SPECS[type];

    return (
        <svg viewBox="0 0 560 150" preserveAspectRatio="xMidYMid meet" className="block h-full w-full max-w-full">
            <rect width="560" height="150" fill="#FFFDF7" />

            {/* Left Node */}
            <rect x="14" y="34" width="132" height="82" rx="6" fill={spec.left.fill} stroke="#111111" strokeWidth="3.5" />
            <text x="80" y="68" textAnchor="middle" fontFamily="Bungee, sans-serif" fontSize="11.5" fill={spec.left.titleColor}>
                {spec.left.title}
            </text>
            <text x="80" y="90" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800" fill={spec.left.subColor}>
                {spec.left.subtitle}
            </text>

            {/* Arrow 1 */}
            <line x1="146" y1="75" x2="184" y2="75" stroke="#111111" strokeWidth="3.5" />
            <polygon points="184,68 198,75 184,82" fill="#111111" />

            {/* Center Node */}
            <rect x="200" y="24" width="160" height="102" rx="8" fill={spec.center.fill} stroke="#111111" strokeWidth="3.5" />
            <text x="280" y="61" textAnchor="middle" fontFamily="Bangers, cursive" fontSize="21" fill={spec.center.titleColor} letterSpacing="1">
                {spec.center.title}
            </text>
            <text x="280" y="84" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800" fill={spec.center.subColor}>
                {spec.center.subtitle}
            </text>
            {spec.center.subtitle2 && (
                <text x="280" y="105" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800" fill={spec.center.sub2Color ?? spec.center.subColor}>
                    {spec.center.subtitle2}
                </text>
            )}

            {/* Arrow 2 */}
            <line x1="360" y1="75" x2="398" y2="75" stroke="#111111" strokeWidth="3.5" />
            <polygon points="398,68 412,75 398,82" fill="#111111" />

            {/* Right Node */}
            <rect x="414" y="34" width="132" height="82" rx="6" fill={spec.right.fill} stroke="#111111" strokeWidth="3.5" />
            <text x="480" y="68" textAnchor="middle" fontFamily="Bungee, sans-serif" fontSize="11.5" fill={spec.right.titleColor}>
                {spec.right.title}
            </text>
            <text x="480" y="90" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800" fill={spec.right.subColor}>
                {spec.right.subtitle}
            </text>
        </svg>
    );
}

export const profile = {
  name: "Julio Antonio Villalobo",
  role: "RWA Protocol & Full-Stack Architect",
  location: "Yerba Buena, Tucumán, Argentina",
  email: "juliov@lexiacode.com",
  links: {
    github: "https://github.com/julitodk06",
    linkedin: "https://www.linkedin.com/in/julio-antonio-villalobo-770b22296",
    lexiacode: "https://lexiacode.com",
    fundatur: "https://fundacionfundatur.org"
  }
};

export const metrics = [
  {
    value: "EVM",
    label: "Verified RWA contracts",
    detail:
      "Solidity 0.8.28, OpenZeppelin v5.7.0, ERC-3643-inspired compliance, fuzz & invariant suites verified on Sepolia."
  },
  {
    value: "API",
    label: "Off-chain indexing & compliance",
    detail:
      "Deterministic viem event indexers, reorg rollback, Fastify 5 APIs, PostgreSQL RLS and append-only audit trails."
  },
  {
    value: "AI",
    label: "Human-supervised automation",
    detail:
      "Workflow design with review points, approval controls and responsible use of Generative AI."
  },
  {
    value: "QA",
    label: "Staged product delivery",
    detail:
      "Requirements, milestones, automated testing, Slither static analysis and reproducible CI/CD pipelines."
  }
];

export const capabilities = [
  {
    number: "01",
    title: "RWA & Smart Contract Architecture",
    description:
      "Design permissioned security tokens, isolated legal vehicle factories, pull-based yield distribution and on-chain KYC/AML controls.",
    items: [
      "Solidity & Foundry",
      "ERC-3643 & OpenZeppelin v5",
      "Slither & Invariant Testing"
    ]
  },
  {
    number: "02",
    title: "Full-Stack & Indexing Systems",
    description:
      "Build modular backend services, deterministic EVM indexers, cap-table APIs and multi-tenant data layers with strict security boundaries.",
    items: [
      "TypeScript, Fastify & NestJS",
      "viem & PostgreSQL RLS",
      "Next.js & React 19"
    ]
  },
  {
    number: "03",
    title: "AI Product & Automation",
    description:
      "Turn business goals into bounded product roadmaps, measurable milestones and human-in-the-loop AI operating models.",
    items: ["LLM integrations", "AI-agent workflows", "Human approval gates"]
  },
  {
    number: "04",
    title: "Delivery & Security Governance",
    description:
      "Coordinate technical and business stakeholders through threat modeling, multisig/timelock custody standards and CI/CD verification.",
    items: [
      "Multisig & Timelock design",
      "Automated QA & CI/CD",
      "Cross-functional leadership"
    ]
  }
];

export const projects = [
  {
    name: "RWA Tokenization Platform (EVM)",
    category: "ERC-3643-Inspired Smart Contracts & Off-Chain Indexer",
    status: "Verified on Ethereum Sepolia",
    image: "assets/rwaLogo.svg",
    description:
      "End-to-end EVM reference architecture for tokenized Real-World Assets across isolated legal vehicles, pairing Solidity 0.8.28 / OpenZeppelin v5.7.0 smart contracts with a reorg-safe TypeScript / Fastify 5 / PostgreSQL compliance indexer.",
    evidence: [
      "IdentityRegistry, RWASecurityToken (Checkpoints.Trace256 snapshots), RWATokenFactory and pull-over-push YieldDistributor",
      "31 Foundry tests (1,000 fuzz runs + 6,400 stateful handler invariant calls), zero warnings, Slither CI and live Sepolia verification",
      "Deterministic viem EventIndexer + Fastify 5 / OpenAPI 3.1 cap-table & eligibility API tested end-to-end against live Anvil"
    ],
    stack: [
      "Solidity 0.8.28",
      "Foundry",
      "OpenZeppelin v5",
      "Slither",
      "TypeScript",
      "Fastify 5",
      "viem",
      "PostgreSQL 16"
    ],
    links: [
      {
        label: "Smart Contracts Repo",
        url: "https://github.com/julitodk06/rwa-tokenization-evm"
      },
      {
        label: "Indexer & API Repo",
        url: "https://github.com/julitodk06/rwa-indexer-compliance-api"
      },
      {
        label: "Sepolia Verified Contract",
        url: "https://eth-sepolia.blockscout.com/address/0xCfF40e5534fd912E34280b346180d37fce24B736?tab=contract"
      }
    ]
  },
  {
    name: "Lexia Tokenization Platform",
    category: "Institutional B2B RWA Backend Architecture",
    status: "Architecture Case Study",
    image: "assets/rwaLogo.svg",
    description:
      "An institutional asset tokenization backend blueprint featuring PostgreSQL Row-Level Security (RLS), multi-tenant isolation, and KYC/compliance verification boundaries.",
    evidence: [
      "Modular-monolith backend architecture in NestJS with clean bounded contexts and strict tenant isolation",
      "Database-enforced Row-Level Security (RLS) fail-closed policies with least-privilege roles",
      "Immutable append-only audit event trails and deterministic chain-adapter decoupling"
    ],
    stack: [
      "NestJS",
      "Next.js",
      "TypeScript",
      "PostgreSQL RLS",
      "Redis",
      "TypeORM",
      "Docker"
    ],
    links: [
      {
        label: "Architecture case study",
        url: "https://github.com/julitodk06/rwa-tokenization-architecture"
      }
    ]
  },
  {
    name: "Cardano RWA Milestone Vault",
    category: "Multi-Chain DeFi Escrow & RWA Tokenization",
    status: "Deployed on Cardano Preprod",
    image: "assets/rwaLogo.svg",
    description:
      "Programmable milestone escrow and fractionalized Real-World Asset tokenization protocol built on Cardano (Plutus V3 / eUTxO) with cryptographic solvency verification.",
    evidence: [
      "On-chain Aiken smart contract validators (rwa_milestone_vault & vault_share_policy) with governance settings",
      "Off-chain TypeScript transaction SDK and Yaci DevKit integration test suites",
      "Next.js solvency audit dashboard with CIP-30 wallet integration"
    ],
    stack: [
      "Aiken",
      "Plutus V3",
      "TypeScript",
      "Next.js",
      "CIP-30",
      "Yaci DevKit"
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/julitodk06/cardano-rwa-vault"
      }
    ]
  },
  {
    name: "LexiaCode OS",
    category: "Full-Stack Operations & CRM Platform",
    status: "Private system",
    image: "assets/lexiacodeLogo.svg",
    description:
      "A full-stack modular CRM and commercial operations platform built with React, Node.js, Express, and Prisma ORM, featuring role-based access control and human-in-the-loop workflows.",
    evidence: [
      "Modular full-stack CRM architecture with SQLite (development) and PostgreSQL (production-ready)",
      "Role-based access control (RBAC) middleware, JWT authentication, and structured approval gates",
      "Security hardening with CORS restrictions, input sanitization, rate limiting, and automated Vitest regression suites"
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "SQLite",
      "Tailwind CSS"
    ],
    links: [
      {
        label: "Architecture case study",
        url: "https://github.com/julitodk06/lexiacode-os-case-study"
      },
      {label: "LexiaCode Production", url: "https://lexiacode.com"}
    ]
  },
  {
    name: "Bot de Arbitraje Financiero",
    category: "High-Frequency Data & Algorithmic Trading",
    status: "Private production release v3.5",
    image: "assets/botLogo.svg",
    description:
      "A high-fidelity financial scanner and deterministic arbitrage simulation engine (Direct & Multi-Leg Triangular) across Argentine crypto and fiat markets.",
    evidence: [
      "Deterministic graph cycle traversal (DFS) simulating multi-tier orderbooks with exact fee accounting",
      "Real-time market feeds integrating Binance P2P/Spot, Bybit, and local CriptoYa exchange gateways",
      "Fail-closed operational alerts, Telegram bot control interface, rate limiting, and structured JSON telemetry"
    ],
    stack: [
      "Python 3.11",
      "Asyncio",
      "Docker",
      "PostgreSQL",
      "Alembic",
      "Redis",
      "REST APIs",
      "Telegram API"
    ],
    links: []
  },
  {
    name: "Institutional AI Modernization",
    category: "Responsible operational automation",
    status: "Program portfolio",
    image: "assets/aiOpsLogo.svg",
    description:
      "Blueprints that translate Generative AI capabilities into governed routines for institutions, SMEs and productive sectors.",
    evidence: [
      "Human review and low-risk adoption patterns",
      "Standardized project briefs and automated reporting",
      "Transformation and AI-adoption proposals for institutional and productive-sector needs"
    ],
    stack: ["Python", "LLMs", "AI workflows", "REST APIs", "Reporting"],
    links: [{label: "Fundatur", url: "https://fundacionfundatur.org"}]
  }
];

export const experience = [
  {
    period: "2024 - Present",
    role: "Founder & Lead Full-Stack / Blockchain Engineer",
    organization: "LexiaCode",
    description:
      "Architect and lead Web3, Real-World Asset (RWA) tokenization platforms, AI-enabled CRM systems and production web applications using Solidity, TypeScript, Next.js and Node.js.",
    outcomes: [
      "Architected ERC-3643-inspired Solidity smart contract suites, isolated vehicle factories, yield distribution modules and off-chain compliance indexers.",
      "Engineered LexiaCode OS modular CRM platform using React, Node.js, Express, and Prisma ORM with role-based access control.",
      "Deployed official LexiaCode platform (lexiacode.com) with 100% static export across 28 routes and automated CI/CD pipelines."
    ]
  },
  {
    period: "2021 - Present",
    role: "Director of Technology & Training",
    organization: "Fundacion Fundatur",
    description:
      "Lead digital transformation, AI training initiatives and structured web platforms aligned with educational institutions and regional productive-sector needs.",
    outcomes: [
      "Created web portals, internal dashboards, and digital workflows to streamline operational communications.",
      "Connected third-party REST APIs and automated recurring reporting pipelines using Python scripts.",
      "Introduced standardized briefs, reporting and approval workflows across regional initiatives."
    ]
  },
  {
    period: "2018 - 2024",
    role: "Senior Full-Stack Software Engineer & Technical Consultant",
    organization: "Independent",
    description:
      "Built scalable web applications, transactional backend APIs in Python and Node.js, payment integrations and AI-assisted digital products for remote clients.",
    outcomes: [
      "Designed and shipped RESTful backend services, relational data models and cloud deployments with SSL/TLS and Docker.",
      "Delivered conversational AI applications integrating FastAPI, Whisper and third-party LLM APIs into production workflows."
    ]
  }
];

export const education = [
  {
    institution: "Saylor Academy",
    program: "Strategic Project Management (BUS605)",
    date: "2026 | Credential 4490503854JV"
  },
  {
    institution: "Cyfrin Updraft & Chainlink Fundamentals",
    program: "Solidity, RWA & Smart Contract Security Specialization",
    date: "2025 - 2026"
  },
  {
    institution: "National University of Tucumán (UNT)",
    program: "University Studies in Programming",
    date: "2020"
  }
];

export const stack = [
  "Solidity",
  "Foundry",
  "ERC-3643",
  "OpenZeppelin v5",
  "Slither",
  "Viem",
  "Aiken (Plutus V3)",
  "TypeScript",
  "Next.js",
  "React 19",
  "Node.js",
  "Fastify",
  "NestJS",
  "Python",
  "PostgreSQL (RLS)",
  "Prisma",
  "Redis",
  "Docker",
  "GitHub Actions"
];

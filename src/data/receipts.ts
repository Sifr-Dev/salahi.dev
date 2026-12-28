export interface ExternalLink {
  readonly label: string;
  readonly href: string;
}

export interface SystemMetric {
  readonly label: string;
  readonly value: string;
  readonly detail?: string;
}

export interface SystemEntry {
  readonly slug: 'sifr-engine' | 'phantom' | 'argos' | 'axion' | 'cairn';
  readonly index: string;
  readonly name: string;
  readonly subtitle: string;
  readonly category: string;
  readonly stack: readonly string[];
  readonly featured: boolean;
  readonly headlineMetric: string;
  readonly headlineLabel: string;
  readonly summary: string;
  readonly links: readonly ExternalLink[];
  readonly metrics: readonly SystemMetric[];
  readonly artifacts?: readonly {
    readonly label: string;
    readonly href: string;
    readonly kind: 'csv' | 'svg';
  }[];
}

export interface SifrGateRow {
  readonly gate: string;
  readonly scope: string;
  readonly hardware: string;
  readonly metric: string;
  readonly result: string;
  readonly status: 'PASS' | 'VERIFIED';
}

export interface PhantomBenchmarkRow {
  readonly toolkit: string;
  readonly cpuFrameMs: number;
  readonly peakRssMb: number;
  readonly notes: string;
  readonly isBest?: boolean;
}

export interface ArgosSdkRow {
  readonly language: string;
  readonly repo: string;
  readonly repoUrl: string;
  readonly runtime: string;
  readonly shortRuntime: string;
  readonly cardRuntime: string;
  readonly registryStatus: string;
  readonly published: boolean;
  readonly packageUrl?: string;
}

export interface ExperienceEntry {
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly websiteLabel: string;
  readonly websiteUrl: string;
  readonly orgLabel: string;
  readonly orgUrl: string;
  readonly highlights: readonly {
    readonly heading: string;
    readonly detail: string;
  }[];
}

export interface AdditionalSystemEntry {
  readonly name: string;
  readonly language: string;
  readonly category: string;
  readonly summary: string;
  readonly repoUrl: string;
  readonly packageUrl?: string;
  readonly badge?: string;
}

export interface PublishedPackageRow {
  readonly name: string;
  readonly version: string;
  readonly registry: 'npm' | 'crates.io' | 'pkg.go.dev' | 'PyPI' | 'RubyGems' | 'Packagist' | 'pub.dev';
  readonly language: string;
  readonly scope: 'Sifr-Dev' | 'Argos-Security';
  readonly summary: string;
  readonly url: string;
}

export interface EpsDeltaDatasetRow {
  readonly dataset: 'books' | 'fb' | 'osm' | 'wiki';
  readonly label: string;
  readonly binarySearchNs: number;
  readonly bPlusTreeNs: number;
  readonly rmiNs: number;
  readonly pgmNs: number;
  readonly bestMethod: 'PGM' | 'RMI';
  readonly breakEvenQueries: number;
}

export interface ResearchPaper {
  readonly id: 'ternary-collapse' | 'epsdelta';
  readonly index: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly author: string;
  readonly date: string;
  readonly venueStatus: string;
  readonly doi: string;
  readonly doiUrl: string;
  readonly repoUrl: string;
  readonly pages?: string;
  readonly abstract: string;
  readonly keyReceipts: readonly string[];
  readonly bibtex: string;
}

export type PrTrack = 'AI / KERNELS' | 'BACKEND / DEVTOOLS';

export interface UpstreamPR {
  readonly id: string;
  readonly repo: string;
  readonly number: number;
  readonly url: string;
  readonly status: 'MERGED' | 'OPEN';
  readonly track: PrTrack;
  readonly date: string;
  readonly title: string;
  readonly receipt: string;
  readonly area: string;
}

export const IDENTITY = {
  name: 'Mohamed Abdullah Salahi',
  monogram: 'SALAHI.DEV',
  handle: 'Sifr-Dev',
  githubUrl: 'https://github.com/Sifr-Dev',
  xHandle: '@SalahiDev',
  xUrl: 'https://x.com/SalahiDev',
  linkedinUrl: 'https://www.linkedin.com/in/mo-salahi',
  linkedinLabel: 'linkedin.com/in/mo-salahi',
  email: 'mohamed@salahi.dev',
  domain: 'https://salahi.dev',
  affiliation: 'Faculty of Artificial Intelligence, Kafrelsheikh University, Egypt',
  education:
    'B.S. in Artificial Intelligence, Faculty of Artificial Intelligence, Kafrelsheikh University, Egypt (Fall 2024 - Expected May 2028)',
  metaTitle: 'Mohamed Abdullah Salahi | Systems, AI Infrastructure & Developer Tooling',
  metaDescription:
    'Mohamed Abdullah Salahi: CUDA/MXFP4 inference engines, native Zig/Vulkan toolkits, Go/Kafka security infrastructure, 9 multi-language SDKs, and 21 live packages across 7 registries.',
  focus:
    'GPU kernels, low-bit LLM inference engines, native Zig/Vulkan toolkits, Go/Kafka security infrastructure, multi-language SDKs, and published developer packages',
  shortBio:
    'Systems engineer and independent ML researcher building CUDA/MXFP4 inference engines, native Zig/Vulkan toolkits, Go/Kafka security middleware across 9 SDKs, and 21 live packages across 7 public registries.',
} as const;

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    company: 'Argos Security',
    role: 'Co-founder, CPO & Head Engineer',
    period: 'Feb 2026 - Present',
    websiteLabel: 'argossecops.com',
    websiteUrl: 'https://argossecops.com',
    orgLabel: 'github.com/Argos-Security',
    orgUrl: 'https://github.com/Argos-Security',
    highlights: [
      {
        heading: 'Backend & Distributed Architecture',
        detail:
          'Engineered the backend security middleware / WAF platform on Go microservices running on Kafka, enforcing sync/async ALLOW/BLOCK verdicts, strict v2 ingestion contracts, bounded TTL blocklist caches, advisory OpenAPI validation, retry/backoff, and circuit breakers.',
      },
      {
        heading: 'SDKs & CLI Integrations',
        detail:
          'Conceived, designed, built, and actively maintain 9 client SDKs (Go, TypeScript/JS, Python, Ruby, Rust, PHP, Dart live across public registries; Java and C# source-verified and tag-pending) plus CLI integrations and frictionless multi-framework onboarding.',
      },
      {
        heading: 'Testing & CI/CD',
        detail:
          'Built end-to-end software testing, deployment testing, and hermetic CI/CD pipelines across the SDK and service matrix.',
      },
      {
        heading: 'Product, Brand & Dashboard',
        detail:
          'Designed the entire front-facing brand identity and control dashboard.',
      },
    ],
  },
] as const;

export const ADDITIONAL_SYSTEMS: readonly AdditionalSystemEntry[] = [
  {
    name: 'Aether',
    language: 'Rust (no_std)',
    category: 'Post-Quantum Cryptography',
    summary:
      'Zero-external-crate no_std Rust P2P prototype implementing ML-KEM-1024 and ML-DSA-87 (passing selected official NIST ACVP vectors), SHA3/SHAKE, capability access control, content-addressed storage, and UDP transport.',
    repoUrl: 'https://github.com/Sifr-Dev/Aether',
    badge: 'NIST ACVP',
  },
  {
    name: 'pkgforge',
    language: 'Python',
    category: 'Linux Packaging',
    summary:
      'Generates native Linux package recipes for 10 distributions from one JSON manifest and ships a pure-Python .deb reader, builder, and linter.',
    repoUrl: 'https://github.com/Sifr-Dev/pkgforge',
    badge: '10 distros',
  },
  {
    name: 'Lithos',
    language: 'Go',
    category: 'Storage Engine',
    summary:
      'BSON document database with a CRC-checked write-ahead log, in-memory ordered indexes, query plans, aggregation pipeline, and MongoDB OP_MSG wire server.',
    repoUrl: 'https://github.com/Sifr-Dev/Lithos',
    packageUrl: 'https://pkg.go.dev/github.com/Sifr-Dev/Lithos',
    badge: 'v0.2.1',
  },
  {
    name: 'Flux',
    language: 'Go',
    category: 'Event Streaming',
    summary:
      'Single-node event streaming broker speaking a subset of the Kafka wire protocol, with crash-safe segmented log, long-polling fetches, and classic consumer groups.',
    repoUrl: 'https://github.com/Sifr-Dev/Flux',
    packageUrl: 'https://pkg.go.dev/github.com/Sifr-Dev/Flux',
    badge: 'v1.0.0',
  },
  {
    name: 'Gravity',
    language: 'Go',
    category: 'Kubernetes Operator',
    summary:
      'Kubernetes operator for gated canary rollouts that reads Prometheus error rate and p99 latency before each promotion and rolls back automatically when a gate fails.',
    repoUrl: 'https://github.com/Sifr-Dev/Gravity',
    packageUrl: 'https://pkg.go.dev/github.com/Sifr-Dev/Gravity',
    badge: 'v0.2.0',
  },
  {
    name: 'redwire',
    language: 'Go',
    category: 'Key-Value Server',
    summary:
      'Bounded RESP2 key-value server with nine commands, hard memory and key limits, and a checksummed snapshot written before every acknowledged mutation.',
    repoUrl: 'https://github.com/Sifr-Dev/redwire',
    packageUrl: 'https://pkg.go.dev/github.com/Sifr-Dev/redwire',
    badge: 'v0.1.1',
  },
  {
    name: 'Vates',
    language: 'Python',
    category: 'Agent Runtime',
    summary:
      'Replayable, guarded LLM agent runtime in Python with checkpoints, budgets, fail-closed tool policy, and a red-team attack suite.',
    repoUrl: 'https://github.com/Sifr-Dev/Vates',
    badge: 'Fail-closed',
  },
] as const;

export const SIFR_GATE_TABLE: readonly SifrGateRow[] = [
  {
    gate: 'Gate 1',
    scope: 'CUDA kernel correctness suite',
    hardware: 'RTX 4060 (sm_89)',
    metric: '43/43 kernels PASS',
    result: '0 wrong GEMVs, 1020 negative control',
    status: 'PASS',
  },
  {
    gate: 'Gate A',
    scope: 'KV-cache perplexity delta',
    hardware: 'RTX 4060 (sm_89)',
    metric: '0.8434% (FP16) / 1.0012% (INT8)',
    result: 'Within lossless quantization threshold',
    status: 'PASS',
  },
  {
    gate: 'Gate B (Exactness)',
    scope: '64, 512, and 2048 token parity',
    hardware: 'RTX 4060 (sm_89)',
    metric: 'max_abs = 0.0',
    result: 'Bit-exact parity across sequence lengths',
    status: 'PASS',
  },
  {
    gate: 'Gate B (1024 tok)',
    scope: 'Decode throughput and VRAM cap',
    hardware: 'RTX 4060 (8 GB)',
    metric: '54.75 tok/s (5.84x)',
    result: '7740 MiB peak VRAM',
    status: 'PASS',
  },
  {
    gate: 'Gate B (4096 tok)',
    scope: 'Long-context throughput and VRAM',
    hardware: 'RTX 4060 (8 GB)',
    metric: '52.07 tok/s (5.36x)',
    result: '7756 MiB peak VRAM',
    status: 'PASS',
  },
  {
    gate: 'v7.8 L4-24GB',
    scope: 'WikiText-2 PPL (256 tok, --no-page-cache)',
    hardware: 'L4 (8 GB VRAM + 10 GB RAM)',
    metric: '9.0936 vs 8.6864 baseline',
    result: '95.31% retention, Pearson 0.99283; 3.44 / 4.49 tok/s cold/warm (8.48 tok/s warm on 16 GB VRAM)',
    status: 'VERIFIED',
  },
] as const;

export const PHANTOM_BENCHMARKS: readonly PhantomBenchmarkRow[] = [
  {
    toolkit: 'Phantom (v0.3.0-rc.2)',
    cpuFrameMs: 0.72,
    peakRssMb: 10.1,
    notes: '0.72 ms CPU (Vulkan WSI, 45.8 us GPU p50); 10.1 MB RSS and 32.3 ms spawn-to-first-frame (wl_shm)',
    isBest: true,
  },
  {
    toolkit: 'Qt6',
    cpuFrameMs: 5.39,
    peakRssMb: 61.1,
    notes: '7.49x higher CPU frame time, 6.05x higher peak RSS on the same harness',
  },
  {
    toolkit: 'GTK4',
    cpuFrameMs: 29.1,
    peakRssMb: 383.0,
    notes: '40.42x higher CPU frame time, 37.92x higher peak RSS on the same harness',
  },
] as const;

export const ARGOS_SDKS: readonly ArgosSdkRow[] = [
  {
    language: 'Go',
    repo: 'argus-go',
    repoUrl: 'https://github.com/Argos-Security/argus-go',
    runtime: 'Gin, Echo, Fiber, Chi, net/http',
    shortRuntime: 'Gin, Echo, Fiber, net/http',
    cardRuntime: 'Gin, Echo, Fiber',
    registryStatus: 'pkg.go.dev v1.1.0',
    published: true,
    packageUrl: 'https://pkg.go.dev/github.com/Argos-Security/argus-go',
  },
  {
    language: 'TypeScript / JS',
    repo: 'argus-ts',
    repoUrl: 'https://github.com/Argos-Security/argus-ts',
    runtime: 'Express, Fastify, Koa, Next.js, Supabase',
    shortRuntime: 'Express, Fastify, Next.js',
    cardRuntime: 'Express, Fastify',
    registryStatus: 'npm 1.2.1',
    published: true,
    packageUrl: 'https://www.npmjs.com/package/@argossecops/argos-sdk',
  },
  {
    language: 'Python',
    repo: 'argus-py',
    repoUrl: 'https://github.com/Argos-Security/argus-py',
    runtime: 'FastAPI, Starlette, Flask, Django',
    shortRuntime: 'FastAPI, Flask, Django',
    cardRuntime: 'FastAPI, Django',
    registryStatus: 'PyPI 1.3.0',
    published: true,
    packageUrl: 'https://pypi.org/project/argos-python/',
  },
  {
    language: 'Ruby',
    repo: 'argos-ruby',
    repoUrl: 'https://github.com/Argos-Security/argos-ruby',
    runtime: 'Rack (Rails, Sinatra, Hanami, Roda, Cuba, Grape)',
    shortRuntime: 'Rack, Rails, Sinatra',
    cardRuntime: 'Rack, Rails',
    registryStatus: 'RubyGems 1.0.0',
    published: true,
    packageUrl: 'https://rubygems.org/gems/argos-sdk',
  },
  {
    language: 'Rust',
    repo: 'argos-rs',
    repoUrl: 'https://github.com/Argos-Security/argos-rs',
    runtime: 'Actix-web, Axum, Rocket, Warp, Tide, Loco, Poem, Salvo',
    shortRuntime: 'Actix-web, Axum, Rocket',
    cardRuntime: 'Actix-web, Axum',
    registryStatus: 'crates.io 1.0.0',
    published: true,
    packageUrl: 'https://crates.io/crates/argossecops-sdk',
  },
  {
    language: 'PHP',
    repo: 'argus-php',
    repoUrl: 'https://github.com/Argos-Security/argus-php',
    runtime: 'Laravel, WordPress, plain PHP',
    shortRuntime: 'Laravel, WordPress',
    cardRuntime: 'Laravel, WP, PHP',
    registryStatus: 'Packagist 1.2.1',
    published: true,
    packageUrl: 'https://packagist.org/packages/argossecops/argos-sdk',
  },
  {
    language: 'Dart',
    repo: 'argos-dart',
    repoUrl: 'https://github.com/Argos-Security/argos-dart',
    runtime: 'Shelf, Dart Frog, Conduit, Alfred, Serverpod, Firebase Functions',
    shortRuntime: 'Shelf, Dart Frog, Serverpod',
    cardRuntime: 'Shelf, Dart Frog',
    registryStatus: 'pub.dev 1.0.0',
    published: true,
    packageUrl: 'https://pub.dev/packages/argos_sdk',
  },
  {
    language: 'Java',
    repo: 'argos-java',
    repoUrl: 'https://github.com/Argos-Security/argos-java',
    runtime: 'Servlet, Spring WebMVC',
    shortRuntime: 'Servlet, Spring WebMVC',
    cardRuntime: 'Servlet, Spring',
    registryStatus: 'v1.1.0 (tag-pending)',
    published: false,
  },
  {
    language: 'C#',
    repo: 'argos-CSharp',
    repoUrl: 'https://github.com/Argos-Security/argos-CSharp',
    runtime: 'ASP.NET Core, Azure Functions, ASP.NET Web API',
    shortRuntime: 'ASP.NET Core, Azure Fn',
    cardRuntime: 'ASP.NET Core',
    registryStatus: 'v1.1.0 (tag-pending)',
    published: false,
  },
] as const;

export const PUBLISHED_PACKAGES: readonly PublishedPackageRow[] = [
  // Personal Sifr-Dev packages (14 live verified)
  {
    name: '@sifr-dev/loom',
    version: '1.1.0',
    registry: 'npm',
    language: 'TypeScript',
    scope: 'Sifr-Dev',
    summary: 'SDK turning public GitHub repositories into deterministic typed snapshots and site records.',
    url: 'https://www.npmjs.com/package/@sifr-dev/loom',
  },
  {
    name: '@sifr-dev/assay',
    version: '0.1.0',
    registry: 'npm',
    language: 'TypeScript',
    scope: 'Sifr-Dev',
    summary: 'CLI browser check suite for accessibility, links, layout, performance, and API contracts.',
    url: 'https://www.npmjs.com/package/@sifr-dev/assay',
  },
  {
    name: '@sifr-dev/stele',
    version: '0.1.0',
    registry: 'npm',
    language: 'TypeScript',
    scope: 'Sifr-Dev',
    summary: 'Docs-as-code static site builder enforcing link, anchor, and OpenAPI route checks.',
    url: 'https://www.npmjs.com/package/@sifr-dev/stele',
  },
  {
    name: 'tachyon-fetch',
    version: '0.7.3',
    registry: 'crates.io',
    language: 'Rust',
    scope: 'Sifr-Dev',
    summary: 'Cockpit-style Linux system fetch reading /proc, /sys, DMI, and hwmon in one pass.',
    url: 'https://crates.io/crates/tachyon-fetch',
  },
  {
    name: 'hunkdiff',
    version: '0.1.2',
    registry: 'crates.io',
    language: 'Rust',
    scope: 'Sifr-Dev',
    summary: 'Zero-dependency byte-preserving unified line diff with deterministic hunks and diff -u exit codes.',
    url: 'https://crates.io/crates/hunkdiff',
  },
  {
    name: 'obverse',
    version: '0.1.0',
    registry: 'crates.io',
    language: 'Rust',
    scope: 'Sifr-Dev',
    summary: 'Linux build-script cache-contract verifier auditing Cargo rerun-if-changed directives.',
    url: 'https://crates.io/crates/obverse',
  },
  {
    name: 'github.com/Sifr-Dev/Flux',
    version: 'v1.0.0',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Sifr-Dev',
    summary: 'Single-node event streaming broker speaking a Kafka wire protocol subset with segmented log.',
    url: 'https://pkg.go.dev/github.com/Sifr-Dev/Flux',
  },
  {
    name: 'github.com/Sifr-Dev/Lithos',
    version: 'v0.2.1',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Sifr-Dev',
    summary: 'BSON document database with CRC-checked WAL, ordered indexes, and MongoDB OP_MSG server.',
    url: 'https://pkg.go.dev/github.com/Sifr-Dev/Lithos',
  },
  {
    name: 'github.com/Sifr-Dev/Gravity',
    version: 'v0.2.0',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Sifr-Dev',
    summary: 'Kubernetes operator for Prometheus-gated canary rollouts and automatic rollback.',
    url: 'https://pkg.go.dev/github.com/Sifr-Dev/Gravity',
  },
  {
    name: 'github.com/Sifr-Dev/redwire',
    version: 'v0.1.1',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Sifr-Dev',
    summary: 'Bounded RESP2 key-value server with hard memory/key limits and checksummed snapshots.',
    url: 'https://pkg.go.dev/github.com/Sifr-Dev/redwire',
  },
  {
    name: 'github.com/Sifr-Dev/procstatd',
    version: 'v0.1.0',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Sifr-Dev',
    summary: 'Foreground Linux /proc CPU, memory, process, and uptime telemetry HTTP service.',
    url: 'https://pkg.go.dev/github.com/Sifr-Dev/procstatd',
  },
  {
    name: 'github.com/Sifr-Dev/lockstep',
    version: 'v0.1.0',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Sifr-Dev',
    summary: 'Concurrency-safe in-memory task manager serving an interactive TUI and JSON HTTP API.',
    url: 'https://pkg.go.dev/github.com/Sifr-Dev/lockstep',
  },
  {
    name: 'github.com/Sifr-Dev/Aegis',
    version: 'v0.1.0',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Sifr-Dev',
    summary: 'REST API with purpose-bound JWTs, single-use refresh rotation, and admin oversight.',
    url: 'https://pkg.go.dev/github.com/Sifr-Dev/Aegis',
  },
  {
    name: 'railtracks',
    version: '0.1.0',
    registry: 'RubyGems',
    language: 'Ruby',
    scope: 'Sifr-Dev',
    summary: 'Rails engine for retention planning and HMAC-signed append-only erasure evidence.',
    url: 'https://rubygems.org/gems/railtracks',
  },
  // Argos-Security published SDKs (7 live verified; Java and C# tag-pending)
  {
    name: 'github.com/Argos-Security/argus-go',
    version: 'v1.1.0',
    registry: 'pkg.go.dev',
    language: 'Go',
    scope: 'Argos-Security',
    summary: 'Argos security middleware SDK for Gin, Echo, Fiber, Chi, and net/http.',
    url: 'https://pkg.go.dev/github.com/Argos-Security/argus-go',
  },
  {
    name: '@argossecops/argos-sdk',
    version: '1.2.1',
    registry: 'npm',
    language: 'TypeScript',
    scope: 'Argos-Security',
    summary: 'Argos security telemetry SDK for Express, Fastify, Koa, Next.js, and Supabase.',
    url: 'https://www.npmjs.com/package/@argossecops/argos-sdk',
  },
  {
    name: 'argos-python',
    version: '1.3.0',
    registry: 'PyPI',
    language: 'Python',
    scope: 'Argos-Security',
    summary: 'Argos security telemetry SDK for FastAPI, Starlette, Flask, and Django.',
    url: 'https://pypi.org/project/argos-python/',
  },
  {
    name: 'argos-sdk',
    version: '1.0.0',
    registry: 'RubyGems',
    language: 'Ruby',
    scope: 'Argos-Security',
    summary: 'Argos Rack security middleware for Rails, Sinatra, Hanami, Roda, Cuba, and Grape.',
    url: 'https://rubygems.org/gems/argos-sdk',
  },
  {
    name: 'argossecops-sdk',
    version: '1.0.0',
    registry: 'crates.io',
    language: 'Rust',
    scope: 'Argos-Security',
    summary: 'Argos security SDK for Actix-web, Axum, Rocket, Warp, Tide, Loco, Poem, and Salvo.',
    url: 'https://crates.io/crates/argossecops-sdk',
  },
  {
    name: 'argossecops/argos-sdk',
    version: '1.2.1',
    registry: 'Packagist',
    language: 'PHP',
    scope: 'Argos-Security',
    summary: 'Argos security telemetry SDK for Laravel, WordPress, and plain PHP.',
    url: 'https://packagist.org/packages/argossecops/argos-sdk',
  },
  {
    name: 'argos_sdk',
    version: '1.0.0',
    registry: 'pub.dev',
    language: 'Dart',
    scope: 'Argos-Security',
    summary: 'Argos security SDK for Shelf, Dart Frog, Conduit, Alfred, Serverpod, and Firebase Functions.',
    url: 'https://pub.dev/packages/argos_sdk',
  },
] as const;

export const EPSDELTA_TOTALS = {
  realSosdQueries: 28000576,
  realSosdQueriesShort: '28M+',
  realSosdFailures: 0,
  syntheticQueries: 35067327,
  correctnessLog: 'correctness_test.log',
  pages: 23,
} as const;

export const EPSDELTA_SOSD: readonly EpsDeltaDatasetRow[] = [
  {
    dataset: 'books',
    label: 'books',
    binarySearchNs: 421.9,
    bPlusTreeNs: 701.8,
    rmiNs: 351.9,
    pgmNs: 232.1,
    bestMethod: 'PGM',
    breakEvenQueries: 2226512,
  },
  {
    dataset: 'fb',
    label: 'fb',
    binarySearchNs: 420.7,
    bPlusTreeNs: 702.6,
    rmiNs: 550.5,
    pgmNs: 320.0,
    bestMethod: 'PGM',
    breakEvenQueries: 5911449,
  },
  {
    dataset: 'osm',
    label: 'osm',
    binarySearchNs: 436.7,
    bPlusTreeNs: 702.8,
    rmiNs: 565.6,
    pgmNs: 314.8,
    bestMethod: 'PGM',
    breakEvenQueries: 4664403,
  },
  {
    dataset: 'wiki',
    label: 'wiki',
    binarySearchNs: 386.6,
    bPlusTreeNs: 845.0,
    rmiNs: 298.8,
    pgmNs: 321.5,
    bestMethod: 'RMI',
    breakEvenQueries: 4033407,
  },
] as const;

export const SYSTEMS: readonly SystemEntry[] = [
  {
    slug: 'sifr-engine',
    index: '01',
    name: 'SIFR-ENGINE',
    subtitle: 'MXFP4 + INT8-row 95B MoE CUDA Inference Engine',
    category: 'GPU Inference',
    stack: ['CUDA C++ (sm_89)', 'MXFP4 / INT8-row', 'VRAM Expert Streaming'],
    featured: true,
    headlineMetric: '54.75 tok/s',
    headlineLabel: 'Gate B (1024 tok, 7740 MiB) | 43/43 kernels PASS',
    summary:
      'Single-file MXFP4 + INT8-row quantization and VRAM-streaming CUDA inference engine for 95B-parameter MoE models (mistral5_nano_v78_lossless_mxfp4_i8row.sifr, 54.009 GB, 4.5386 bpw) on consumer 8 GB GPUs.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Sifr-Dev/sifr-engine' },
      { label: 'HF Weights', href: 'https://huggingface.co/Sifr-Dev/sifr-mistral5-nano-95b' },
    ],
    metrics: [
      { label: 'Model Artifact', value: '54.009 GB', detail: '4.5386 bpw single-file .sifr' },
      { label: 'Gate 1 Kernels', value: '43/43 PASS', detail: '0 wrong GEMVs, 1020 neg control' },
      { label: 'Gate B Parity', value: 'max_abs = 0.0', detail: 'at 64, 512, and 2048 tokens' },
      { label: 'WikiText-2 PPL', value: '9.0936', detail: 'vs 8.6864 baseline (95.31% retention)' },
    ],
    artifacts: [
      { label: 'Download CSV', href: '/data/sifr-engine-benchmarks.csv', kind: 'csv' },
      { label: 'Download SVG', href: '/data/sifr-engine-architecture.svg', kind: 'svg' },
    ],
  },
  {
    slug: 'phantom',
    index: '02',
    name: 'Phantom',
    subtitle: 'GPU-Native Wayland GUI Toolkit in Zig 0.17.1',
    category: 'Bare-Metal Graphics',
    stack: ['Zig 0.17.1', 'Vulkan WSI', 'Wayland / wl_shm'],
    featured: true,
    headlineMetric: '0.72 ms/frame',
    headlineLabel: 'Vulkan WSI CPU time | 10.1 MB RSS | 208/208 tests',
    summary:
      'GPU-native Wayland GUI toolkit written from scratch in Zig 0.17.1 (23,616 LOC, 208/208 tests passing) with zero runtime dependencies beyond libc and libm.',
    links: [
      { label: 'GitHub (v0.3.0-rc.2)', href: 'https://github.com/Sifr-Dev/Phantom' },
    ],
    metrics: [
      { label: 'Vulkan WSI CPU', value: '0.72 ms', detail: '45.8 us GPU p50' },
      { label: 'Peak RSS (wl_shm)', value: '10.1 MB', detail: '32.3 ms spawn-to-first-frame' },
      { label: 'Codebase Size', value: '23,616 LOC', detail: 'Zig 0.17.1, libc + libm only' },
      { label: 'Test Suite', value: '208/208', detail: 'Verified on v0.3.0-rc.2' },
    ],
    artifacts: [
      { label: 'Download CSV', href: '/data/phantom-benchmarks.csv', kind: 'csv' },
      { label: 'Download SVG', href: '/data/phantom-benchmarks.svg', kind: 'svg' },
    ],
  },
  {
    slug: 'argos',
    index: '03',
    name: 'Argos Security',
    subtitle: 'Go/Kafka WAF & Security Middleware Platform + 9 Client SDKs',
    category: 'Security Infrastructure',
    stack: ['Go / Kafka', '9 Client SDKs', 'CLI & Dashboard'],
    featured: true,
    headlineMetric: '9 Client SDKs',
    headlineLabel: 'Go/Kafka WAF backend | 7 live registries | CLI, CI/CD & dashboard',
    summary:
      'Co-founder, CPO & Head Engineer. Go/Kafka microservices security middleware / WAF platform with sync/async ALLOW/BLOCK verdicts, 9 client SDKs (7 live on public registries; Java and C# tag-pending), CLI integrations, hermetic CI/CD testing, and control dashboard.',
    links: [
      { label: 'Website', href: 'https://argossecops.com' },
      { label: 'GitHub Org', href: 'https://github.com/Argos-Security' },
    ],
    metrics: [
      { label: 'Backend Core', value: 'Go + Kafka', detail: 'Sync/async ALLOW/BLOCK, v2 contracts, circuit breakers' },
      { label: 'Language SDKs', value: '9 runtimes', detail: '7 live registries + Java/C# v1.1.0 tag-pending' },
      { label: 'Tooling & CI', value: 'CLI + E2E CI', detail: 'Multi-framework onboarding & hermetic test matrix' },
      { label: 'Product Surface', value: 'Brand + UI', detail: 'Full brand identity and control dashboard' },
    ],
    artifacts: [
      { label: 'Download SVG', href: '/data/argos-architecture.svg', kind: 'svg' },
    ],
  },
  {
    slug: 'axion',
    index: '04',
    name: 'Axion',
    subtitle: 'Zero-Dependency C++20 Transformer Inference Engine',
    category: 'Inference Tooling',
    stack: ['C++20', 'CUDA C++', 'FP32 / FP16 / INT8'],
    featured: true,
    headlineMetric: '100% parity',
    headlineLabel: '1,024 held-out sequences | FP32 / FP16 / INT8 on CPU & CUDA',
    summary:
      'Zero-dependency C++20 transformer inference engine with scalar CPU reference kernels and hand-written CUDA kernels, dual-stored fp32/int8 AXN1 checkpoints, and per-layer quantization error accounting.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Sifr-Dev/Axion' },
      { label: 'Cairn Registry', href: '/systems/cairn' },
    ],
    metrics: [
      { label: 'Dependencies', value: 'Zero external', detail: 'No BLAS, no OpenMP on CPU path' },
      { label: 'Weight Paths', value: 'FP32 / FP16 / INT8', detail: 'Asymmetric per-output-channel INT8' },
      { label: 'Checkpoint Format', value: 'AXN1', detail: 'Single-file JSON header + binary blob' },
      { label: 'Reference Model', value: '342,048 params', detail: '100% exact-copy on 1,024 sequences' },
    ],
  },
  {
    slug: 'cairn',
    index: '05',
    name: 'Cairn',
    subtitle: 'Tamper-Evident Artifact Provenance Registry',
    category: 'Systems Tooling',
    stack: ['Java 27', 'ML-DSA-65 (FIPS 204)', 'Ed25519 (RFC 8032)'],
    featured: false,
    headlineMetric: 'ML-DSA-65 + Ed25519',
    headlineLabel: 'Hybrid post-quantum signatures | v0.1.2',
    summary:
      'Tamper-evident artifact provenance registry with write-once cairns, hash-chained attestations, hybrid FIPS 204 ML-DSA-65 and RFC 8032 Ed25519 signatures, and externally signed checkpoints.',
    links: [
      { label: 'GitHub (v0.1.2)', href: 'https://github.com/Sifr-Dev/Cairn' },
    ],
    metrics: [
      { label: 'Release', value: 'v0.1.2', detail: 'JDK 27, Maven 3.10' },
      { label: 'Signatures', value: 'Hybrid PQ', detail: 'FIPS 204 ML-DSA-65 + RFC 8032 Ed25519' },
      { label: 'Integrity Model', value: 'Hash-chained', detail: 'Byte-level recomputation per link' },
      { label: 'Digest', value: 'SHA-256 / SHA-512', detail: 'Domain-separated canonical statements' },
    ],
    artifacts: [
      { label: 'Download SVG', href: '/data/cairn-architecture.svg', kind: 'svg' },
    ],
  },
] as const;

export const RESEARCH_PAPERS: readonly ResearchPaper[] = [
  {
    id: 'ternary-collapse',
    index: '01',
    title: 'Ternary Collapse: Exact Combinatorial Telemetry of 1.58-Bit Quantization-Aware Training',
    shortTitle: 'Ternary Collapse',
    author: 'Mohamed Abdullah Salahi',
    date: 'Dec 2026',
    venueStatus: 'Published on Zenodo; arXiv cs.LG endorsement pending',
    doi: '10.5281/zenodo.25629950',
    doiUrl: 'https://doi.org/10.5281/zenodo.25629950',
    repoUrl: 'https://github.com/Sifr-Dev/ternary-collapse',
    pages: '19 pages',
    abstract:
      'Solo-authored empirical study of 1.58-bit ternary quantization-aware training (weights in {-1, 0, +1}) comparing dense four-layer BitLinear MLPs and 3x3 BitConv2d VGG-11 networks on CIFAR-10 and Fashion-MNIST across six arms and five seeds (60 runs). Measures exact 3^9 filter-pattern occupancy against a matched-sparsity i.i.d. null, D4 dihedral orbit canonicalization, spectral and Hessian probes, and packed-ternary Triton kernels.',
    keyReceipts: [
      'Sole author: Mohamed Abdullah Salahi (Zenodo DOI 10.5281/zenodo.25629950)',
      '60 runs across six training arms and five seeds on CIFAR-10 and Fashion-MNIST',
      'Exact 3^9 filter-pattern occupancy and D4 orbit canonicalization computed from saved checkpoints',
      'Packed-ternary Triton kernel benchmarks and reproducible per-claim scoreboard receipts',
    ],
    bibtex: `@misc{salahi2026ternarycollapse,
  author       = {Mohamed Abdullah Salahi},
  title        = {Ternary Collapse: Exact Combinatorial Telemetry of 1.58-Bit Quantization-Aware Training},
  year         = {2026},
  month        = {dec},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25629950},
  url          = {https://doi.org/10.5281/zenodo.25629950}
}`,
  },
  {
    id: 'epsdelta',
    index: '02',
    title: 'EpsDelta: Empirical Evaluation of Learned Indexes Under Realistic Workloads',
    shortTitle: 'EpsDelta',
    author: 'Mohamed Abdullah Salahi',
    date: 'Dec 2026',
    venueStatus: 'Published on Zenodo (23-page preprint); arXiv cs.DB / cs.DS endorsement pending',
    doi: '10.5281/zenodo.25631824',
    doiUrl: 'https://doi.org/10.5281/zenodo.25631824',
    repoUrl: 'https://github.com/Sifr-Dev/epsdelta',
    pages: '23 pages',
    abstract:
      'Solo-authored empirical systems evaluation of learned indexes (RMI and PGM) against branchless Binary Search and B+ Trees across four real SOSD key distributions (books, fb, osm, wiki) and synthetic workloads. Quantifies held-out median query latency, build-time amortization, and exact break-even query volumes across 28,000,576 real SOSD queries with zero correctness failures.',
    keyReceipts: [
      '28,000,576 (28M+) real SOSD queries with 0 failures (correctness_test.log) plus 35,067,327 synthetic queries',
      'PGM leads held-out existing-query medians on books (232.1 ns), fb (320.0 ns), and osm (314.8 ns); RMI leads wiki (298.8 ns)',
      'Break-even query volumes: 2,226,512 (books), 5,911,449 (fb), 4,664,403 (osm), 4,033,407 (wiki)',
      'Sole author: Mohamed Abdullah Salahi (Zenodo DOI 10.5281/zenodo.25631824, 23-page preprint)',
    ],
    bibtex: `@misc{salahi2026epsdelta,
  author       = {Mohamed Abdullah Salahi},
  title        = {EpsDelta: Empirical Evaluation of Learned Indexes Under Realistic Workloads},
  year         = {2026},
  month        = {dec},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25631824},
  url          = {https://doi.org/10.5281/zenodo.25631824}
}`,
  },
] as const;

export const UPSTREAM_PRS: readonly UpstreamPR[] = [
  // MERGED (6)
  {
    id: 'mistralai/mistral-common#587',
    repo: 'mistralai/mistral-common',
    number: 587,
    url: 'https://github.com/mistralai/mistral-common/pull/587',
    status: 'MERGED',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Reject open ThinkChunk in flat OpenAI reasoning formats',
    receipt: 'Merged into mistral-common message validation path',
    area: 'Tokenizer / Protocol',
  },
  {
    id: 'devteapot/ds4#15',
    repo: 'devteapot/ds4',
    number: 15,
    url: 'https://github.com/devteapot/ds4/pull/15',
    status: 'MERGED',
    track: 'AI / KERNELS',
    date: '2026-12-18',
    title: 'Optimize Mistral 5 CUDA kernels and MTP decode path',
    receipt: 'MTP decode speedup 34.0 -> 41.2 t/s (~+21%)',
    area: 'CUDA Kernels',
  },
  {
    id: 'RubenTorney/Strata#43',
    repo: 'RubenTorney/Strata',
    number: 43,
    url: 'https://github.com/RubenTorney/Strata/pull/43',
    status: 'MERGED',
    track: 'AI / KERNELS',
    date: '2026-12-18',
    title: 'Zero-barrier warp-vectorized GDP recurrence and prefill gated RMSNorm',
    receipt: '0.710 ms on RTX 3090, 36/36 tests passing',
    area: 'CUDA Kernels',
  },
  {
    id: 'samsaraserenade/atmos-desktop#9',
    repo: 'samsaraserenade/atmos-desktop',
    number: 9,
    url: 'https://github.com/samsaraserenade/atmos-desktop/pull/9',
    status: 'MERGED',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-26',
    title: 'Persist developer folders across restarts and model taskbar popups',
    receipt: 'Merged settings persistence and fake session harness',
    area: 'Desktop Runtime',
  },
  {
    id: 'samsaraserenade/atmos-desktop#8',
    repo: 'samsaraserenade/atmos-desktop',
    number: 8,
    url: 'https://github.com/samsaraserenade/atmos-desktop/pull/8',
    status: 'MERGED',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-26',
    title: 'Complete atmos.notifications.show() and onClick in session runtime',
    receipt: 'Merged notification API dispatch and click handler',
    area: 'Desktop Runtime',
  },
  {
    id: 'Argos-Security/argos-ruby#7',
    repo: 'Argos-Security/argos-ruby',
    number: 7,
    url: 'https://github.com/Argos-Security/argos-ruby/pull/7',
    status: 'MERGED',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-17',
    title: 'Hardening pass and automated CI verification',
    receipt: 'Merged security middleware hardening and CI checks',
    area: 'Security SDK',
  },
  // OPEN: AI / KERNELS (26)
  {
    id: 'PrimeIntellect-ai/prime#1375',
    repo: 'PrimeIntellect-ai/prime',
    number: 1375,
    url: 'https://github.com/PrimeIntellect-ai/prime/pull/1375',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-27',
    title: 'Probe sandbox readiness without assuming a guest shell',
    receipt: 'Direct readiness probe for shell-less container images',
    area: 'RL Infrastructure',
  },
  {
    id: 'PrimeIntellect-ai/prime-kernels#31',
    repo: 'PrimeIntellect-ai/prime-kernels',
    number: 31,
    url: 'https://github.com/PrimeIntellect-ai/prime-kernels/pull/31',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-27',
    title: 'Reject empty batch and zero query heads in indexed_attention validation',
    receipt: 'Prevents invalid kernel launch shapes on degenerate inputs',
    area: 'CUDA Kernels',
  },
  {
    id: 'PrimeIntellect-ai/verifiers#3604',
    repo: 'PrimeIntellect-ai/verifiers',
    number: 3604,
    url: 'https://github.com/PrimeIntellect-ai/verifiers/pull/3604',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-27',
    title: 'Send ACP shutdown on cancel so close metadata reaches the trace',
    receipt: 'Preserves cancellation trace metadata in ACP harness',
    area: 'RL Harnesses',
  },
  {
    id: 'PrimeIntellect-ai/verifiers#3603',
    repo: 'PrimeIntellect-ai/verifiers',
    number: 3603,
    url: 'https://github.com/PrimeIntellect-ai/verifiers/pull/3603',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-27',
    title: 'Keep a leading judge verdict over explanation words in v1/score',
    receipt: 'Fixes judge parser precedence on verbose explanations',
    area: 'RL Evals',
  },
  {
    id: 'PrimeIntellect-ai/nano-rlm#280',
    repo: 'PrimeIntellect-ai/nano-rlm',
    number: 280,
    url: 'https://github.com/PrimeIntellect-ai/nano-rlm/pull/280',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-27',
    title: 'Truncate tool output cleanly when the budget is one byte',
    receipt: 'Handles edge-case 1-byte output budget without overflow',
    area: 'RL Training',
  },
  {
    id: 'PrimeIntellect-ai/nano-rlm#279',
    repo: 'PrimeIntellect-ai/nano-rlm',
    number: 279,
    url: 'https://github.com/PrimeIntellect-ai/nano-rlm/pull/279',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-27',
    title: 'Drop tool calls from a reply logged on a spent token budget',
    receipt: 'Prevents dangling tool invocations after budget exhaustion',
    area: 'RL Training',
  },
  {
    id: 'google-deepmind/gbench#243',
    repo: 'google-deepmind/gbench',
    number: 243,
    url: 'https://github.com/google-deepmind/gbench/pull/243',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-27',
    title: 'Count each SpecDec result once in web progress tracking',
    receipt: 'Eliminates double-counting in speculative decode benchmarks',
    area: 'LLM Benchmarks',
  },
  {
    id: 'PrimeIntellect-ai/renderers#287',
    repo: 'PrimeIntellect-ai/renderers',
    number: 287,
    url: 'https://github.com/PrimeIntellect-ai/renderers/pull/287',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-22',
    title: 'Keep a turn a stop token closed inside open reasoning',
    receipt: 'Preserves stop-token turn boundary in bridge renderer',
    area: 'Chat Templates',
  },
  {
    id: 'Liquid4All/antidoom#4',
    repo: 'Liquid4All/antidoom',
    number: 4,
    url: 'https://github.com/Liquid4All/antidoom/pull/4',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-22',
    title: 'Count exact copies in find_inner_repetition',
    receipt: 'Fixes repetition count boundary in decode guard',
    area: 'Decoding',
  },
  {
    id: 'flashinfer-ai/flashinfer#11169',
    repo: 'flashinfer-ai/flashinfer',
    number: 11169,
    url: 'https://github.com/flashinfer-ai/flashinfer/pull/11169',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Handle empty batch and widen AIR top-p row offsets',
    receipt: 'Verified on sm_89 / RTX 4060',
    area: 'CUDA Sampling',
  },
  {
    id: 'PrimeIntellect-ai/verifiers#3554',
    repo: 'PrimeIntellect-ai/verifiers',
    number: 3554,
    url: 'https://github.com/PrimeIntellect-ai/verifiers/pull/3554',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Keep background job pipes open after chat program exits',
    receipt: 'Fixes background subprocess pipe teardown in v1 harnesses',
    area: 'RL Harnesses',
  },
  {
    id: 'sgl-project/sglang#60198',
    repo: 'sgl-project/sglang',
    number: 60198,
    url: 'https://github.com/sgl-project/sglang/pull/60198',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Skip completed peers when a disaggregated staging chunk retries',
    receipt: 'Prevents redundant peer transfers on chunk retry',
    area: 'Disaggregated Serving',
  },
  {
    id: 'pytorch/torchtitan#6937',
    repo: 'pytorch/torchtitan',
    number: 6937,
    url: 'https://github.com/pytorch/torchtitan/pull/6937',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Replicate DeepSeek-V4 hash routing table across DP ranks',
    receipt: 'Data-parallel routing table consistency across ranks',
    area: 'Distributed Training',
  },
  {
    id: 'bitsandbytes-foundation/bitsandbytes#2220',
    repo: 'bitsandbytes-foundation/bitsandbytes',
    number: 2220,
    url: 'https://github.com/bitsandbytes-foundation/bitsandbytes/pull/2220',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Round 4-bit quantization thresholds down to float32',
    receipt: 'Eliminates float64/float32 threshold boundary drift',
    area: 'Quantization',
  },
  {
    id: 'bitsandbytes-foundation/bitsandbytes#2219',
    repo: 'bitsandbytes-foundation/bitsandbytes',
    number: 2219,
    url: 'https://github.com/bitsandbytes-foundation/bitsandbytes/pull/2219',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Avoid sign flips from negative double-quantized absmax',
    receipt: 'Clamps absmax domain before double quantization',
    area: 'Quantization',
  },
  {
    id: 'linkedin/Liger-Kernel#1896',
    repo: 'linkedin/Liger-Kernel',
    number: 1896,
    url: 'https://github.com/linkedin/Liger-Kernel/pull/1896',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Accept 2-D inputs in group_norm and fix extra_repr',
    receipt: 'Matches PyTorch GroupNorm 2-D tensor contract',
    area: 'Triton Kernels',
  },
  {
    id: 'OpenRLHF/OpenRLHF#1523',
    repo: 'OpenRLHF/OpenRLHF',
    number: 1523,
    url: 'https://github.com/OpenRLHF/OpenRLHF/pull/1523',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Block non-ASCII identifier code execution in math grading',
    receipt: 'Hardens reward verifier against Unicode identifier bypass',
    area: 'RLHF Security',
  },
  {
    id: 'mosaicml/streaming#1008',
    repo: 'mosaicml/streaming',
    number: 1008,
    url: 'https://github.com/mosaicml/streaming/pull/1008',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-21',
    title: 'Use unique temporary files for shard decompression',
    receipt: 'Prevents concurrent worker race during shard unpack',
    area: 'Data Pipeline',
  },
  {
    id: 'ggml-org/llama.cpp#35124',
    repo: 'ggml-org/llama.cpp',
    number: 35124,
    url: 'https://github.com/ggml-org/llama.cpp/pull/35124',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-18',
    title: 'Vectorize gated_delta_net_cuda loads and stores',
    receipt: 'Vectorized memory transactions in CUDA gated delta net',
    area: 'CUDA Kernels',
  },
  {
    id: 'fla-org/flash-linear-attention#2204',
    repo: 'fla-org/flash-linear-attention',
    number: 2204,
    url: 'https://github.com/fla-org/flash-linear-attention/pull/2204',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-18',
    title: 'Add native fused_recurrent_gated_delta_product Triton kernel',
    receipt: 'Fused recurrent Triton kernel for gated delta product',
    area: 'Triton Kernels',
  },
  {
    id: 'sgl-project/sglang#59418',
    repo: 'sgl-project/sglang',
    number: 59418,
    url: 'https://github.com/sgl-project/sglang/pull/59418',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-18',
    title: 'Add Triton GDP backend for SM80/SM89/SM120 and ROCm',
    receipt: 'Portable Triton gated delta product path across GPU gens',
    area: 'Triton Kernels',
  },
  {
    id: 'vllm-project/vllm#75396',
    repo: 'vllm-project/vllm',
    number: 75396,
    url: 'https://github.com/vllm-project/vllm/pull/75396',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-18',
    title: 'Emit BlockRemoved only when a cache hash is fully evicted',
    receipt: 'Fixes KV prefix cache eviction accounting events',
    area: 'Serving Engine',
  },
  {
    id: 'antirez/ds4#1427',
    repo: 'antirez/ds4',
    number: 1427,
    url: 'https://github.com/antirez/ds4/pull/1427',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-18',
    title: 'Coalesce Mistral 5 CUDA GDP scan and vectorize gated RMS write',
    receipt: 'Coalesced warp memory access in CUDA decode kernels',
    area: 'CUDA Kernels',
  },
  {
    id: 'vllm-project/vllm#75253',
    repo: 'vllm-project/vllm',
    number: 75253,
    url: 'https://github.com/vllm-project/vllm/pull/75253',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-17',
    title: 'Make multi-pool prefix cache reset atomic and deduplicate AllBlocksCleared events',
    receipt: 'Atomic multi-pool KV prefix cache reset semantics',
    area: 'Serving Engine',
  },
  {
    id: 'mistral/Mistral5-NemoChonk-Preview#16',
    repo: 'mistral/Mistral5-NemoChonk-Preview',
    number: 16,
    url: 'https://github.com/mistral/Mistral5-NemoChonk-Preview/pull/16',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-17',
    title: 'Enable SM80/SM89 via Marlin/Humming and E4M3FN bitwise emulation',
    receipt: 'Extends Mistral 5 preview execution to Ampere and Ada GPUs',
    area: 'CUDA Kernels',
  },
  {
    id: 'mistral/Mistral5-NemoChonk-Preview#15',
    repo: 'mistral/Mistral5-NemoChonk-Preview',
    number: 15,
    url: 'https://github.com/mistral/Mistral5-NemoChonk-Preview/pull/15',
    status: 'OPEN',
    track: 'AI / KERNELS',
    date: '2026-12-17',
    title: 'Fuse Gated DeltaProduct Householder decode in Triton',
    receipt: 'Fused Triton Householder decode path for Gated DeltaProduct',
    area: 'Triton Kernels',
  },
  // OPEN: BACKEND / DEVTOOLS (6)
  {
    id: 'samsaraserenade/atmos-desktop#11',
    repo: 'samsaraserenade/atmos-desktop',
    number: 11,
    url: 'https://github.com/samsaraserenade/atmos-desktop/pull/11',
    status: 'OPEN',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-28',
    title: 'Sleep idle extension frames for background frames and hidden panels',
    receipt: 'Reduces idle CPU/GPU wakeups in hidden webview panels',
    area: 'Desktop Runtime',
  },
  {
    id: 'google-deepmind/amplio#25',
    repo: 'google-deepmind/amplio',
    number: 25,
    url: 'https://github.com/google-deepmind/amplio/pull/25',
    status: 'OPEN',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-27',
    title: 'Reject path-traversal run IDs on artifact HTTP routes',
    receipt: 'Fixes directory traversal boundary in Go artifact server',
    area: 'Backend Security',
  },
  {
    id: 'astral-sh/ruff#31983',
    repo: 'astral-sh/ruff',
    number: 31983,
    url: 'https://github.com/astral-sh/ruff/pull/31983',
    status: 'OPEN',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-17',
    title: 'Preserve nested f-string quotes invalid before Python 3.12',
    receipt: 'Fixes Python <3.12 quote compatibility in Rust linter/formatter',
    area: 'Compiler / Linter',
  },
  {
    id: 'PostHog/posthog#150477',
    repo: 'PostHog/posthog',
    number: 150477,
    url: 'https://github.com/PostHog/posthog/pull/150477',
    status: 'OPEN',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-17',
    title: 'Handle follow-ups after a research workflow closes',
    receipt: 'Fixes post-close task workflow state transition',
    area: 'Backend Workflows',
  },
  {
    id: 'supabase/supabase-js#3088',
    repo: 'supabase/supabase-js',
    number: 3088,
    url: 'https://github.com/supabase/supabase-js/pull/3088',
    status: 'OPEN',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-17',
    title: 'Bound consecutive retryable auto-refresh failures in auth client',
    receipt: 'Stops unbounded token auto-refresh retry loops',
    area: 'Auth SDK',
  },
  {
    id: 'elevenlabs/elevenlabs-js#537',
    repo: 'elevenlabs/elevenlabs-js',
    number: 537,
    url: 'https://github.com/elevenlabs/elevenlabs-js/pull/537',
    status: 'OPEN',
    track: 'BACKEND / DEVTOOLS',
    date: '2026-12-17',
    title: 'Stream multipart uploads instead of buffering streams into memory',
    receipt: 'Eliminates full-buffer memory spikes on large audio uploads',
    area: 'TypeScript SDK',
  },
] as const;

export function getSystemBySlug(slug: string): SystemEntry | undefined {
  return SYSTEMS.find((s) => s.slug === slug);
}

export function getPrCounts() {
  const merged = UPSTREAM_PRS.filter((p) => p.status === 'MERGED').length;
  const open = UPSTREAM_PRS.filter((p) => p.status === 'OPEN').length;
  const ai = UPSTREAM_PRS.filter((p) => p.track === 'AI / KERNELS').length;
  const backend = UPSTREAM_PRS.filter((p) => p.track === 'BACKEND / DEVTOOLS').length;
  return { all: UPSTREAM_PRS.length, merged, open, ai, backend };
}

export function formatInt(value: number): string {
  return value.toLocaleString('en-US');
}

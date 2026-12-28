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

export interface UpstreamPR {
  readonly id: string;
  readonly repo: string;
  readonly number: number;
  readonly url: string;
  readonly status: 'MERGED' | 'OPEN';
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
  email: 'mohamed@salahi.dev',
  domain: 'https://salahi.dev',
  affiliation: 'Faculty of Artificial Intelligence, Kafrelsheikh University, Egypt',
  focus: 'GPU kernels, low-bit LLM inference engines, empirical ML systems, and bare-metal graphics',
  shortBio:
    'Systems engineer and independent ML researcher focused on CUDA inference engines, low-bit quantization, empirical data-structure benchmarking, and zero-dependency graphics toolkits.',
} as const;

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

export const ARGOS_SDKS = [
  { language: 'Go', runtime: 'net/http, Gin, Fiber, Echo', shortRuntime: 'net/http, Gin, Echo' },
  { language: 'TypeScript / Node', runtime: 'Express, Fastify, Hono, Next.js', shortRuntime: 'Express, Fastify, Hono' },
  { language: 'Python', runtime: 'FastAPI, Starlette, Django, Flask', shortRuntime: 'FastAPI, Django, Flask' },
  { language: 'Ruby', runtime: 'Rack, Rails middleware', shortRuntime: 'Rack, Rails' },
  { language: 'Rust', runtime: 'Tower, Axum, Actix-web', shortRuntime: 'Tower, Axum, Actix' },
  { language: 'PHP', runtime: 'PSR-15, Laravel, Symfony', shortRuntime: 'PSR-15, Laravel' },
  { language: 'Elixir', runtime: 'Plug, Phoenix', shortRuntime: 'Plug, Phoenix' },
  { language: 'Java', runtime: 'Servlet, Spring Web', shortRuntime: 'Servlet, Spring Web' },
  { language: 'C#', runtime: 'ASP.NET Core middleware', shortRuntime: 'ASP.NET Core' },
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
    subtitle: 'Cross-Language Backend Security Middleware Suite',
    category: 'Security Infrastructure',
    stack: ['9 Client SDKs', 'Middleware Inspection', 'Registry Verified'],
    featured: true,
    headlineMetric: '9 Client SDKs',
    headlineLabel: 'Go, TS/Node, Python, Ruby, Rust, PHP, Elixir, Java, C#',
    summary:
      'Cross-language backend security middleware suite spanning 9 client SDKs (Go, TypeScript/Node, Python, Ruby, Rust, PHP, Elixir, Java, C#) with verified package registry installs and automated test suites.',
    links: [
      { label: 'Website', href: 'https://argossecops.com' },
      { label: 'GitHub Org', href: 'https://github.com/Argos-Security' },
    ],
    metrics: [
      { label: 'Language SDKs', value: '9 runtimes', detail: 'Unified request inspection contract' },
      { label: 'Distribution', value: 'Package Registries', detail: 'Verified installs per ecosystem' },
      { label: 'Verification', value: 'Automated CI', detail: 'Cross-SDK test suites' },
      { label: 'Deployment', value: 'In-Process', detail: 'Zero-sidecar middleware boundary' },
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
  {
    id: 'mistralai/mistral-common#587',
    repo: 'mistralai/mistral-common',
    number: 587,
    url: 'https://github.com/mistralai/mistral-common/pull/587',
    status: 'MERGED',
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
    date: '2026-12-18',
    title: 'Zero-barrier warp-vectorized GDP recurrence and prefill gated RMSNorm',
    receipt: '0.710 ms on RTX 3090, 36/36 tests passing',
    area: 'CUDA Kernels',
  },
  {
    id: 'Argos-Security/argos-ruby#7',
    repo: 'Argos-Security/argos-ruby',
    number: 7,
    url: 'https://github.com/Argos-Security/argos-ruby/pull/7',
    status: 'MERGED',
    date: '2026-12-17',
    title: 'Hardening pass and automated CI verification',
    receipt: 'Merged security middleware hardening and CI checks',
    area: 'Security SDK',
  },
  {
    id: 'flashinfer-ai/flashinfer#11169',
    repo: 'flashinfer-ai/flashinfer',
    number: 11169,
    url: 'https://github.com/flashinfer-ai/flashinfer/pull/11169',
    status: 'OPEN',
    date: '2026-12-21',
    title: 'Handle empty batch and widen AIR top-p row offsets',
    receipt: 'Verified on sm_89 / RTX 4060',
    area: 'CUDA Sampling',
  },
  {
    id: 'PrimeIntellect-ai/prime#1375',
    repo: 'PrimeIntellect-ai/prime',
    number: 1375,
    url: 'https://github.com/PrimeIntellect-ai/prime/pull/1375',
    status: 'OPEN',
    date: '2026-12-27',
    title: 'Probe sandbox readiness without assuming a guest shell',
    receipt: 'Direct readiness probe for shell-less container images',
    area: 'RL Infrastructure',
  },
  {
    id: 'PrimeIntellect-ai/renderers#287',
    repo: 'PrimeIntellect-ai/renderers',
    number: 287,
    url: 'https://github.com/PrimeIntellect-ai/renderers/pull/287',
    status: 'OPEN',
    date: '2026-12-22',
    title: 'Keep a turn a stop token closed inside open reasoning',
    receipt: 'Preserves stop-token turn boundary in bridge renderer',
    area: 'Chat Templates',
  },
  {
    id: 'PrimeIntellect-ai/verifiers#3554',
    repo: 'PrimeIntellect-ai/verifiers',
    number: 3554,
    url: 'https://github.com/PrimeIntellect-ai/verifiers/pull/3554',
    status: 'OPEN',
    date: '2026-12-21',
    title: 'Keep background job pipes open after chat program exits',
    receipt: 'Fixes background subprocess pipe teardown in v1 harnesses',
    area: 'RL Harnesses',
  },
  {
    id: 'vllm-project/vllm#75253',
    repo: 'vllm-project/vllm',
    number: 75253,
    url: 'https://github.com/vllm-project/vllm/pull/75253',
    status: 'OPEN',
    date: '2026-12-17',
    title: 'Make multi-pool prefix cache reset atomic and deduplicate AllBlocksCleared events',
    receipt: 'Atomic multi-pool KV prefix cache reset semantics',
    area: 'Serving Engine',
  },
  {
    id: 'sgl-project/sglang#60198',
    repo: 'sgl-project/sglang',
    number: 60198,
    url: 'https://github.com/sgl-project/sglang/pull/60198',
    status: 'OPEN',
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
    date: '2026-12-21',
    title: 'Replicate DeepSeek-V4 hash routing table across DP ranks',
    receipt: 'Data-parallel routing table consistency across ranks',
    area: 'Distributed Training',
  },
  {
    id: 'ggml-org/llama.cpp#35124',
    repo: 'ggml-org/llama.cpp',
    number: 35124,
    url: 'https://github.com/ggml-org/llama.cpp/pull/35124',
    status: 'OPEN',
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
    date: '2026-12-18',
    title: 'Add native fused_recurrent_gated_delta_product Triton kernel',
    receipt: 'Fused recurrent Triton kernel for gated delta product',
    area: 'Triton Kernels',
  },
  {
    id: 'bitsandbytes-foundation/bitsandbytes#2220',
    repo: 'bitsandbytes-foundation/bitsandbytes',
    number: 2220,
    url: 'https://github.com/bitsandbytes-foundation/bitsandbytes/pull/2220',
    status: 'OPEN',
    date: '2026-12-21',
    title: 'Round 4-bit quantization thresholds down to float32',
    receipt: 'Eliminates float64/float32 threshold boundary drift',
    area: 'Quantization',
  },
] as const;

export function getSystemBySlug(slug: string): SystemEntry | undefined {
  return SYSTEMS.find((s) => s.slug === slug);
}

export function getPrCounts() {
  const merged = UPSTREAM_PRS.filter((p) => p.status === 'MERGED').length;
  const open = UPSTREAM_PRS.filter((p) => p.status === 'OPEN').length;
  return { all: UPSTREAM_PRS.length, merged, open };
}

export function formatInt(value: number): string {
  return value.toLocaleString('en-US');
}

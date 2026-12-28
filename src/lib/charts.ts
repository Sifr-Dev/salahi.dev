import {
  ARGOS_SDKS,
  EPSDELTA_SOSD,
  EPSDELTA_TOTALS,
  PHANTOM_BENCHMARKS,
  SIFR_GATE_TABLE,
} from '../data/receipts';

export interface ChartPalette {
  bg: string;
  bgAlt: string;
  bgCode: string;
  ink: string;
  ink2: string;
  muted: string;
  border: string;
  accent: string;
  pass: string;
}

export const INLINE_PALETTE: ChartPalette = {
  bg: 'var(--bg)',
  bgAlt: 'var(--bg-alt)',
  bgCode: 'var(--bg-code)',
  ink: 'var(--ink)',
  ink2: 'var(--ink-2)',
  muted: 'var(--ink-muted)',
  border: 'var(--border)',
  accent: 'var(--accent)',
  pass: 'var(--status-pass)',
};

export const STANDALONE_PALETTE: ChartPalette = {
  bg: '#FBFBF8',
  bgAlt: '#F5F4EF',
  bgCode: '#F1F0EB',
  ink: '#111111',
  ink2: '#404143',
  muted: '#6A6C72',
  border: '#E2E2E4',
  accent: '#2563EB',
  pass: '#16A34A',
};

const FONT_MONO = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
const FONT_SANS = "'Geist Variable', 'Geist', -apple-system, BlinkMacSystemFont, sans-serif";

export function renderSifrArchitectureSvg(standalone = false): string {
  const p = standalone ? STANDALONE_PALETTE : INLINE_PALETTE;
  const bgRect = standalone ? `<rect width="840" height="260" fill="${p.bg}"/>` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 260" role="img" aria-labelledby="sifr-arch-title sifr-arch-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="sifr-arch-title">SIFR-ENGINE VRAM-Streaming Architecture Pipeline</title>
  <desc id="sifr-arch-desc">Data path from 54.009 GB single-file MXFP4 and INT8-row disk weights through pinned host RAM to an 8 GB VRAM expert cache and sm_89 fused GEMV kernels.</desc>
  ${bgRect}
  <defs>
    <marker id="sifr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.ink2}"/>
    </marker>
    <marker id="sifr-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.accent}"/>
    </marker>
  </defs>

  <!-- Outer structural frame -->
  <rect x="0.5" y="0.5" width="839" height="259" fill="${p.bg}" stroke="${p.border}"/>

  <!-- Header strip -->
  <rect x="0.5" y="0.5" width="839" height="32" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="16" y="21" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.05em">FIG 01 / SIFR-ENGINE STREAMING PIPELINE (MISTRAL5-NANO-95B, 4.5386 BPW)</text>
  <text x="824" y="21" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">43/43 KERNELS PASS</text>

  <!-- Stage 1: Disk -->
  <rect x="20" y="58" width="168" height="122" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="32" y="79" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10" letter-spacing="0.06em">01 / NVME STORAGE</text>
  <text x="32" y="102" fill="${p.ink}" font-size="15" font-weight="500">Single-File .sifr</text>
  <text x="32" y="124" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">54.009 GB artifact</text>
  <text x="32" y="142" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">MXFP4 + INT8-row</text>
  <text x="32" y="164" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">--no-page-cache I/O</text>

  <!-- Arrow 1 -> 2 -->
  <line x1="188" y1="119" x2="220" y2="119" stroke="${p.ink2}" stroke-width="1.25" marker-end="url(#sifr-arrow)"/>

  <!-- Stage 2: Pinned RAM -->
  <rect x="224" y="58" width="168" height="122" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="236" y="79" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10" letter-spacing="0.06em">02 / HOST MEMORY</text>
  <text x="236" y="102" fill="${p.ink}" font-size="15" font-weight="500">Pinned RAM Pool</text>
  <text x="236" y="124" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">10 GB bounded host</text>
  <text x="236" y="142" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">Async DMA staging</text>
  <text x="236" y="164" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">Cold expert prefetch</text>

  <!-- Arrow 2 -> 3 -->
  <line x1="392" y1="119" x2="424" y2="119" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#sifr-arrow-accent)"/>

  <!-- Stage 3: 8 GB VRAM Expert Cache -->
  <rect x="428" y="58" width="176" height="122" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.25"/>
  <text x="440" y="79" fill="${p.accent}" font-family="${FONT_MONO}" font-size="10" letter-spacing="0.06em">03 / 8 GB VRAM BUDGET</text>
  <text x="440" y="102" fill="${p.ink}" font-size="15" font-weight="500">VRAM Expert Cache</text>
  <text x="440" y="124" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">7740 MiB @ 1024 tok</text>
  <text x="440" y="142" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">7756 MiB @ 4096 tok</text>
  <text x="440" y="164" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">Hot experts + KV cache</text>

  <!-- Arrow 3 -> 4 -->
  <line x1="604" y1="119" x2="636" y2="119" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#sifr-arrow-accent)"/>

  <!-- Stage 4: sm_89 Fused GEMV -->
  <rect x="640" y="58" width="180" height="122" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="652" y="79" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10" letter-spacing="0.06em">04 / SM_89 COMPUTE</text>
  <text x="652" y="102" fill="${p.ink}" font-size="15" font-weight="500">Fused MXFP4 GEMV</text>
  <text x="652" y="124" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">54.75 tok/s (5.84x)</text>
  <text x="652" y="142" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">max_abs = 0.0 parity</text>
  <text x="652" y="164" fill="${p.pass}" font-family="${FONT_MONO}" font-size="10">0 wrong GEMVs (Gate 1)</text>

  <!-- Bottom telemetry rail -->
  <line x1="0" y1="206" x2="840" y2="206" stroke="${p.border}"/>
  <text x="20" y="230" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">GATE A KV PPL DELTA: 0.8434% (FP16) / 1.0012% (INT8)</text>
  <text x="450" y="230" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">L4 WIKITEXT-2: 9.0936 VS 8.6864 (95.31%, R=0.99283)</text>
</svg>`;
}

export function renderPhantomChartSvg(standalone = false, compact = false): string {
  const p = standalone ? STANDALONE_PALETTE : INLINE_PALETTE;
  const width = 840;
  const height = compact ? 236 : 290;
  const bgRect = standalone ? `<rect width="${width}" height="${height}" fill="${p.bg}"/>` : '';

  const maxCpu = 30;
  const maxRss = 400;
  const leftLabelX = 20;
  const barStartX = 188;
  const leftPanelMaxW = 216;
  const rightPanelStartX = 480;
  const rightBarStartX = 560;
  const rightPanelMaxW = 200;

  const rowStartY = compact ? 80 : 94;
  const rowGap = compact ? 46 : 56;

  const cpuBars = PHANTOM_BENCHMARKS.map((row, idx) => {
    const y = rowStartY + idx * rowGap;
    const barW = Math.max(6, (row.cpuFrameMs / maxCpu) * leftPanelMaxW);
    const fill = row.isBest ? p.accent : p.border;
    const valColor = row.isBest ? p.ink : p.ink2;
    const labelWeight = row.isBest ? '500' : '400';
    return `
    <text x="${leftLabelX}" y="${y + 15}" fill="${row.isBest ? p.ink : p.ink2}" font-size="12.5" font-weight="${labelWeight}">${row.toolkit}</text>
    <rect x="${barStartX}" y="${y + 2}" width="${leftPanelMaxW}" height="18" fill="${p.bgCode}"/>
    <rect x="${barStartX}" y="${y + 2}" width="${barW.toFixed(1)}" height="18" fill="${fill}"/>
    <text x="${(barStartX + barW + 8).toFixed(1)}" y="${y + 15}" fill="${valColor}" font-family="${FONT_MONO}" font-size="11.5" font-weight="${labelWeight}">${row.cpuFrameMs.toFixed(2)} ms</text>
    `;
  }).join('');

  const rssBars = PHANTOM_BENCHMARKS.map((row, idx) => {
    const y = rowStartY + idx * rowGap;
    const barW = Math.max(6, (row.peakRssMb / maxRss) * rightPanelMaxW);
    const fill = row.isBest ? p.pass : p.border;
    const valColor = row.isBest ? p.ink : p.ink2;
    const labelWeight = row.isBest ? '500' : '400';
    return `
    <rect x="${rightBarStartX}" y="${y + 2}" width="${rightPanelMaxW}" height="18" fill="${p.bgCode}"/>
    <rect x="${rightBarStartX}" y="${y + 2}" width="${barW.toFixed(1)}" height="18" fill="${fill}"/>
    <text x="${(rightBarStartX + barW + 8).toFixed(1)}" y="${y + 15}" fill="${valColor}" font-family="${FONT_MONO}" font-size="11.5" font-weight="${labelWeight}">${row.peakRssMb.toFixed(1)} MB</text>
    `;
  }).join('');

  const footerY = height - 16;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="phantom-chart-title phantom-chart-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="phantom-chart-title">Phantom vs Qt6 vs GTK4 CPU Frame Time and Peak RSS</title>
  <desc id="phantom-chart-desc">Horizontal bar comparison: Phantom achieves 0.72 ms CPU frame time and 10.1 MB peak RSS versus Qt6 at 5.39 ms and 61.1 MB and GTK4 at 29.10 ms and 383.0 MB.</desc>
  ${bgRect}
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="32" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="16" y="21" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.05em">FIG 02 / PHANTOM V0.3.0-RC.2 VS QT6 &amp; GTK4 (LOWER IS BETTER)</text>
  <text x="${width - 16}" y="21" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">208/208 TESTS PASS</text>

  <!-- Column headers -->
  <text x="${leftLabelX}" y="58" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5" letter-spacing="0.05em">TOOLKIT</text>
  <text x="${barStartX}" y="58" fill="${p.accent}" font-family="${FONT_MONO}" font-size="10.5" letter-spacing="0.05em">CPU FRAME TIME (MS, VULKAN WSI)</text>
  <line x1="${rightPanelStartX + 40}" y1="42" x2="${rightPanelStartX + 40}" y2="${height - 38}" stroke="${p.border}"/>
  <text x="${rightBarStartX}" y="58" fill="${p.pass}" font-family="${FONT_MONO}" font-size="10.5" letter-spacing="0.05em">PEAK RSS (MB, WL_SHM FALLBACK)</text>
  <line x1="0" y1="68" x2="${width}" y2="68" stroke="${p.border}"/>

  ${cpuBars}
  ${rssBars}

  <line x1="0" y1="${height - 38}" x2="${width}" y2="${height - 38}" stroke="${p.border}"/>
  <text x="20" y="${footerY}" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">PHANTOM VULKAN GPU P50: 45.8 US | WL_SHM SPAWN-TO-FIRST-FRAME: 32.3 MS | ZIG 0.17.1 (23,616 LOC)</text>
</svg>`;
}

export function renderArgosArchitectureSvg(standalone = false): string {
  const p = standalone ? STANDALONE_PALETTE : INLINE_PALETTE;
  const width = 840;
  const height = 258;
  const bgRect = standalone ? `<rect width="${width}" height="${height}" fill="${p.bg}"/>` : '';

  const cells = ARGOS_SDKS.map((sdk, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 310 + col * 172;
    const y = 52 + row * 56;
    return `
    <rect x="${x}" y="${y}" width="164" height="46" fill="${p.bgCode}" stroke="${p.border}"/>
    <text x="${x + 10}" y="${y + 20}" fill="${p.ink}" font-size="11.5" font-weight="500">${sdk.language}</text>
    <text x="${x + 10}" y="${y + 36}" fill="${p.muted}" font-family="${FONT_MONO}" font-size="9">${sdk.shortRuntime}</text>
    `;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="argos-arch-title argos-arch-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="argos-arch-title">Argos Security 9-Language Middleware Architecture</title>
  <desc id="argos-arch-desc">Inbound HTTP requests flow through an in-process inspection policy engine distributed across 9 language SDKs: Go, TypeScript/Node, Python, Ruby, Rust, PHP, Elixir, Java, and C#.</desc>
  ${bgRect}
  <defs>
    <marker id="argos-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.accent}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="32" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="16" y="21" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.05em">FIG 03 / ARGOS SECURITY CROSS-LANGUAGE MIDDLEWARE MATRIX</text>
  <text x="824" y="21" text-anchor="end" fill="${p.accent}" font-family="${FONT_MONO}" font-size="11">9 VERIFIED SDKS</text>

  <!-- Left: Ingress & Inspection -->
  <rect x="18" y="52" width="122" height="158" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="28" y="74" fill="${p.muted}" font-family="${FONT_MONO}" font-size="9.5">01 / INGRESS</text>
  <text x="28" y="97" fill="${p.ink}" font-size="13.5" font-weight="500">HTTP / API</text>
  <text x="28" y="119" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10">Headers &amp; IP</text>
  <text x="28" y="137" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10">Rate limits</text>
  <text x="28" y="155" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10">Payload rules</text>
  <text x="28" y="192" fill="${p.muted}" font-family="${FONT_MONO}" font-size="9">Zero-sidecar</text>

  <line x1="140" y1="131" x2="160" y2="131" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#argos-arrow)"/>

  <rect x="164" y="52" width="122" height="158" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.25"/>
  <text x="174" y="74" fill="${p.accent}" font-family="${FONT_MONO}" font-size="9.5">02 / POLICY</text>
  <text x="174" y="97" fill="${p.ink}" font-size="13.5" font-weight="500">Middleware</text>
  <text x="174" y="119" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10">Uniform API</text>
  <text x="174" y="137" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10">Fail-safe</text>
  <text x="174" y="155" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10">Registry pkgs</text>
  <text x="174" y="192" fill="${p.pass}" font-family="${FONT_MONO}" font-size="9">CI verified</text>

  <line x1="286" y1="131" x2="306" y2="131" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#argos-arrow)"/>

  ${cells}

  <line x1="0" y1="228" x2="${width}" y2="228" stroke="${p.border}"/>
  <text x="18" y="246" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">CONSISTENT REQUEST INSPECTION CONTRACT ACROSS 9 BACKEND ECOSYSTEMS (ARGOSSECOPS.COM)</text>
</svg>`;
}

export function renderEpsDeltaChartSvg(standalone = false): string {
  const p = standalone ? STANDALONE_PALETTE : INLINE_PALETTE;
  const width = 840;
  const height = 340;
  const bgRect = standalone ? `<rect width="${width}" height="${height}" fill="${p.bg}"/>` : '';

  const chartLeft = 64;
  const chartRight = 816;
  const chartTop = 76;
  const chartBottom = 264;
  const chartHeight = chartBottom - chartTop;
  const maxVal = 900;

  const ticks = [0, 200, 400, 600, 800];
  const gridLines = ticks
    .map((t) => {
      const y = chartBottom - (t / maxVal) * chartHeight;
      return `
      <line x1="${chartLeft}" y1="${y.toFixed(1)}" x2="${chartRight}" y2="${y.toFixed(1)}" stroke="${p.border}" stroke-dasharray="${t === 0 ? '' : '3 3'}"/>
      <text x="${chartLeft - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">${t}</text>
      `;
    })
    .join('');

  const groupWidth = (chartRight - chartLeft) / EPSDELTA_SOSD.length;
  const barWidth = 30;
  const barGap = 8;
  const seriesColors = {
    binary: p.muted,
    bplus: p.border,
    rmi: p.accent,
    pgm: p.pass,
  };

  const groups = EPSDELTA_SOSD.map((d, i) => {
    const gx = chartLeft + i * groupWidth + (groupWidth - (4 * barWidth + 3 * barGap)) / 2;
    const bars = [
      { key: 'BS', val: d.binarySearchNs, color: seriesColors.binary, labelColor: p.ink2 },
      { key: 'B+', val: d.bPlusTreeNs, color: seriesColors.bplus, labelColor: p.ink2 },
      { key: 'RMI', val: d.rmiNs, color: seriesColors.rmi, labelColor: d.bestMethod === 'RMI' ? p.ink : p.ink2 },
      { key: 'PGM', val: d.pgmNs, color: seriesColors.pgm, labelColor: d.bestMethod === 'PGM' ? p.ink : p.ink2 },
    ];

    const barMarkup = bars
      .map((b, j) => {
        const x = gx + j * (barWidth + barGap);
        const h = (b.val / maxVal) * chartHeight;
        const y = chartBottom - h;
        const strokeAttr = b.key === 'B+' ? `stroke="${p.muted}" stroke-width="0.75"` : '';
        return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth}" height="${h.toFixed(1)}" fill="${b.color}" ${strokeAttr}/>
        <text x="${(x + barWidth / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="${b.labelColor}" font-family="${FONT_MONO}" font-size="9.5">${b.val.toFixed(1)}</text>
        `;
      })
      .join('');

    const centerX = gx + (4 * barWidth + 3 * barGap) / 2;
    return `
      ${barMarkup}
      <text x="${centerX.toFixed(1)}" y="${chartBottom + 20}" text-anchor="middle" fill="${p.ink}" font-family="${FONT_MONO}" font-size="12" font-weight="500">${d.label}</text>
      <text x="${centerX.toFixed(1)}" y="${chartBottom + 36}" text-anchor="middle" fill="${p.muted}" font-family="${FONT_MONO}" font-size="9.5">BE: ${(d.breakEvenQueries / 1_000_000).toFixed(2)}M q</text>
    `;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="epsdelta-chart-title epsdelta-chart-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="epsdelta-chart-title">EpsDelta Held-Out Existing-Query Median Latency Across SOSD Datasets</title>
  <desc id="epsdelta-chart-desc">Grouped bar chart in nanoseconds comparing Binary Search, B+ Tree, RMI, and PGM across books, fb, osm, and wiki datasets from 28,000,576 real SOSD queries with 0 failures.</desc>
  ${bgRect}
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="32" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="16" y="21" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.05em">FIG R1 / EPSDELTA HELD-OUT MEDIAN QUERY LATENCY (NS, LOWER IS BETTER)</text>
  <text x="${width - 16}" y="21" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">${EPSDELTA_TOTALS.realSosdQueries.toLocaleString('en-US')} SOSD QUERIES, 0 FAILURES</text>

  <!-- Legend -->
  <rect x="64" y="46" width="10" height="10" fill="${seriesColors.binary}"/>
  <text x="80" y="55" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Binary Search</text>

  <rect x="190" y="46" width="10" height="10" fill="${seriesColors.bplus}" stroke="${p.muted}" stroke-width="0.75"/>
  <text x="206" y="55" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">B+ Tree</text>

  <rect x="280" y="46" width="10" height="10" fill="${seriesColors.rmi}"/>
  <text x="296" y="55" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">RMI</text>

  <rect x="342" y="46" width="10" height="10" fill="${seriesColors.pgm}"/>
  <text x="358" y="55" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">PGM Index</text>

  <text x="${chartRight}" y="55" text-anchor="end" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">Y-AXIS: MEDIAN LATENCY (NS)</text>

  ${gridLines}
  ${groups}

  <line x1="0" y1="312" x2="${width}" y2="312" stroke="${p.border}"/>
  <text x="20" y="330" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">SOURCE: EPSDELTA (DOI 10.5281/ZENODO.25631824) | BE = BREAK-EVEN QUERY VOLUME TO AMORTIZE BUILD COST</text>
</svg>`;
}

export function renderAxionDiagramSvg(standalone = false): string {
  const p = standalone ? STANDALONE_PALETTE : INLINE_PALETTE;
  const width = 840;
  const height = 220;
  const bgRect = standalone ? `<rect width="${width}" height="${height}" fill="${p.bg}"/>` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="axion-arch-title axion-arch-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="axion-arch-title">Axion Dual-Path CPU and CUDA Verification Architecture</title>
  <desc id="axion-arch-desc">AXN1 single-file checkpoint feeds both a zero-dependency scalar C++20 reference path and a hand-written CUDA path across FP32, FP16, and INT8 weight paths.</desc>
  ${bgRect}
  <defs>
    <marker id="axion-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.ink2}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="32" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="16" y="21" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.05em">FIG 04 / AXION C++20 DUAL-PATH INFERENCE &amp; PARITY HARNESS</text>
  <text x="824" y="21" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">100% EXACT-COPY PARITY</text>

  <rect x="20" y="56" width="180" height="120" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="32" y="77" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">CHECKPOINT</text>
  <text x="32" y="99" fill="${p.ink}" font-size="14" font-weight="500">AXN1 Format</text>
  <text x="32" y="121" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">JSON header + blob</text>
  <text x="32" y="139" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Dual FP32 + INT8</text>
  <text x="32" y="157" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">342,048 params</text>

  <line x1="200" y1="92" x2="246" y2="86" stroke="${p.ink2}" stroke-width="1.25" marker-end="url(#axion-arrow)"/>
  <line x1="200" y1="142" x2="246" y2="148" stroke="${p.accent}" stroke-width="1.25" marker-end="url(#axion-arrow)"/>

  <rect x="250" y="56" width="248" height="54" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="264" y="78" fill="${p.ink}" font-size="13" font-weight="500">Scalar C++20 Reference</text>
  <text x="264" y="97" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">Single-threaded, zero BLAS / OpenMP</text>

  <rect x="250" y="122" width="248" height="54" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.25"/>
  <text x="264" y="144" fill="${p.ink}" font-size="13" font-weight="500">Hand-Written CUDA Path</text>
  <text x="264" y="163" fill="${p.accent}" font-family="${FONT_MONO}" font-size="10">1 warp/output linear, block RMSNorm, KV</text>

  <line x1="498" y1="86" x2="544" y2="104" stroke="${p.ink2}" stroke-width="1.25" marker-end="url(#axion-arrow)"/>
  <line x1="498" y1="148" x2="544" y2="130" stroke="${p.accent}" stroke-width="1.25" marker-end="url(#axion-arrow)"/>

  <rect x="548" y="56" width="272" height="120" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="562" y="77" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">VERIFICATION HARNESS</text>
  <text x="562" y="99" fill="${p.ink}" font-size="14" font-weight="500">Per-Layer Error Accounting</text>
  <text x="562" y="121" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">FP32 / FP16 / INT8 logit parity</text>
  <text x="562" y="139" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Top-1 agreement &amp; perplexity</text>
  <text x="562" y="157" fill="${p.pass}" font-family="${FONT_MONO}" font-size="10">1,024 held-out sequences verified</text>

  <line x1="0" y1="194" x2="${width}" y2="194" stroke="${p.border}"/>
  <text x="20" y="211" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">REPO: GITHUB.COM/SIFR-DEV/AXION | RELATED PROVENANCE SYSTEM: CAIRN (ML-DSA-65 + ED25519)</text>
</svg>`;
}

export function renderCairnDiagramSvg(standalone = false): string {
  const p = standalone ? STANDALONE_PALETTE : INLINE_PALETTE;
  const width = 840;
  const height = 228;
  const bgRect = standalone ? `<rect width="${width}" height="${height}" fill="${p.bg}"/>` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="cairn-arch-title cairn-arch-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="cairn-arch-title">Cairn Hash-Chained Artifact Provenance Architecture</title>
  <desc id="cairn-arch-desc">Write-once cairn headers bind artifact SHA-256 digests to append-only hash-chained attestations signed with hybrid FIPS 204 ML-DSA-65 and RFC 8032 Ed25519 envelopes.</desc>
  ${bgRect}
  <defs>
    <marker id="cairn-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.ink2}"/>
    </marker>
    <marker id="cairn-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.accent}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="32" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="16" y="21" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.05em">FIG 05 / CAIRN TAMPER-EVIDENT ARTIFACT PROVENANCE CHAIN (V0.1.2)</text>
  <text x="824" y="21" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">ML-DSA-65 + ED25519</text>

  <rect x="20" y="54" width="176" height="124" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="32" y="75" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">01 / HEADER</text>
  <text x="32" y="98" fill="${p.ink}" font-size="14" font-weight="500">Write-Once Cairn</text>
  <text x="32" y="120" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Subject URI</text>
  <text x="32" y="138" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Artifact SHA-256</text>
  <text x="32" y="156" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">Immutable root</text>

  <line x1="196" y1="116" x2="224" y2="116" stroke="${p.ink2}" stroke-width="1.25" marker-end="url(#cairn-arrow)"/>

  <rect x="228" y="54" width="184" height="124" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="240" y="75" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">02 / APPEND-ONLY</text>
  <text x="240" y="98" fill="${p.ink}" font-size="14" font-weight="500">Attestation Chain</text>
  <text x="240" y="120" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Builder + predicate</text>
  <text x="240" y="138" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">H(link_n || H(n-1))</text>
  <text x="240" y="156" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">Pinpoints tampering</text>

  <line x1="412" y1="116" x2="440" y2="116" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#cairn-arrow-accent)"/>

  <rect x="444" y="54" width="184" height="124" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.25"/>
  <text x="456" y="75" fill="${p.accent}" font-family="${FONT_MONO}" font-size="10">03 / HYBRID PQ</text>
  <text x="456" y="98" fill="${p.ink}" font-size="14" font-weight="500">Dual Envelopes</text>
  <text x="456" y="120" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">FIPS 204 ML-DSA-65</text>
  <text x="456" y="138" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">RFC 8032 Ed25519</text>
  <text x="456" y="156" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">Domain-sep SHA-512</text>

  <line x1="628" y1="116" x2="656" y2="116" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#cairn-arrow-accent)"/>

  <rect x="660" y="54" width="160" height="124" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="672" y="75" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">04 / VERIFY</text>
  <text x="672" y="98" fill="${p.ink}" font-size="14" font-weight="500">Audit Output</text>
  <text x="672" y="120" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Chain integrity</text>
  <text x="672" y="138" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="10.5">Signature check</text>
  <text x="672" y="156" fill="${p.pass}" font-family="${FONT_MONO}" font-size="10">Checkpoint status</text>

  <line x1="0" y1="200" x2="${width}" y2="200" stroke="${p.border}"/>
  <text x="20" y="218" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10">JDK 27 | MAVEN 3.10 | STRICT &amp; LEGACY TRUST MODES | GITHUB.COM/SIFR-DEV/CAIRN</text>
</svg>`;
}

/* Native-scale card diagrams (viewBox 380x248 scales ~1.24x inside 2-column cards -> 14px-18px rendered text) */

export function renderSifrCardSvg(): string {
  const p = INLINE_PALETTE;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 248" role="img" aria-labelledby="sifr-card-title sifr-card-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="sifr-card-title">SIFR-ENGINE VRAM-Streaming Pipeline</title>
  <desc id="sifr-card-desc">Four-stage streaming path: 54.009 GB NVMe .sifr file to 10 GB pinned host RAM to 8 GB VRAM expert cache to sm_89 fused MXFP4 GEMV kernels.</desc>
  <defs>
    <marker id="sc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.ink2}"/>
    </marker>
    <marker id="sc-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.accent}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="379" height="247" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="379" height="30" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="12" y="19.5" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.03em">FIG 01 / SIFR-ENGINE</text>
  <text x="368" y="19.5" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">43/43 PASS</text>

  <!-- Row 1: 01 Disk -> 02 Pinned RAM -->
  <rect x="12" y="42" width="166" height="74" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="22" y="60" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">01 / NVME</text>
  <text x="22" y="82" fill="${p.ink}" font-size="14.5" font-weight="500">Single-File .sifr</text>
  <text x="22" y="102" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">54.0 GB | 4.54 bpw</text>

  <line x1="178" y1="79" x2="196" y2="79" stroke="${p.ink2}" stroke-width="1.5" marker-end="url(#sc-arr)"/>

  <rect x="202" y="42" width="166" height="74" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="212" y="60" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">02 / HOST RAM</text>
  <text x="212" y="82" fill="${p.ink}" font-size="14.5" font-weight="500">Pinned Pool</text>
  <text x="212" y="102" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">10 GB bounded DMA</text>

  <!-- Connector 02 -> 03 -->
  <path d="M 285 116 L 285 126 L 95 126 L 95 132" fill="none" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#sc-arr-a)"/>

  <!-- Row 2: 03 8 GB VRAM -> 04 Fused GEMV -->
  <rect x="12" y="138" width="166" height="74" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.5"/>
  <text x="22" y="156" fill="${p.accent}" font-family="${FONT_MONO}" font-size="10.5">03 / 8 GB VRAM</text>
  <text x="22" y="178" fill="${p.ink}" font-size="14.5" font-weight="500">Expert Cache</text>
  <text x="22" y="198" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">7740 MiB @ 1024</text>

  <line x1="178" y1="175" x2="196" y2="175" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#sc-arr-a)"/>

  <rect x="202" y="138" width="166" height="74" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="212" y="156" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">04 / SM_89</text>
  <text x="212" y="178" fill="${p.ink}" font-size="14.5" font-weight="500">MXFP4 GEMV</text>
  <text x="212" y="198" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">54.75 tok/s | 0 err</text>

  <line x1="0" y1="222" x2="380" y2="222" stroke="${p.border}"/>
  <text x="12" y="239" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">L4 PPL: 9.0936 VS 8.6864 (95.31%)</text>
</svg>`;
}

export function renderPhantomCardSvg(): string {
  const p = INLINE_PALETTE;
  const maxCpu = 30;
  const maxRss = 400;
  const barX = 96;
  const barWMax = 196;

  const cpuRows = PHANTOM_BENCHMARKS.map((row, i) => {
    const y = 58 + i * 26;
    const w = Math.max(8, (row.cpuFrameMs / maxCpu) * barWMax);
    const shortName = row.isBest ? 'Phantom' : row.toolkit;
    return `
    <text x="12" y="${y + 13}" fill="${row.isBest ? p.ink : p.ink2}" font-size="13" font-weight="${row.isBest ? '500' : '400'}">${shortName}</text>
    <rect x="${barX}" y="${y}" width="${barWMax}" height="17" fill="${p.bgCode}"/>
    <rect x="${barX}" y="${y}" width="${w.toFixed(1)}" height="17" fill="${row.isBest ? p.accent : p.border}"/>
    <text x="${(barX + barWMax + 8).toFixed(1)}" y="${y + 13}" fill="${row.isBest ? p.ink : p.ink2}" font-family="${FONT_MONO}" font-size="12" font-weight="${row.isBest ? '500' : '400'}">${row.cpuFrameMs.toFixed(2)} ms</text>
    `;
  }).join('');

  const rssRows = PHANTOM_BENCHMARKS.map((row, i) => {
    const y = 160 + i * 26;
    const w = Math.max(8, (row.peakRssMb / maxRss) * barWMax);
    const shortName = row.isBest ? 'Phantom' : row.toolkit;
    return `
    <text x="12" y="${y + 13}" fill="${row.isBest ? p.ink : p.ink2}" font-size="13" font-weight="${row.isBest ? '500' : '400'}">${shortName}</text>
    <rect x="${barX}" y="${y}" width="${barWMax}" height="17" fill="${p.bgCode}"/>
    <rect x="${barX}" y="${y}" width="${w.toFixed(1)}" height="17" fill="${row.isBest ? p.pass : p.border}"/>
    <text x="${(barX + barWMax + 8).toFixed(1)}" y="${y + 13}" fill="${row.isBest ? p.ink : p.ink2}" font-family="${FONT_MONO}" font-size="12" font-weight="${row.isBest ? '500' : '400'}">${row.peakRssMb.toFixed(1)} MB</text>
    `;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 248" role="img" aria-labelledby="phantom-card-title phantom-card-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="phantom-card-title">Phantom vs Qt6 and GTK4 Benchmarks</title>
  <desc id="phantom-card-desc">Phantom achieves 0.72 ms CPU frame time and 10.1 MB peak RSS versus Qt6 (5.39 ms, 61.1 MB) and GTK4 (29.10 ms, 383.0 MB).</desc>
  <rect x="0.5" y="0.5" width="379" height="247" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="379" height="30" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="12" y="19.5" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.03em">FIG 02 / PHANTOM VS QT6 &amp; GTK4</text>
  <text x="368" y="19.5" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">208/208</text>

  <text x="12" y="48" fill="${p.accent}" font-family="${FONT_MONO}" font-size="10.5" letter-spacing="0.03em">CPU FRAME TIME (MS, VULKAN WSI)</text>
  ${cpuRows}

  <line x1="12" y1="138" x2="368" y2="138" stroke="${p.border}"/>
  <text x="12" y="152" fill="${p.pass}" font-family="${FONT_MONO}" font-size="10.5" letter-spacing="0.03em">PEAK RSS MEMORY (MB, WL_SHM)</text>
  ${rssRows}
</svg>`;
}

export function renderArgosCardSvg(): string {
  const p = INLINE_PALETTE;
  const compactLabels: readonly { lang: string; fw: string }[] = [
    { lang: 'Go', fw: 'net/http, Gin' },
    { lang: 'TS / Node', fw: 'Express, Hono' },
    { lang: 'Python', fw: 'FastAPI, Django' },
    { lang: 'Ruby', fw: 'Rack, Rails' },
    { lang: 'Rust', fw: 'Tower, Axum' },
    { lang: 'PHP', fw: 'PSR-15, Laravel' },
    { lang: 'Elixir', fw: 'Plug, Phoenix' },
    { lang: 'Java', fw: 'Servlet, Spring' },
    { lang: 'C#', fw: 'ASP.NET Core' },
  ];

  const cells = compactLabels
    .map((item, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 12 + col * 121;
      const y = 86 + row * 52;
      return `
    <rect x="${x}" y="${y}" width="114" height="44" fill="${p.bgCode}" stroke="${p.border}"/>
    <text x="${x + 9}" y="${y + 19}" fill="${p.ink}" font-size="13.5" font-weight="500">${item.lang}</text>
    <text x="${x + 9}" y="${y + 35}" fill="${p.muted}" font-family="${FONT_MONO}" font-size="9.8">${item.fw}</text>
    `;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 248" role="img" aria-labelledby="argos-card-title argos-card-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="argos-card-title">Argos Security 9-SDK Middleware Matrix</title>
  <desc id="argos-card-desc">In-process HTTP inspection middleware shared across 9 language SDKs: Go, TypeScript/Node, Python, Ruby, Rust, PHP, Elixir, Java, and C#.</desc>
  <defs>
    <marker id="ac-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.accent}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="379" height="247" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="379" height="30" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="12" y="19.5" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.03em">FIG 03 / ARGOS MATRIX</text>
  <text x="368" y="19.5" text-anchor="end" fill="${p.accent}" font-family="${FONT_MONO}" font-size="11">9 SDKS</text>

  <!-- Top flow bar -->
  <rect x="12" y="40" width="132" height="34" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="22" y="61" fill="${p.ink}" font-size="13" font-weight="500">HTTP Ingress</text>

  <line x1="144" y1="57" x2="162" y2="57" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#ac-arr)"/>

  <rect x="168" y="40" width="200" height="34" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.5"/>
  <text x="178" y="61" fill="${p.ink}" font-size="13" font-weight="500">Policy Middleware</text>
  <text x="358" y="61" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="10.5">PASS</text>

  ${cells}
</svg>`;
}

export function renderAxionCardSvg(): string {
  const p = INLINE_PALETTE;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 248" role="img" aria-labelledby="axion-card-title axion-card-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="axion-card-title">Axion Dual-Path CPU and CUDA Parity</title>
  <desc id="axion-card-desc">AXN1 dual-weight checkpoint feeds both scalar C++20 reference kernels and hand-written CUDA kernels verified at 100% exact-copy parity.</desc>
  <defs>
    <marker id="ax-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.ink2}"/>
    </marker>
    <marker id="ax-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.accent}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="379" height="247" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="379" height="30" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="12" y="19.5" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.03em">FIG 04 / AXION PARITY</text>
  <text x="368" y="19.5" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">100% PASS</text>

  <!-- Tier 1: AXN1 -->
  <rect x="12" y="42" width="356" height="46" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="22" y="62" fill="${p.ink}" font-size="14.5" font-weight="500">AXN1 Single-File Checkpoint</text>
  <text x="22" y="79" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11">Dual FP32 + INT8 | 342,048 params</text>

  <line x1="98" y1="88" x2="98" y2="104" stroke="${p.ink2}" stroke-width="1.5" marker-end="url(#ax-arr)"/>
  <line x1="282" y1="88" x2="282" y2="104" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#ax-arr-a)"/>

  <!-- Tier 2: CPU + CUDA -->
  <rect x="12" y="110" width="170" height="58" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="22" y="133" fill="${p.ink}" font-size="14" font-weight="500">Scalar C++20</text>
  <text x="22" y="153" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11">Zero BLAS / OpenMP</text>

  <rect x="198" y="110" width="170" height="58" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.5"/>
  <text x="208" y="133" fill="${p.ink}" font-size="14" font-weight="500">CUDA Kernels</text>
  <text x="208" y="153" fill="${p.accent}" font-family="${FONT_MONO}" font-size="11">1 warp/out, KV path</text>

  <line x1="98" y1="168" x2="98" y2="184" stroke="${p.ink2}" stroke-width="1.5" marker-end="url(#ax-arr)"/>
  <line x1="282" y1="168" x2="282" y2="184" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#ax-arr-a)"/>

  <!-- Tier 3: Harness -->
  <rect x="12" y="190" width="356" height="46" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="22" y="210" fill="${p.ink}" font-size="14.5" font-weight="500">Logit Parity &amp; Error Harness</text>
  <text x="22" y="227" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">1,024 sequences | FP32 / FP16 / INT8</text>
</svg>`;
}

export function renderCairnCardSvg(): string {
  const p = INLINE_PALETTE;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 248" role="img" aria-labelledby="cairn-card-title cairn-card-desc" style="width:100%;height:auto;display:block;font-family:${FONT_SANS}">
  <title id="cairn-card-title">Cairn Provenance Chain</title>
  <desc id="cairn-card-desc">Write-once cairn headers linked to hash-chained attestations signed with hybrid FIPS 204 ML-DSA-65 and RFC 8032 Ed25519 envelopes.</desc>
  <defs>
    <marker id="cc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.ink2}"/>
    </marker>
    <marker id="cc-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${p.accent}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="419" height="247" fill="${p.bg}" stroke="${p.border}"/>
  <rect x="0.5" y="0.5" width="419" height="30" fill="${p.bgAlt}" stroke="${p.border}"/>
  <text x="12" y="19.5" fill="${p.muted}" font-family="${FONT_MONO}" font-size="11" letter-spacing="0.03em">FIG 05 / CAIRN CHAIN (V0.1.2)</text>
  <text x="408" y="19.5" text-anchor="end" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">ML-DSA-65 + ED25519</text>

  <rect x="12" y="42" width="184" height="74" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="22" y="60" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">01 / ROOT</text>
  <text x="22" y="82" fill="${p.ink}" font-size="14.5" font-weight="500">Write-Once Cairn</text>
  <text x="22" y="102" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">Subject + SHA-256</text>

  <line x1="196" y1="79" x2="218" y2="79" stroke="${p.ink2}" stroke-width="1.5" marker-end="url(#cc-arr)"/>

  <rect x="224" y="42" width="184" height="74" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="234" y="60" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">02 / APPEND-ONLY</text>
  <text x="234" y="82" fill="${p.ink}" font-size="14.5" font-weight="500">Hash-Chained</text>
  <text x="234" y="102" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">H(link_n || H(n-1))</text>

  <path d="M 316 116 L 316 126 L 104 126 L 104 132" fill="none" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#cc-arr-a)"/>

  <rect x="12" y="138" width="184" height="74" fill="${p.bgAlt}" stroke="${p.accent}" stroke-width="1.5"/>
  <text x="22" y="156" fill="${p.accent}" font-family="${FONT_MONO}" font-size="10.5">03 / HYBRID PQ</text>
  <text x="22" y="178" fill="${p.ink}" font-size="14.5" font-weight="500">Dual Envelopes</text>
  <text x="22" y="198" fill="${p.ink2}" font-family="${FONT_MONO}" font-size="11">FIPS 204 + RFC 8032</text>

  <line x1="196" y1="175" x2="218" y2="175" stroke="${p.accent}" stroke-width="1.5" marker-end="url(#cc-arr-a)"/>

  <rect x="224" y="138" width="184" height="74" fill="${p.bgCode}" stroke="${p.border}"/>
  <text x="234" y="156" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">04 / VERIFY</text>
  <text x="234" y="178" fill="${p.ink}" font-size="14.5" font-weight="500">Byte-Level Audit</text>
  <text x="234" y="198" fill="${p.pass}" font-family="${FONT_MONO}" font-size="11">Chain + Sig Check</text>

  <line x1="0" y1="222" x2="420" y2="222" stroke="${p.border}"/>
  <text x="12" y="239" fill="${p.muted}" font-family="${FONT_MONO}" font-size="10.5">JDK 27 | MAVEN 3.10 | STRICT &amp; LEGACY MODES</text>
</svg>`;
}

export function buildSifrCsv(): string {
  const header = 'gate,scope,hardware,metric,result,status';
  const rows = SIFR_GATE_TABLE.map(
    (r) =>
      `"${r.gate}","${r.scope}","${r.hardware}","${r.metric}","${r.result}","${r.status}"`,
  );
  return [header, ...rows].join('\n') + '\n';
}

export function buildPhantomCsv(): string {
  const header = 'toolkit,cpu_frame_time_ms,peak_rss_mb,notes';
  const rows = PHANTOM_BENCHMARKS.map(
    (r) => `"${r.toolkit}",${r.cpuFrameMs.toFixed(2)},${r.peakRssMb.toFixed(1)},"${r.notes}"`,
  );
  return [header, ...rows].join('\n') + '\n';
}

export function buildEpsDeltaCsv(): string {
  const header =
    'dataset,binary_search_ns,b_plus_tree_ns,rmi_ns,pgm_ns,best_method,break_even_queries';
  const rows = EPSDELTA_SOSD.map(
    (r) =>
      `${r.dataset},${r.binarySearchNs.toFixed(1)},${r.bPlusTreeNs.toFixed(1)},${r.rmiNs.toFixed(1)},${r.pgmNs.toFixed(1)},${r.bestMethod},${r.breakEvenQueries}`,
  );
  return [header, ...rows].join('\n') + '\n';
}

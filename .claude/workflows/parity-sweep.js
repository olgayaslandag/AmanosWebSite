export const meta = {
  name: 'parity-sweep',
  description:
    'Audit every page against its design-reference HTML, then adversarially verify each reported divergence',
  whenToUse:
    'Run for a full-site design parity check, or after a broad refactor that touched many views. Read-only — it reports confirmed divergences, it does not edit. Optional args: {pages: ["kurumsal", "iletisim"]} narrows the sweep to those keys.',
  phases: [
    { title: 'Audit', detail: 'one auditor per design/HTML → component pair' },
    { title: 'Verify', detail: 'one sceptic per blocking divergence, prompted to refute' },
  ],
}

// Page → design reference → React implementation.
// Keys are the shorthand used by args.pages.
const PAIRS = [
  {
    key: 'header',
    design: 'design/Amanos_Al_minyum_-__effaf_Header___A__k_Tema.html',
    components: ['components/Header.tsx', 'components/Footer.tsx', 'components/SiteChrome.tsx'],
  },
  {
    key: 'kurumsal',
    design: 'design/Amanos_Al_minyum_-_Hakk_m_zda___Kurumsal.html',
    components: ['components/KurumsalView.tsx', 'app/kurumsal/page.tsx'],
  },
  {
    key: 'referanslar',
    design: 'design/Amanos_Al_minyum_-_Referanslar___K_resel_Projeler.html',
    components: ['components/ReferanslarView.tsx', 'app/referanslar/page.tsx'],
  },
  {
    key: 'iletisim',
    design: 'design/Amanos_Al_minyum_-__leti_im___Lokasyonlar.html',
    components: ['components/IletisimView.tsx', 'app/iletisim/page.tsx'],
  },
  {
    key: 'artos',
    design: 'design/Amanos_Al_minyum_-_Artos_Serisi_S_rme_Sistemleri_ve__r_nleri.html',
    components: ['components/ArtosView.tsx', 'app/sistemler/artos/page.tsx'],
  },
  {
    key: 'sat-120',
    design: 'design/Amanos_Al_minyum_-_SAT_120_Kald_r-S_r_Sistemi_Detay_Sayfas_.html',
    components: ['components/Sat120View.tsx', 'app/sistemler/artos/sat-120/page.tsx'],
  },
]

const AUDIT_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['blocking', 'minor'] },
          component: { type: 'string' },
          componentLine: { type: 'integer' },
          designLine: { type: 'integer' },
          whatDiffers: { type: 'string' },
          correctSide: { type: 'string', enum: ['design', 'component', 'unclear'] },
        },
        required: ['severity', 'component', 'designLine', 'whatDiffers', 'correctSide'],
      },
    },
    compared: {
      type: 'string',
      description: 'one line naming which sections you actually read, so an empty result is distinguishable from a skipped audit',
    },
  },
  required: ['findings', 'compared'],
}

const VERDICT_SCHEMA = {
  type: 'object',
  properties: {
    refuted: {
      type: 'boolean',
      description: 'true if this is NOT a real divergence (Tailwind 3→4 port artifact, deliberate deviation, or unverifiable)',
    },
    reason: { type: 'string' },
  },
  required: ['refuted', 'reason'],
}

const selected =
  args && Array.isArray(args.pages) && args.pages.length
    ? PAIRS.filter((p) => args.pages.includes(p.key))
    : PAIRS

if (selected.length !== PAIRS.length) {
  log(`narrowed sweep to ${selected.length}/${PAIRS.length} pairs: ${selected.map((p) => p.key).join(', ')}`)
}

const results = await pipeline(
  selected,

  // Stage 1 — audit one pair. The criteria live in the auditor spec; don't restate them.
  (pair) =>
    agent(
      [
        `Audit design parity for the pair below.`,
        ``,
        `Design reference (source of truth): ${pair.design}`,
        `React implementation: ${pair.components.join(', ')}`,
        ``,
        `Read .claude/agents/design-parity-auditor.md and apply its comparison criteria`,
        `(section order, copy, CTA labels, images, grid/breakpoints, numbers and units).`,
        `Its "what not to report" list applies — Tailwind 3→4 class-name drift and the`,
        `deliberate deviations in .claude/rules/design-parity.md are NOT findings.`,
        ``,
        `The design files are 40–83 KB with inline style blocks: locate sections with Grep,`,
        `then Read bounded line ranges. Do not read them whole.`,
        ``,
        `Return your findings in the structured format. A finding MUST carry the design-file`,
        `line number you compared against — if you cannot locate the corresponding HTML,`,
        `omit the finding rather than assert a divergence. Read-only: never edit a file.`,
      ].join('\n'),
      { label: `audit:${pair.key}`, phase: 'Audit', schema: AUDIT_SCHEMA }
    ),

  // Stage 2 — adversarially verify this pair's blocking findings. Minor ones pass through.
  (audit, pair) => {
    if (!audit || !audit.findings || !audit.findings.length) {
      return { pair: pair.key, compared: (audit && audit.compared) || 'not reported', findings: [] }
    }
    const blocking = audit.findings.filter((f) => f.severity === 'blocking')
    const minors = audit.findings.filter((f) => f.severity !== 'blocking')
    return parallel(
      blocking.map((f) => () =>
        agent(
          [
            `Try to REFUTE this reported design-parity divergence. Your default is refuted unless`,
            `the evidence in the files clearly confirms it.`,
            ``,
            `  ${f.component}${f.componentLine ? ':' + f.componentLine : ''}  vs  ${pair.design}:${f.designLine}`,
            `  claim: ${f.whatDiffers}`,
            ``,
            `Check the actual lines on both sides. Refute it if any of these hold:`,
            `  - it is expected Tailwind 3 → 4 port drift (class-name syntax only)`,
            `  - it is a deliberate deviation listed in .claude/rules/design-parity.md`,
            `  - the lines do not say what the claim asserts, or the design line is unrelated`,
            `  - ` + `it is a style preference with no effect on content, meaning or layout`,
            ``,
            `Only leave refuted=false if you read both sides and the divergence is real.`,
          ].join('\n'),
          { label: `verify:${pair.key}`, phase: 'Verify', schema: VERDICT_SCHEMA }
        ).then((v) => ({ ...f, verdict: v }))
      )
    ).then((verified) => ({
      pair: pair.key,
      compared: audit.compared,
      findings: [...minors.map((f) => ({ ...f, verdict: null })), ...verified.filter(Boolean)],
    }))
  }
)

const pairs = results.filter(Boolean)
const confirmed = []
for (const r of pairs) {
  for (const f of r.findings) {
    if (f.severity !== 'blocking') confirmed.push({ pair: r.pair, ...f, verified: 'not-checked' })
    else if (f.verdict && !f.verdict.refuted) confirmed.push({ pair: r.pair, ...f, verified: 'confirmed' })
  }
}

const checked = pairs.reduce((n, r) => n + r.findings.filter((f) => f.severity === 'blocking').length, 0)
const dropped = checked - confirmed.filter((f) => f.verified === 'confirmed').length
log(`${pairs.length} pairs audited · ${checked} blocking reported · ${dropped} refuted · ${confirmed.length} confirmed`)

return {
  pairsAudited: pairs.map((r) => ({ pair: r.pair, compared: r.compared })),
  confirmed,
}

import React from 'react';

const cards = [
  { id: 'draft', title: 'Draft', text: 'Claude Code and GitHub Copilot draft Playwright specs, page objects and test data from a requirement or a bug report. The draft is a starting point.' },
  { id: 'review', title: 'Review before merge', text: 'Each generated test is read like any pull request. Does it assert a business outcome and not just that a page loaded? Are the locators stable? Is any data hard-coded? Does it pass repeatedly, not once?' },
  { id: 'triage', title: 'Triage', text: 'AI summarises failing logs and traces to find the likely cause faster. A person decides if it is a product bug, a test bug or an environment problem.' },
  { id: 'guidelines', title: 'Guidelines', text: 'The team writes testing guidelines with AI assistance.' },
  { id: 'guardrails', title: 'Guardrails', text: 'No card numbers or customer data go into prompts. Nothing AI-written reaches the regression suite without a human review.' },
] as const;
type Kind = (typeof cards)[number]['id'];

function TileArt({ kind }: { kind: Kind }) {
  const face = `mg-ai-${kind}-face`;
  return <svg className="mg-ai-art" aria-hidden="true" viewBox="0 0 228 120" fill="none">
    <defs>
      <linearGradient id={face} x1="44" y1="10" x2="164" y2="122" gradientUnits="userSpaceOnUse">
        <stop stopColor="var(--ai-glow)"/><stop offset="1" stopColor="var(--ai-end)"/>
      </linearGradient>
    </defs>
    <g className="mg-ai-shadow" fill="var(--ai-depth)">
      <ellipse cx="114" cy="105" rx="72" ry="9" opacity=".12"/>
      <ellipse cx="114" cy="106" rx="48" ry="5" opacity=".16"/>
    </g>
    <g stroke="var(--ai-stroke)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    {kind === 'draft' && <>
      <rect x="77" y="19" width="80" height="78" rx="14" fill="var(--ai-depth)" stroke="none" transform="rotate(9 117 58)"/>
      <rect x="67" y="15" width="82" height="77" rx="13" fill={`url(#${face})`} stroke="none" transform="rotate(-8 108 54)"/>
      <g transform="rotate(-8 108 54)"><path d="m97 43-9 9 9 9m22-18 9 9-9 9m-6-23-9 28"/><path d="M88 76h23" opacity=".5"/></g>
      <path d="m164 28 5 12 12 5-12 4-5 12-5-12-12-4 12-5z" fill="var(--ai-glow)"/>
      <path d="M180 21v10m-5-5h10"/>
    </>}
    {kind === 'review' && <>
      <rect x="61" y="27" width="108" height="71" rx="13" fill="var(--ai-depth)" stroke="none" transform="rotate(6 115 62)"/>
      <rect x="52" y="21" width="110" height="70" rx="12" fill={`url(#${face})`} stroke="none" transform="rotate(-6 107 56)"/>
      <path d="M70 41h74m-70 20h40m-39 13h28" opacity=".65" transform="rotate(-6 107 56)"/>
      <circle cx="153" cy="69" r="26" fill="var(--ai-glow)"/>
      <path d="m142 69 8 8 14-16" strokeWidth="4"/>
    </>}
    {kind === 'triage' && <>
      <rect x="50" y="30" width="107" height="68" rx="13" fill="var(--ai-depth)" stroke="none" transform="rotate(-6 103 60)"/>
      <rect x="50" y="21" width="105" height="68" rx="13" fill={`url(#${face})`} stroke="none" transform="rotate(-6 103 56)"/>
      <path d="M63 46h26m-26 13h45M63 72h32" opacity=".65" transform="rotate(-6 103 56)"/>
      <path d="m159 79 16 16" strokeWidth="10" stroke="var(--ai-depth)"/>
      <circle cx="141" cy="62" r="25" fill="var(--ai-glow)"/>
      <path d="M125 63h7l4-8 6 13 4-6h11"/>
    </>}
    {kind === 'guidelines' && <>
      <path d="M56 28q32-10 58 7 26-17 58-7v60q-32-10-58 7-26-17-58-7z" fill="var(--ai-depth)" stroke="none"/>
      <path d="M54 22q34-9 60 8 26-17 60-8v57q-34-9-60 8-26-17-60-8z" fill={`url(#${face})`} stroke="none"/>
      <path d="M114 33v50m-45-41q16-4 32 4m-32 11q16-3 32 4m27-15q16-8 32-4m-32 19q16-7 32-4" opacity=".68"/>
      <path d="M145 21v28l8-7 8 7V19" fill="var(--ai-glow)"/>
    </>}
    {kind === 'guardrails' && <>
      <path d="M115 17q21 14 46 17v27q0 27-46 43-46-16-46-43V34q25-3 46-17z" fill="var(--ai-depth)" stroke="none" transform="translate(4 3)"/>
      <path d="M112 13q20 14 44 17v27q0 26-44 42-44-16-44-42V30q24-3 44-17z" fill={`url(#${face})`} stroke="none"/>
      <path d="M103 54v-8a9 9 0 0 1 18 0v8" strokeWidth="4"/>
      <rect x="95" y="52" width="34" height="25" rx="6" fill="var(--ai-glow)"/>
      <path d="M112 62v5" strokeWidth="4"/>
      <path d="M177 40v13m-6-6h12m-126 15v8m-4-4h8" opacity=".65"/>
    </>}
    </g>
  </svg>;
}

export function AIWorkCards() {
  return <div className="mg-ai-grid">
    {cards.map(({id,title,text}) => <article className="mg-ai-card" key={id} data-art={id}>
      <h3>{title}</h3>
      <p>{text}</p>
      <TileArt kind={id}/>
    </article>)}
  </div>;
}

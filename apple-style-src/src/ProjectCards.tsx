import { useState } from 'react';
import { translateProjectText } from './language';

export type Project = { name: string; what: string; case?: [string, string | null, boolean?][] };

export function CaseBody({ project, german = false }: { project: Project; german?: boolean }) {
  const show = (text: string) => translateProjectText(text, german);
  return <>
    <p className="mg-case-summary">{show(project.what)}</p>
    {project.case && <dl className="mg-case-facts">
      {project.case.map(([label, text, unconfirmed]) => <div key={label} className="mg-case-fact">
        <dt className="cv-ck">{show(label)}</dt>
        {text && <dd>{show(text)}</dd>}
        {unconfirmed && <dd className="cv-confirm">{show('to confirm')}</dd>}
      </div>)}
    </dl>}
  </>;
}

function ProjectCard({ project, number }: { project: Project; number: number }) {
  const [open, setOpen] = useState(false);
  const id = `case-${number}`;
  return <article className="mg-case-card" data-open={open} onKeyDown={event => {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      document.getElementById(id)?.focus({ preventScroll: true });
    }
  }}>
    <button type="button" id={id} className="cv-proj mg-case-toggle" aria-expanded={open} aria-controls={`${id}-details`} onClick={() => setOpen(!open)}>
      <span className="cv-pn">{String(number).padStart(2, '0')}</span>
      <b>{project.name}</b>
      <span className="mg-case-icon" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="m5.5 8 4.5 4.5L14.5 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </span>
    </button>
    <div id={`${id}-details`} role="region" aria-labelledby={id} className="mg-case-panel" aria-hidden={!open} inert={!open}>
      <div className="mg-case-clip">
        <div className="mg-case-text">
          <CaseBody project={project} />
        </div>
      </div>
    </div>
  </article>;
}

export function ProjectCards({ projects }: { projects: Project[] }) {
  return <div className="cv-projgrid mg-case-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} number={index + 1} />)}</div>;
}

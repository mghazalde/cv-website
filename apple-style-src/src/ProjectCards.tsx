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

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { CarouselRail } from './Storefront';

type Role = { id: string; title: string; org: string; start: number[]; end?: number[]; tag: string; place: string; country: string };
type SkillRoles = { name: string | null; roles: string[] };
const tagTone: Record<string, string> = { Lead: 'lilac', QA: 'blue', Release: 'yellow', IT: 'mint' };

export function CareerCards({ roles, de, detail }: { roles: Role[]; de: boolean; detail: (role: Role) => ReactNode }) {
  const [selected, setSelected] = useState(roles[0].id);
  const [skill, setSkill] = useState<SkillRoles>({ name: null, roles: [] });
  useEffect(() => {
    const onSkill = (event: Event) => {
      const match = (event as CustomEvent<SkillRoles>).detail;
      setSkill(match);
      if (match.roles.length) setSelected(match.roles[0]);
    };
    window.addEventListener('cv-skill', onSkill);
    return () => window.removeEventListener('cv-skill', onSkill);
  }, []);
  const active = roles.find(role => role.id === selected) ?? roles[0];
  const roleId = (id: string) => `mg-career-role-${id}`;
  return <div className="mg-career">
    {skill.roles.length > 0 && <p className="cv-hlnote">{de ? 'Hervorgehoben: Rollen für ' : 'Highlighted: roles for '}{skill.name}</p>}
    <CarouselRail id="mg-career" caption={de ? 'Karriere' : 'Career'} de={de} featuredItem={skill.roles.length ? roleId(skill.roles[0]) : undefined}>
      {roles.map(role => <button type="button" key={role.id} id={roleId(role.id)} className="mg-role-card" data-color={tagTone[role.tag]} aria-controls="mg-career-detail" aria-pressed={active.id === role.id} onClick={() => setSelected(role.id)}>
        <span className="mg-role-years">{`${role.start[0]}–${role.end?.[0] ?? (de ? 'heute' : 'present')}`}</span>
        <span className="mg-role-title">{role.title}</span>
        <span className="mg-role-org">{role.org}</span>
        <span className="mg-role-place">{role.place}{', '}{role.country}</span>
        {skill.roles.includes(role.id) && <span className="mg-role-match">{de ? 'Passende Erfahrung' : 'Matching experience'}</span>}
      </button>)}
    </CarouselRail>
    <div id="mg-career-detail" role="region" aria-labelledby={roleId(active.id)}>{detail(active)}</div>
  </div>;
}

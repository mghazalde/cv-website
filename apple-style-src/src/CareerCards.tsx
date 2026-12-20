import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { CarouselRail } from './Storefront';
import aboulFotouh from './brand/aboul-fotouh.png';
import its from './brand/its.png';
import epay from './brand/epay.png';

type Role = { id: string; title: string; org: string; start: number[]; end?: number[]; tag: string; place: string; country: string };
type SkillRoles = { name: string | null; roles: string[] };

const logos = { 'aboul-fotouh': aboulFotouh, its, epay } as const;
// Match the employer, not the dealer manufacturer or the client named on the card.
const employerByRole: Partial<Record<string, keyof typeof logos>> = {
  r1: 'aboul-fotouh', r2: 'its', r3: 'its', r4: 'its', r5: 'epay', r6: 'epay',
};
const roleId = (id: string) => `mg-career-role-${id}`;
const detailId = (id: string) => `mg-career-detail-${id}`;

export function CareerCards({ roles, de, detail }: { roles: Role[]; de: boolean; detail: (role: Role) => ReactNode }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [skill, setSkill] = useState<SkillRoles>({ name: null, roles: [] });
  const focusNext = useRef<string | null>(null);
  const career = useRef<HTMLDivElement>(null);
  // Match the tallest intrinsic cover copy, independent of the reveal panel's height.
  useLayoutEffect(() => {
    const root = career.current;
    if (!root) return;
    const copies = [...root.querySelectorAll<HTMLElement>('.mg-role-copy')];
    const sync = () => {
      const tallest = Math.max(0, ...copies.map(copy => copy.offsetHeight));
      root.style.setProperty('--mg-role-copy-height', `${tallest}px`);
    };
    sync();
    const observer = new ResizeObserver(sync);
    copies.forEach(copy => observer.observe(copy));
    return () => observer.disconnect();
  }, [roles.length]);
  useLayoutEffect(() => {
    if (focusNext.current) {
      document.getElementById(focusNext.current)?.focus({ preventScroll: true });
      focusNext.current = null;
    }
  }, [selected]);
  useEffect(() => {
    const onSkill = (event: Event) => {
      const match = (event as CustomEvent<SkillRoles>).detail;
      setSkill(match);
      if (match.roles.length) setSelected(match.roles[0]);
    };
    window.addEventListener('cv-skill', onSkill);
    return () => window.removeEventListener('cv-skill', onSkill);
  }, []);
  const openRole = (id: string) => {
    focusNext.current = `mg-career-close-${id}`;
    setSelected(id);
  };
  const closeRole = (id: string) => {
    focusNext.current = roleId(id);
    setSelected(null);
  };

  return <div className="mg-career" ref={career}>
    {skill.roles.length > 0 && <p className="cv-hlnote">{de ? 'Hervorgehoben: Rollen für ' : 'Highlighted: roles for '}{skill.name}</p>}
    <CarouselRail id="mg-career" caption={de ? 'Karriere' : 'Career'} de={de} featuredItem={selected ? `${roleId(selected)}-slot` : undefined}>
      {roles.map(role => {
        const employer = employerByRole[role.id];
        const open = selected === role.id;
        const match = skill.roles.includes(role.id);
        return <div key={role.id} id={`${roleId(role.id)}-slot`} className="mg-role-slot" data-revealed={open} data-match={match}>
          <button type="button" id={roleId(role.id)} className="mg-role-card" aria-controls={detailId(role.id)} aria-expanded={open} aria-hidden={open || undefined} tabIndex={open ? -1 : undefined} onClick={() => openRole(role.id)}>
            <span className="mg-role-copy">
            <span className="mg-role-years">{`${role.start[0]}–${role.end?.[0] ?? (de ? 'heute' : 'present')}`}</span>
            <span className="mg-role-title">{role.title}</span>
            <span className="mg-role-org">{role.org}</span>
            <span className="mg-role-place">{role.place}{', '}{role.country}</span>
            {match && !open && <span className="mg-role-match">{de ? 'Passende Erfahrung' : 'Matching experience'}</span>}
            </span>
            {employer && <span className="mg-role-brand" data-company={employer} aria-hidden="true"><img src={logos[employer]} alt="" draggable={false}/></span>}
            <span className="mg-role-open" aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M10 4.75v10.5M4.75 10h10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></span>
          </button>
          <div className="mg-role-reveal" id={detailId(role.id)} role="region" aria-label={role.title} hidden={!open} onKeyDown={event => {
            if (event.key === 'Escape') { event.preventDefault(); closeRole(role.id); }
          }}>
            {open && <>
              <div className="mg-role-reveal-bar">
                <span>{match ? (de ? 'Passende Erfahrung' : 'Matching experience') : (de ? 'Rollenbeschreibung' : 'Role details')}</span>
                <button id={`mg-career-close-${role.id}`} type="button" className="mg-role-close" aria-label={de ? 'Rollenbeschreibung schließen' : 'Close role details'} onClick={() => closeRole(role.id)}>
                  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true"><path d="m5.9 5.9 8.2 8.2m0-8.2-8.2 8.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
                </button>
              </div>
              {detail(role)}
            </>}
          </div>
        </div>;
      })}
    </CarouselRail>
  </div>;
}

import { Illustration } from './Storefront';
import istqbLogo from './brand/istqb-ctfl.png';

const groups = [
  { id: 'education', title: 'Certifications and education', cards: [
    { id: 'istqb', title: 'ISTQB CTFL', text: 'ISTQB Certified Tester Foundation Level (CTFL)', art: 'checklist', tone: 'blue' },
    { id: 'itil', title: 'ITIL v3 Foundation', text: 'ITIL v3 Foundation Certificate in IT Service Management', art: 'toolbox', tone: 'mint' },
    { id: 'degree', title: 'Engineering degree', text: 'B.Sc. Mechanical Power Engineering, Alexandria University, Dec 2004', art: 'book', tone: 'lilac' },
  ] },
  { id: 'recognition', title: 'Recognition', cards: [
    { id: 'award', title: 'Migration award', text: 'Honor Award for completing the Sybase-to-Oracle database migration project.', art: 'medal', tone: 'yellow' },
    { id: 'cmmi', title: 'CMMI audit preparation', text: 'Coordinated CMMI audit preparation, supporting progression from Maturity Level 3 to Level 5.', art: 'chart', tone: 'rose' },
  ] },
] as const;

export function CredentialCards() {
  return <div className="mg-credential-groups">
    {groups.map(({ id, title, cards }) => <section className="mg-credential-group" key={id} aria-labelledby={`mg-credential-${id}`}>
      <h3 className="mg-credential-group-title" id={`mg-credential-${id}`}>{title}</h3>
      <div className="mg-credential-grid" data-group={id}>
        {cards.map(card => <article className="mg-credential-card" key={card.id} data-tone={card.tone}>
          <div className="mg-credential-copy"><h4>{card.title}</h4><p>{card.text}</p></div>
          {card.id === 'istqb'
            ? <div className="mg-credential-art mg-credential-art-logo"><img src={istqbLogo} width={355} height={269} alt=""/></div>
            : <div className="mg-credential-art"><Illustration kind={card.art}/></div>}
        </article>)}
      </div>
    </section>)}
  </div>;
}

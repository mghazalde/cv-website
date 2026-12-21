import { Illustration } from './Storefront';

type Contact = {
  id: string;
  title: string;
  text: string;
  tone: string;
  art: 'pin' | 'mail' | 'linkedin' | 'github' | 'pdf';
  href?: string;
  label?: string;
  external?: boolean;
  download?: string;
};

const entries: Contact[] = [
  { id: 'location', title: 'Location', text: 'Munich, Germany (CET / CEST)', tone: 'blue', art: 'pin' },
  { id: 'email', title: 'Email', text: 'm.aa.ghazal@gmail.com', tone: 'mint', art: 'mail', href: 'mailto:m.aa.ghazal@gmail.com', label: 'Send an email' },
  { id: 'linkedin', title: 'LinkedIn', text: 'mohamed-ghazal-309595194', tone: 'lilac', art: 'linkedin', href: 'https://www.linkedin.com/in/mohamed-ghazal-309595194', label: 'LinkedIn profile', external: true },
  { id: 'github', title: 'GitHub', text: 'mghazalde', tone: 'yellow', art: 'github', href: 'https://github.com/mghazalde', label: 'GitHub profile', external: true },
  { id: 'cv', title: 'Download CV', text: 'PDF document', tone: 'rose', art: 'pdf', href: '/Mohamed_Ghazal_CV.pdf', label: 'Download CV (PDF)', download: 'Mohamed_Ghazal_CV.pdf' },
];

export function ContactCards() {
  return <section className="mg-contact-cards" aria-labelledby="contact">
    <h3 id="contact" className="mg-credential-group-title">Contact</h3>
    <div className="mg-credential-grid mg-contact-grid" data-group="contact">
      {entries.map(({id, title, text, tone, art, href, label, external, download}) => {
        const props = {className: 'mg-credential-card mg-contact-card', 'data-tone': tone, 'data-contact': id};
        const content = <>
          <div className="mg-credential-copy"><h4>{title}</h4><p>{text}</p></div>
          <div className="mg-credential-art"><Illustration kind={art}/></div>
        </>;
        return href
          ? <a {...props} key={id} href={href} aria-label={label} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} download={download}>{content}</a>
          : <article {...props} key={id}>{content}</article>;
      })}
    </div>
  </section>;
}

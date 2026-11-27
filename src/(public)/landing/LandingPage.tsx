import { useEffect, useState } from 'react';
import SEO from '@/components/SEO';
import { initTracking } from '@/lib/enquiry';
import EnquiryForm from './EnquiryForm';
import {
  CLIENTS, CONTACT, FIRM_NAME, FIRM_STATS, IMAGES, OFFICES, OTHER_SERVICE, SERVICES, STATS, STEPS, TEAM, TEAM_NAME, TEAM_TAGLINE,
} from './content';
import '@/styles/landing.css';

export default function LandingPage() {
  const [service, setService] = useState('');

  useEffect(() => {
    initTracking();
  }, []);

  const pick = (v: string) => () => setService(v);

  return (
    <div className="ec" id="top">
      <SEO
        title={`${TEAM_NAME} | ${TEAM_TAGLINE}`}
        description={`${TEAM_NAME} advises foreign companies, investors and individuals on legal matters in China, in English, French, German and Chinese.`}
        siteName={TEAM_NAME}
        image={IMAGES.share}
      />

      <header className="ec-header">
        <div className="ec-wrap">
          <a className="ec-brand" href="#top" aria-label={`${TEAM_NAME} home`}>
            <span>
              <img className="ec-logo" src={IMAGES.logo} alt={TEAM_NAME} width={1194} height={408} />
              <span className="ec-tagline">{TEAM_TAGLINE}</span>
            </span>
          </a>
          <nav className="ec-nav" aria-label="Page sections">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#team">Our Team</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="ec-btn ec-btn-primary ec-btn-sm" href="#enquiry">
            <span className="ec-long">Book a Consultation</span>
            <span className="ec-short">Book a call</span>
          </a>
        </div>
      </header>

      <main>
        <section className="ec-hero">
          <div className="ec-hero-img" aria-hidden="true" />
          <div className="ec-hero-shade" />
          <div className="ec-wrap">
            <p className="ec-eyebrow">Your China legal team in Guangzhou</p>
            <h1 className="ec-display">Legal Services in China for International Businesses</h1>
            <p className="ec-lead">
              Chinese legal professionals and foreign lawyers working together for foreign companies, investors and individuals with legal matters in China.
            </p>
            <div className="ec-actions">
              <a className="ec-btn ec-btn-primary" href="#enquiry">Book a Consultation</a>
              <a className="ec-btn ec-btn-outline" href="#contact">Contact Our Legal Team</a>
            </div>
            <p className="ec-langs"><b>We work in</b>English · French · German · Chinese</p>
          </div>
          <div className="ec-wrap">
            <div className="ec-stats">
              {STATS.map((s) => (
                <div className="ec-stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-section ec-paper" id="about">
          <div className="ec-wrap ec-split">
            <div>
              <p className="ec-eyebrow">About our team</p>
              <h2 className="ec-h1">China law with an international perspective</h2>
              <p className="ec-quote">Knowledge of China&apos;s legal system, combined with international education and practice.</p>
            </div>
            <div>
              <p className="ec-body">
                We assist foreign-invested enterprises, international businesses, business owners, investors and foreign individuals conducting business or managing legal affairs in China. Our team brings together Chinese legal professionals and foreign lawyers, combining knowledge of China&apos;s legal system with international education, overseas professional training and legal practice experience.
              </p>
              <p className="ec-body">
                Our multilingual capabilities in English, French, German and Chinese support communication with clients from different jurisdictions and business backgrounds.
              </p>
            </div>
          </div>
          <div className="ec-wrap">
            <img className="ec-group" src={IMAGES.teamSeated} alt={`The ${TEAM_NAME} team`} width={1280} height={854} loading="lazy" />
          </div>
        </section>

        <section className="ec-section" id="services">
          <div className="ec-wrap">
            <p className="ec-eyebrow">Legal services</p>
            <h2 className="ec-h1">How we assist international clients</h2>
            <p className="ec-lead" style={{ marginBottom: 48 }}>Domestic and cross-border matters, from first contract to final dispute.</p>
            <div className="ec-grid">
              {SERVICES.map((s, i) => (
                <article className="ec-card" key={s.value}>
                  <div className="ec-card-num">§ {String(i + 1).padStart(2, '0')}</div>
                  <h3 className="ec-h3">{s.title}</h3>
                  <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  <a className="ec-link" href="#enquiry" onClick={pick(s.value)}>Enquire →</a>
                </article>
              ))}
              <article className="ec-card ec-service-hint">
                <div className="ec-card-num">§</div>
                <h3 className="ec-h3">Not sure which applies?</h3>
                <p>Describe your situation and we will identify the relevant practice area.</p>
                <a className="ec-link" href="#enquiry" onClick={pick(OTHER_SERVICE)}>Describe your matter →</a>
              </article>
            </div>
          </div>
        </section>

        <section className="ec-section ec-paper" id="team">
          <div className="ec-wrap">
            <p className="ec-eyebrow">Who you will work with</p>
            <h2 className="ec-h1">Our Team</h2>
            <img className="ec-group" src={IMAGES.teamStanding} alt={`Members of the ${TEAM_NAME} team standing together`} width={1280} height={854} loading="lazy" />
            <div className="ec-team">
              {TEAM.map((m, i) => (
                // Placeholder entries are identical, so the position is the only stable key.
                <article className="ec-member" key={i}>
                  {m.photo
                    ? <img className="ec-member-photo" src={m.photo} alt={m.name} loading="lazy" />
                    : <div className="ec-member-photo ec-member-pending">Photo to follow</div>}
                  <h3 className="ec-h3">{m.name}</h3>
                  <p className="ec-member-title">{m.title}</p>
                  <dl>
                    <dt>Qualifications</dt>
                    <dd>{m.qualifications}</dd>
                    <dt>Areas of focus</dt>
                    <dd>{m.focus}</dd>
                  </dl>
                  {m.linkedin && (
                    <a className="ec-member-link" href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>LinkedIn →</a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-section ec-raised" id="firm">
          <div className="ec-wrap ec-split">
            <div>
              <p className="ec-eyebrow">The firm we are part of</p>
              <h2 className="ec-h1">About {FIRM_NAME}</h2>
            </div>
            <div>
              <p className="ec-body">
                Founded in 1993 and headquartered in Beijing, {FIRM_NAME} has developed into an integrated law firm with a global vision and a network of 12 offices across China and overseas. With a broad range of legal expertise and an international outlook, the firm provides legal services to businesses and individuals with interests in China and beyond.
              </p>
              <div className="ec-stats">
                {FIRM_STATS.map((s) => (
                  <div className="ec-stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
                ))}
              </div>
              <div className="ec-offices">
                {OFFICES.map((o) => <span key={o}>{o}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="ec-section">
          <div className="ec-wrap ec-split">
            <div>
              <p className="ec-eyebrow">Clients we assist</p>
              <h2 className="ec-h1">Who we work with</h2>
              <p className="ec-lead">Whether you operate in China or trade with it, we can assist.</p>
            </div>
            <ul className="ec-clients">
              {CLIENTS.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </section>

        <section className="ec-section ec-paper" id="process">
          <div className="ec-wrap">
            <p className="ec-eyebrow">How the enquiry process works</p>
            <h2 className="ec-h1">From first message to engagement</h2>
            <div className="ec-steps" style={{ marginTop: 48 }}>
              {STEPS.map((s) => (
                <div className="ec-step" key={s.n}>
                  <div className="ec-step-num">{s.n}</div>
                  <h3 className="ec-h3">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <div className="ec-cta-band">
              <p>Have a legal matter in China? Start with step one.</p>
              <a className="ec-btn ec-btn-outline" href="#enquiry">Book a Consultation</a>
            </div>
          </div>
        </section>

        <section className="ec-section" id="enquiry">
          <div className="ec-wrap ec-split" id="contact">
            <div>
              <p className="ec-eyebrow">Book a consultation</p>
              <h2 className="ec-h1">Tell us about your matter</h2>
              <p className="ec-lead" style={{ marginBottom: 48 }}>Send a short description and we will reply to arrange a consultation.</p>
              <div className="ec-info">
                <div className="ec-info-block">
                  <h4>Email</h4>
                  <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
                </div>
                <div className="ec-info-block">
                  <h4>Telephone / WhatsApp</h4>
                  <p><a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a></p>
                  <p className="zh"><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp →</a></p>
                </div>
                {CONTACT.linkedin && (
                  <div className="ec-info-block">
                    <h4>LinkedIn</h4>
                    <p><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">Follow us on LinkedIn →</a></p>
                  </div>
                )}
                <div className="ec-info-block">
                  <h4>Office</h4>
                  <p>{CONTACT.addressEn}</p>
                  <p className="zh" lang="zh-CN">{CONTACT.addressZh}</p>
                </div>
                <div className="ec-info-block">
                  <h4>Languages</h4>
                  <p>English · French · German · Chinese</p>
                </div>
              </div>
            </div>
            <EnquiryForm service={service} onServiceChange={setService} />
          </div>
        </section>
      </main>

      <footer className="ec-footer">
        <div className="ec-wrap">
          <img className="ec-logo" src={IMAGES.logo} alt={TEAM_NAME} width={1194} height={408} loading="lazy" />
          {CONTACT.linkedin && (
            <a className="ec-link" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          )}
          <div className="ec-legal">
            <p>© {new Date().getFullYear()} {TEAM_NAME}</p>
            <p className="ec-legal-small">Services are provided by lawyers of {FIRM_NAME}</p>
          </div>
        </div>
      </footer>

      <a className="ec-wa" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
        </svg>
        WhatsApp us
      </a>
    </div>
  );
}

import { useEffect, useState } from 'react';
import SEO from '@/components/SEO';
import { initTracking } from '@/lib/enquiry';
import EnquiryForm from './EnquiryForm';
import { CLIENTS, CONTACT, OFFICES, OTHER_SERVICE, REASONS, SERVICES, STATS, STEPS } from './content';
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
        title="Legal Services in China for International Businesses | East & Concord Partners"
        description="The Foreign Legal Affairs Department of East & Concord Partners in Guangzhou advises foreign companies, investors and individuals on legal matters in China, in English, French, German and Chinese."
        siteName="East & Concord Partners"
        image="/guangzhou-skyline.png"
      />

      <header className="ec-header">
        <div className="ec-wrap">
          <a className="ec-brand" href="#top" aria-label="East & Concord Partners home">
            <span className="ec-wordmark">EAST &amp; CONCORD<small>PARTNERS · FOREIGN LEGAL AFFAIRS</small></span>
          </a>
          <nav className="ec-nav" aria-label="Page sections">
            <a href="#about">About</a>
            <a href="#services">Services</a>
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
            <p className="ec-eyebrow">Foreign Legal Affairs Department · Guangzhou</p>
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
              <p className="ec-eyebrow">About the firm</p>
              <h2 className="ec-h1">An integrated law firm with a global vision</h2>
              <p className="ec-quote">Knowledge of China&apos;s legal system, combined with international education and practice.</p>
            </div>
            <div>
              <p className="ec-body">
                Founded in 1993 and headquartered in Beijing, East &amp; Concord Partners has developed into an integrated law firm with a global vision and a network of 12 offices across China and overseas. With a broad range of legal expertise and an international outlook, the firm provides legal services to businesses and individuals with interests in China and beyond.
              </p>
              <p className="ec-body">
                The <strong>Foreign Legal Affairs Department</strong> focuses on assisting foreign-invested enterprises, international businesses, business owners, investors and foreign individuals conducting business or managing legal affairs in China. It brings together Chinese legal professionals and foreign lawyers, combining knowledge of China&apos;s legal system with international education, overseas professional training and legal practice experience.
              </p>
              <p className="ec-body">
                The team&apos;s multilingual capabilities in English, French, German and Chinese support communication with clients from different jurisdictions and business backgrounds.
              </p>
              <div className="ec-offices">
                {OFFICES.map((o) => <span key={o}>{o}</span>)}
              </div>
            </div>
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
                <p>Describe your situation and the department will identify the relevant practice area.</p>
                <a className="ec-link" href="#enquiry" onClick={pick(OTHER_SERVICE)}>Describe your matter →</a>
              </article>
            </div>
          </div>
        </section>

        <section className="ec-section ec-paper">
          <div className="ec-wrap">
            <p className="ec-eyebrow">Why work with our department</p>
            <h2 className="ec-h1">A team built for foreign clients</h2>
            <div className="ec-reasons">
              {REASONS.map((r) => (
                <div className="ec-reason" key={r.numeral}><b>{r.numeral}</b><p>{r.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-section ec-raised">
          <div className="ec-wrap ec-split">
            <div>
              <p className="ec-eyebrow">Clients we assist</p>
              <h2 className="ec-h1">Who we work with</h2>
              <p className="ec-lead">Whether you operate in China or trade with it, the department can assist.</p>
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
              <p className="ec-lead" style={{ marginBottom: 48 }}>Send a short description and the team will reply to arrange a consultation.</p>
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
          <span className="ec-brand"><span className="ec-wordmark">EAST &amp; CONCORD</span></span>
          <p>© {new Date().getFullYear()} East &amp; Concord Partners · Foreign Legal Affairs Department, Guangzhou</p>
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

import { useState, type FormEvent } from 'react';
import { CONTACT, OTHER_SERVICE, SERVICES } from './content';
import { submitEnquiry, type SubmitResult } from '@/lib/enquiry';

interface Props {
  service: string;
  onServiceChange: (v: string) => void;
  onOpenPrivacy: () => void;
}

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done'; via: SubmitResult } | { kind: 'error' };

export default function EnquiryForm({ service, onServiceChange, onOpenPrivacy }: Props) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    setStatus({ kind: 'sending' });
    try {
      const via = await submitEnquiry({
        name: get('name'),
        company: get('company'),
        email: get('email'),
        phone: get('phone'),
        country: get('country'),
        service: get('service'),
        matter: get('matter'),
      });
      setStatus({ kind: 'done', via });
    } catch {
      setStatus({ kind: 'error' });
    }
  }

  if (status.kind === 'done') {
    return (
      <div className="ec-form-panel" role="status">
        <div className="ec-success">
          <div className="ec-success-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
              <path d="M4 12l5 5L20 6" />
            </svg>
          </div>
          <h3 className="ec-h2" style={{ margin: 0 }}>
            {status.via === 'sent' ? 'Thank you. Your enquiry has been sent.' : 'Almost done. Please send the email.'}
          </h3>
          <p className="ec-body" style={{ margin: 0, color: 'var(--muted-on-navy)' }}>
            {status.via === 'sent'
              ? 'Our team will review your matter and contact you to arrange a consultation.'
              : 'Your email app should have opened with your enquiry ready to send. If it did not, email us directly at '}
            {status.via === 'mailto' && <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>}
            {status.via === 'sent' && (
              <>
                {' '}For anything urgent, email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </>
            )}
          </p>
          <button type="button" className="ec-btn ec-btn-outline" style={{ alignSelf: 'flex-start' }} onClick={() => setStatus({ kind: 'idle' })}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const sending = status.kind === 'sending';

  return (
    <div className="ec-form-panel">
      <h3 className="ec-h2">Enquiry form</h3>
      <p className="ec-disclaimer">
        Submitting this form does not create a lawyer-client relationship. Please do not include confidential details.
      </p>
      <p className="ec-form-note" style={{ marginBottom: 32 }}>
        Fields marked <span style={{ color: 'var(--gold-500)' }}>*</span> are required.
      </p>
      <form className="ec-form" onSubmit={onSubmit}>
        <label className="ec-field">
          <span className="ec-label">Full name <em>*</em></span>
          <input className="ec-input" name="name" required autoComplete="name" placeholder="Jane Smith" />
        </label>
        <label className="ec-field">
          <span className="ec-label">Company name <i>(optional)</i></span>
          <input className="ec-input" name="company" autoComplete="organization" placeholder="Company Ltd." />
        </label>
        <label className="ec-field">
          <span className="ec-label">Business email address <em>*</em></span>
          <input className="ec-input" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" />
        </label>
        <label className="ec-field">
          <span className="ec-label">Telephone / WhatsApp <em>*</em></span>
          <input className="ec-input" name="phone" type="tel" required autoComplete="tel" placeholder="+44 20 0000 0000" />
        </label>
        <label className="ec-field">
          <span className="ec-label">Country <em>*</em></span>
          <input className="ec-input" name="country" required autoComplete="country-name" placeholder="United Kingdom" />
        </label>
        <label className="ec-field">
          <span className="ec-label">Legal service required <em>*</em></span>
          <select className="ec-input" name="service" required value={service} onChange={(e) => onServiceChange(e.target.value)}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.value} value={s.value}>{s.value}</option>
            ))}
            <option value={OTHER_SERVICE}>{OTHER_SERVICE}</option>
          </select>
        </label>
        <label className="ec-field ec-field-full">
          <span className="ec-label">Brief description of the legal matter <em>*</em></span>
          <textarea className="ec-input" name="matter" required placeholder="Parties involved, location in China, what you need help with" />
        </label>
        {status.kind === 'error' && (
          <div className="ec-field-full" role="alert">
            <span className="ec-field-error">
              Sorry, your enquiry could not be sent. Please email {CONTACT.email} or call {CONTACT.phoneDisplay}.
            </span>
          </div>
        )}
        <div className="ec-field-full">
          <button className="ec-btn ec-btn-primary ec-btn-block" type="submit" disabled={sending} aria-busy={sending}>
            {sending ? 'Sending…' : 'Submit Enquiry'}
          </button>
          <p className="ec-form-note" style={{ marginTop: 16 }}>
            How we handle your information: <button type="button" className="ec-textbtn" onClick={onOpenPrivacy}>Privacy Notice</button>
          </p>
        </div>
      </form>
    </div>
  );
}

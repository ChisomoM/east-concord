// Page copy, from the client brief (East and Concord-google ads 20261110.docx) and later change requests.

/** Taken from the supplied logo. The static link-preview tags in index.html repeat it. */
export const TEAM_NAME = 'JurisVela';
export const TEAM_TAGLINE = 'China Legal for International Business';
export const FIRM_NAME = 'East & Concord Partners';

/** Files in public/brand, made from the client images in public/Images. */
export const IMAGES = {
  logo: '/brand/jurisvela-logo-gold.png',
  share: '/brand/share.jpg',
  teamSeated: '/brand/team-seated.jpg',
  teamStanding: '/brand/team-standing.jpg',
};

export const CONTACT = {
  email: 'contact@jurisvela.com',
  phoneDisplay: '+86 191 9554 7807',
  phoneTel: '+8619195547807',
  whatsapp: 'https://wa.me/8619195547807',
  addressEn: '39/F Central Tower, No. 5 Xiancun Road, Tianhe District, Guangzhou 51063, P.R. China',
  addressZh: '广东省广州市天河区冼村路5号凯华国际中心39楼天达共和律所',
};

export const OFFICES = [
  'Beijing', 'Shanghai', 'Shenzhen', 'Guangzhou', 'Wuhan', 'Hangzhou',
  'Chengdu', 'Nanjing', "Xi'an", 'Hong Kong', 'Vancouver',
];

export const STATS = [
  { value: '4', label: 'Working languages' },
  { value: '7', label: 'Practice areas for foreign clients' },
];

export const FIRM_STATS = [
  { value: '1993', label: 'Founded in Beijing' },
  { value: '12', label: 'Offices in China and overseas' },
];

export interface Service {
  /** Value used in the form dropdown. */
  value: string;
  title: string;
  items: string[];
}

export const SERVICES: Service[] = [
  { value: 'Commercial disputes', title: 'Commercial Disputes', items: ['Contractual and business disputes', 'Shareholder and corporate disputes', 'Debt recovery', 'Litigation and arbitration matters', 'Disputes involving foreign-invested enterprises'] },
  { value: 'Legal document drafting and review', title: 'Document Drafting & Review', items: ['Commercial and supply contracts', 'Procurement agreements', 'NDAs and NNN agreements', 'Joint venture and shareholder agreements', 'Distribution and agency agreements', 'Legal opinions and memoranda'] },
  { value: 'Dispute resolution', title: 'Dispute Resolution', items: ['Negotiation and settlement', 'Mediation', 'Arbitration assistance', 'Litigation support', 'Cross-border dispute management'] },
  { value: 'Corporate and commercial advisory', title: 'Corporate & Commercial Advisory', items: ['Company establishment in China', 'Foreign investment', 'Corporate restructuring', 'Mergers and acquisitions', 'Corporate governance', 'Regulatory and operational compliance'] },
  { value: 'Intellectual property', title: 'Intellectual Property', items: ['Trademark registration and protection', 'Patent-related assistance', 'Copyright', 'IP licensing', 'Intellectual property disputes'] },
  { value: 'Employment and labour law', title: 'Employment & Labour Law', items: ['Employment contracts', 'Labour disputes', 'Termination and severance matters', 'Workplace policies and employment compliance'] },
  { value: 'Cross-border transactions', title: 'Cross-Border Transactions', items: ['International trade agreements', 'Cross-border commercial transactions', 'Foreign investment transactions', 'China-related legal due diligence'] },
];

export const OTHER_SERVICE = 'Other / not sure';

/** Shown in the Legal Notice pop-up. Text supplied by the client. */
export const LEGAL = [
  'JurisVela is an international legal team within East & Concord Partners, providing legal services in China and advising on cross-border matters.',
  'JurisVela is not a separate law firm or legal entity.',
  'The information on this website is provided for general informational purposes only and does not constitute legal advice.',
  'Contacting us through this website does not establish a lawyer-client relationship. Any engagement is subject to conflict checks, acceptance of instructions and agreed terms of engagement.',
];

/** Shown in the Privacy Notice pop-up. Text supplied by the client. */
export const PRIVACY = {
  updated: '30 November 2026',
  intro: 'JurisVela is an international legal team within East & Concord Partners. This notice explains how personal information collected through our website is handled.',
  sections: [
    { heading: 'Information we collect', text: 'We may collect your name, contact details, organisation, information provided in your enquiries and technical information relating to your use of our website.' },
    { heading: 'Use of personal information', text: 'We use personal information to respond to enquiries, assess potential engagements, conduct conflict checks, maintain website security and comply with applicable legal and professional obligations.' },
    { heading: 'Confidentiality and disclosure', text: 'Access to personal information is restricted to authorised personnel and, where necessary, service providers. Information may also be disclosed where required by law or professional obligations.' },
    { heading: 'Retention and security', text: 'We take reasonable measures to protect personal information and retain it only for as long as necessary for the purposes for which it was collected, subject to applicable legal and professional requirements.' },
    { heading: 'Your rights', text: 'In accordance with applicable law, you may request access to, correction or deletion of your personal information, withdraw your consent where applicable, or exercise other statutory rights.' },
  ],
  contactText: 'For enquiries concerning privacy or the handling of your personal information, please contact us at:',
  contactEmail: CONTACT.email,
};

export const CLIENTS = [
  'Foreign-invested enterprises operating in China',
  'International companies trading with or investing in China',
  'Foreign investors and entrepreneurs',
  'Importers, exporters and international trading companies',
  'Manufacturers, suppliers and distributors',
  'Individuals requiring legal assistance in China',
];

export const STEPS = [
  { n: '01', title: 'Initial enquiry', text: 'Send an email or the form below with a short description of the legal matter.' },
  { n: '02', title: 'Initial review', text: 'We review your enquiry and identify the relevant practice area.' },
  { n: '03', title: 'Consultation', text: 'We discuss the matter, your objectives and the proposed scope of legal work.' },
  { n: '04', title: 'Engagement', text: 'Once the engagement terms are agreed, we begin the legal work.' },
];

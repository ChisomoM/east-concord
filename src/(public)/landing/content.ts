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
  /** To be replaced with the team inbox address. */
  email: 'Karen-chipita@east-concord.com',
  phoneDisplay: '+86 191 9554 7807',
  phoneTel: '+8619195547807',
  whatsapp: 'https://wa.me/8619195547807',
  /** Team LinkedIn page. The links stay hidden while this is empty. */
  linkedin: '',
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

export interface TeamMember {
  name: string;
  title: string;
  qualifications: string;
  focus: string;
  /** Path under public/, e.g. "/team/jane-smith.jpg". A blank box shows while empty. */
  photo?: string;
  linkedin?: string;
}

const PENDING_MEMBER: TeamMember = {
  name: '[Name]',
  title: '[Title]',
  qualifications: '[Qualifications]',
  focus: '[Areas of focus]',
};

/** Replace each entry as the member sends their photo and bio. */
export const TEAM: TeamMember[] = [
  PENDING_MEMBER,
  PENDING_MEMBER,
  PENDING_MEMBER,
  PENDING_MEMBER,
  PENDING_MEMBER,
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

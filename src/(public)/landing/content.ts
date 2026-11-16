// All page copy comes from the client brief (East and Concord-google ads 20261110.docx).

export const CONTACT = {
  email: 'Karen-chipita@east-concord.com',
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
  { value: '1993', label: 'Founded in Beijing' },
  { value: '12', label: 'Offices in China and overseas' },
  { value: '4', label: 'Working languages' },
  { value: '7', label: 'Practice areas for foreign clients' },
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

export const REASONS = [
  { numeral: 'I', text: 'Experience assisting foreign businesses and international clients.' },
  { numeral: 'II', text: "Knowledge of China's legal and commercial environment." },
  { numeral: 'III', text: 'Support on domestic and cross-border legal matters.' },
  { numeral: 'IV', text: 'Access to legal professionals across relevant practice areas.' },
  { numeral: 'V', text: 'Clear communication and a professional approach to client matters.' },
];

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
  { n: '02', title: 'Initial review', text: 'The department reviews the enquiry and identifies the relevant practice area.' },
  { n: '03', title: 'Consultation', text: "The team discusses the matter, the client's objectives and the proposed scope of legal work." },
  { n: '04', title: 'Engagement', text: 'Once the engagement terms are agreed, the firm begins the legal work.' },
];

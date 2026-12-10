// All copy for the site lives here. Run `npm run pages` after editing.
// Facts about the advocate come from the client's brief only: name, Advocate-on-Record standing,
// the four practice areas and the courts. Anything else is general legal information.

export const site = {
  name: 'Aakarshan Aditya',
  firm: 'Aakarshan Aditya Law Chambers',
  role: 'Advocate-on-Record',
  court: 'Supreme Court of India',
  city: 'New Delhi',
  url: 'https://aakarshanaditya.in',
  // Fill these in when the client sends them; empty values are simply not shown.
  phone: '+91 99710 60333',
  email: 'aakarshanofficial@gmail.com',
  address: '',
  linkedin: 'https://www.linkedin.com/in/aakarshanaditya/',
  formEndpoint: '',
};

export const nav = [
  { label: 'Chambers', href: '/' },
  { label: 'The Advocate', href: '/about/' },
  { label: 'Practice', href: '/practice/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Contact', href: '/contact/' },
];

export const statement =
  'In the Supreme Court of India, only an Advocate-on-Record may file a matter and act for a party. Aakarshan Aditya is one, and the chambers bring that discipline to every court they appear in.';

// Practice areas, matters and statutes follow the verified blocks of CONTENT/inex-aakarshan-aditya-v1.json
// (court records). Only the Acts are named; no provision is quoted.
export const practice = [
  {
    slug: 'supreme-court-appeals',
    title: 'Supreme Court Appeals & SLPs',
    short: 'Special Leave Petitions, Civil Appeals and Transfer Petitions, filed and conducted on record.',
    intro:
      'Most of the chambers’ work is in the Supreme Court of India. As an Advocate-on-Record, Aakarshan Aditya files and conducts Special Leave Petitions, Civil Appeals and Transfer Petitions against the decisions of courts and tribunals below.',
    points: [
      ['Special Leave Petitions (Civil)', 'Petitions under Article 136 against judgments and orders of High Courts and tribunals in civil disputes.'],
      ['Civil Appeals', 'Appeals heard by the Supreme Court after leave is granted, and statutory Appeals.'],
      ['Transfer Petitions', 'Petitions to move a case from a court in one State to a court in another.'],
      ['Review and Curative Petitions', 'Petitions asking the Court to reconsider its own judgment, within the narrow limits the law allows.'],
      ['Filing on record', 'Drafting, filing, curing of defects and conduct of the matter, for which the Advocate-on-Record answers to the Court.'],
    ],
    laws: ['Constitution of India', 'Supreme Court Rules, 2013', 'Code of Civil Procedure, 1908', 'Limitation Act, 1963'],
  },
  {
    slug: 'criminal-litigation',
    title: 'Criminal Litigation',
    short: 'Criminal Special Leave Petitions and Appeals in the Supreme Court, and Quashing before the High Court.',
    intro:
      'A criminal case puts liberty and reputation at stake from the first day. The chambers act in Special Leave Petitions (Criminal), Criminal Appeals and Transfer Petitions before the Supreme Court, and in Quashing and other criminal petitions before the High Court.',
    points: [
      ['Special Leave Petitions (Criminal)', 'Petitions to the Supreme Court against orders and judgments in criminal cases.'],
      ['Criminal Appeals', 'Appeals before the Supreme Court against conviction, acquittal and sentence.'],
      ['Transfer Petitions', 'Transfer of criminal cases from one State to another.'],
      ['Quashing', 'Petitions before the High Court to quash FIRs and proceedings that are an abuse of the process of court.'],
      ['Criminal Miscellaneous Petitions', 'Other criminal petitions and applications before the High Court.'],
    ],
    laws: ['Bharatiya Nyaya Sanhita, 2023', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'Bharatiya Sakshya Adhiniyam, 2023'],
  },
  {
    slug: 'writ-high-court-matters',
    title: 'Writ & High Court Matters',
    short: 'Civil and Criminal Writ Petitions before the High Court and the Supreme Court.',
    intro:
      'When a public authority acts without power, without hearing or without reason, the remedy is a Writ. The chambers file and argue Writ Petitions, both Civil and Criminal, before the High Court and the Supreme Court, on constitutional questions and the enforcement of fundamental rights.',
    points: [
      ['Writ Petitions (Civil)', 'Petitions against orders and inaction of governments, statutory bodies and tribunals.'],
      ['Writ Petitions (Criminal)', 'Petitions in criminal matters, including those that concern personal liberty.'],
      ['Fundamental rights', 'Petitions for the enforcement of fundamental rights under the Constitution of India.'],
      ['Family matters in Writ jurisdiction', 'Writ Petitions that arise out of family disputes.'],
      ['From High Court to Supreme Court', 'Special Leave Petitions against High Court judgments, filed on record by the chambers.'],
    ],
    laws: ['Constitution of India'],
  },
  {
    slug: 'civil-miscellaneous-litigation',
    title: 'Civil & Miscellaneous Litigation',
    short: 'Contempt, Review and Curative Petitions, and civil petitions before the High Court and the Supreme Court.',
    intro:
      'A judgment is not always the end of a case. The chambers act in Contempt, Review and Curative Petitions before the Supreme Court and the High Court, and in miscellaneous civil petitions before the High Court.',
    points: [
      ['Contempt Petitions', 'Petitions to enforce orders that have not been obeyed, and their defence.'],
      ['Review Petitions', 'Petitions asking a court to correct an error apparent on the face of its own judgment.'],
      ['Curative Petitions', 'The last remedy in the Supreme Court after a Review Petition is dismissed.'],
      ['Civil Miscellaneous Petitions', 'Civil petitions and applications before the High Court.'],
    ],
    laws: ['Code of Civil Procedure, 1908', 'Limitation Act, 1963', 'Indian Contract Act, 1872'],
  },
  {
    slug: 'commercial-recovery',
    title: 'Commercial Recovery',
    short: 'Recovery Suits and contract enforcement before the District Courts, and company matters before the High Court.',
    intro:
      'An unpaid debt is a claim with a limitation clock running. The chambers conduct Civil Suits for commercial recovery before the District Courts, and Company and insolvency petitions before the High Court.',
    points: [
      ['Recovery Suits', 'Civil Suits for recovery of money before the District Courts.'],
      ['Contract enforcement', 'Suits to enforce contractual obligations, including specific performance.'],
      ['Company petitions', 'Company and insolvency petitions before the High Court.'],
      ['Corporate obligations', 'Disputes over obligations that arise under company law.'],
    ],
    laws: ['Indian Contract Act, 1872', 'Specific Relief Act, 1963', 'Companies Act, 2013'],
  },
];

export const steps = [
  ['The brief', 'You tell us what happened and what you need. We read every paper you have before we say what we think.'],
  ['The record', 'Orders, pleadings and documents are put in sequence. A case argued from a complete record is argued once.'],
  ['The draft', 'The petition, suit or reply is drafted in the chambers, with each statement tied to a document.'],
  ['The filing', 'The matter is filed in the right court, defects are cured and it is brought on the board.'],
  ['The hearing', 'The matter is argued. You hear from us the same day about what happened and what follows.'],
];

export const forums = [
  ['Supreme Court of India', 'Special Leave Petitions, Civil and Criminal Appeals, Transfer Petitions, and Review, Curative and Contempt Petitions, filed on record.'],
  ['High Court', 'Civil and Criminal Writ Petitions, Quashing, Company petitions and miscellaneous civil and criminal petitions.'],
  ['District Courts', 'Recovery Suits and other civil and criminal matters at trial.'],
];

export const principles = [
  ['Integrity', 'Advice you can rely on, including when the answer is that the case is weak.'],
  ['Independence', 'The view we give is the view we would argue. Nothing else shapes it.'],
  ['Diligence', 'Every file is read in full. Dates, limitation and defects are tracked in the chambers.'],
  ['Discretion', 'What you tell the chambers stays in the chambers.'],
];

// What it takes to be an Advocate-on-Record: Order IV, Supreme Court Rules, 2013.
export const aor = [
  ['Who may act', 'Under the Supreme Court Rules, 2013, no advocate other than an Advocate-on-Record may file an appearance or act for a party in the Supreme Court.'],
  ['Training', 'An advocate must have at least four years of practice and then train for one year with an Advocate-on-Record.'],
  ['Examination', 'The advocate must pass the Advocate-on-Record examination held by the Supreme Court.'],
  ['Office and clerk', 'An Advocate-on-Record keeps a registered office within sixteen kilometres of the Court and a registered clerk.'],
];

export const faqs = [
  ['What does an Advocate-on-Record do?', 'An Advocate-on-Record files petitions, appeals and applications in the Supreme Court, signs the pleadings, receives notices from the Court and is answerable to it for the conduct of the case.'],
  ['Do I need an Advocate-on-Record to file in the Supreme Court?', 'Yes. Under the Supreme Court Rules, 2013, only an Advocate-on-Record may file a matter or act for a party. Other advocates may argue a case there when instructed by an Advocate-on-Record.'],
  ['Can the chambers take over a matter that is already pending?', 'Yes. Bring the complete file, including every order passed so far. The change of advocate is recorded in the court by filing a fresh Vakalatnama.'],
  ['What should I bring to the first meeting?', 'Every paper you have: notices, orders, the FIR or complaint, agreements and correspondence, in date order if possible. Tell us any dates fixed by a court.'],
];

export const disclaimer = [
  'The Bar Council of India does not permit advocates to solicit work or advertise. By clicking “I agree” you acknowledge that:',
  'there has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from the chambers to solicit work through this website;',
  'you wish to learn more about the chambers for your own information and use;',
  'the information on this website is provided at your request, is general in nature and is not legal advice;',
  'using this website does not create an advocate–client relationship.',
];

// ---- The advocate's story. Sources: his SuperLawyer interview (30 November 2024) and his LinkedIn profile. ----
export const interview = {
  url: 'https://superlawyer.in/reflecting-on-this-journey-from-a-small-town-upbringing-to-standing-before-the-supreme-court-fills-me-with-both-immense-satisfaction-and-a-renewed-sense-of-resolve-aakarshan-aditya-advocate',
  label: 'In conversation with SuperLawyer, November 2024',
  quote: 'Success, especially in our profession takes time, so be patient, persistent, and disciplined.',
};

export const story = [
  'Aakarshan Aditya grew up in a small town. His mother joined the legal profession at the age of 45, at a time when his elder brother had joined the Army, his elder sister was studying medicine and he was moving from Class 10 to Class 11. Her example, the stories lawyers told and a habit of reading the newspaper every day drew him to the law.',
  'He read law at Campus Law Centre, University of Delhi, and began practice in Delhi in 2011 as a chamber junior, assisting senior lawyers one case at a time. In 2018 he qualified as an Advocate-on-Record of the Supreme Court of India and set up independent practice.',
  'Among the matters he has spoken about is a challenge in the Supreme Court, under Article 14 of the Constitution, to the way sporting events are notified as events of national importance under the Sports Broadcasting Signals (Mandatory Sharing with Prasar Bharati) Act, 2007.',
];

export const journey = [
  ['2003–06', 'Bangalore University', 'Undergraduate studies.'],
  ['2006–09', 'Campus Law Centre, University of Delhi', 'LL.B. Member of the Moot Court Society and Convener of the Corporate Law Society in 2008–09.'],
  ['2011', 'Enrolment and first years', 'Enrols as an advocate (No. D/295/2011) and starts in Delhi as a chamber junior, assisting senior lawyers case by case.'],
  ['2018', 'Advocate-on-Record', 'Qualifies as an Advocate-on-Record of the Supreme Court of India and begins independent practice.'],
  ['2023', 'Lawyers on Borders', 'VanGuard Legal, the firm he leads alongside the chambers, launches free legal help for soldiers and their families.'],
];

export const beyond = [
  ['Supreme Court Advocates-on-Record Association', 'He has served as an elected member of the Association, which represents the Advocates-on-Record of the Supreme Court.'],
  ['Supreme Court Hackathon', 'Runner-up in the first Hackathon organised by the Supreme Court of India.'],
  ['Lawyers on Borders', 'Free legal consultancy and litigation support for soldiers and their families, launched in November 2023 by KhushHal Bharat Public Charitable Trust with VanGuard Legal. By late 2024 it had assisted more than 50 soldiers and families.'],
];

// Verified profile rows (CONTENT/inex-aakarshan-aditya-v1.json and LinkedIn).
export const glance = [
  ['Role', 'Advocate-on-Record, Supreme Court of India'],
  ['Enrolled', '2011 · No. D/295/2011'],
  ['On record since', '2018'],
  ['Law school', 'Campus Law Centre, University of Delhi'],
  ['Courts', 'Supreme Court of India, High Court, District Courts'],
];

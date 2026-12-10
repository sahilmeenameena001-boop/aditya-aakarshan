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

export const practice = [
  {
    slug: 'criminal-litigation',
    title: 'Criminal Litigation',
    short: 'Bail, Trial defence, Quashing and Criminal Appeals, from the first FIR to the final court.',
    intro:
      'A criminal case puts liberty and reputation at stake from the first day. The chambers act at every stage: before arrest, through Bail and Trial, and in Appeal, Revision and Quashing before the higher courts.',
    points: [
      ['Bail and Anticipatory Bail', 'Regular, Interim and Anticipatory Bail before the District Courts, the High Court and the Supreme Court.'],
      ['Quashing', 'Petitions to quash FIRs, complaints and proceedings that disclose no offence or abuse the process of court.'],
      ['Trial defence', 'Charge, evidence, cross-examination and final arguments before Magistrates and Sessions Courts.'],
      ['Appeals and Revisions', 'Criminal Appeals and Revisions against conviction, sentence and interim orders.'],
      ['Complaint cases', 'Private complaints and their defence, including Cheque Dishonour under Section 138 of the Negotiable Instruments Act.'],
      ['Special Leave Petitions', 'Criminal Special Leave Petitions and Appeals filed and conducted in the Supreme Court.'],
    ],
  },
  {
    slug: 'civil-miscellaneous-litigation',
    title: 'Civil & Miscellaneous Litigation',
    short: 'Suits, Injunctions, Appeals and the applications that decide a case long before judgment.',
    intro:
      'Civil disputes are won on pleadings, documents and timing. The chambers draft and conduct Civil Suits and the miscellaneous applications around them, and carry the matter through Appeal and Execution.',
    points: [
      ['Civil Suits', 'Suits for declaration, possession, specific performance, damages and partition.'],
      ['Injunctions', 'Temporary and permanent Injunctions, and urgent interim relief to hold the position while the suit is heard.'],
      ['Miscellaneous applications', 'Applications for amendment, condonation, restoration, stay and setting aside of ex parte orders.'],
      ['Appeals', 'First and Second Appeals, Revisions and petitions under Article 227.'],
      ['Execution', 'Execution of Decrees and objections to execution.'],
      ['Transfer Petitions', 'Transfer of cases between courts and States, including Transfer Petitions in the Supreme Court.'],
    ],
  },
  {
    slug: 'writ-high-court-matters',
    title: 'Writ & High Court Matters',
    short: 'Writ Petitions against unlawful State action, and Appeals carried to the High Court and beyond.',
    intro:
      'When a public authority acts without power, without hearing or without reason, the remedy is a Writ. The chambers file and argue Writ Petitions in the High Court under Article 226 and in the Supreme Court under Article 32.',
    points: [
      ['Writ Petitions', 'Certiorari, Mandamus, Prohibition, Quo Warranto and Habeas Corpus under Articles 226 and 32.'],
      ['Challenges to orders', 'Petitions against orders of governments, statutory bodies, tribunals and subordinate courts.'],
      ['Letters Patent Appeals', 'Intra-court Appeals from judgments of a Single Judge.'],
      ['Contempt', 'Contempt Petitions to enforce orders that have not been obeyed, and their defence.'],
      ['Supervisory jurisdiction', 'Petitions under Article 227 against orders of courts and tribunals.'],
      ['From High Court to Supreme Court', 'Special Leave Petitions against High Court judgments, filed on record by the chambers.'],
    ],
  },
  {
    slug: 'commercial-recovery',
    title: 'Commercial Recovery',
    short: 'Recovery Suits, Summary Suits and Cheque Dishonour cases, pursued through to Execution.',
    intro:
      'An unpaid invoice or a dishonoured cheque is a claim with a limitation clock running. The chambers send the Legal Notice, choose the right forum and pursue the recovery until the Decree is satisfied.',
    points: [
      ['Recovery Suits', 'Suits for recovery of money before Civil Courts and Commercial Courts.'],
      ['Summary Suits', 'Summary Suits under Order XXXVII of the Code of Civil Procedure on written contracts, bills and cheques.'],
      ['Cheque Dishonour', 'Complaints and defence under Section 138 of the Negotiable Instruments Act.'],
      ['Commercial Courts', 'Commercial Suits and Appeals under the Commercial Courts Act, including pre-institution Mediation.'],
      ['Legal Notices', 'Demand Notices and replies drafted so that they stand up as evidence later.'],
      ['Execution', 'Attachment, sale and other steps in Execution of Decrees.'],
    ],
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
  ['Supreme Court of India', 'Special Leave Petitions, Appeals, Writ Petitions and Transfer Petitions, filed on record.'],
  ['High Court', 'Writ Petitions, Appeals, Revisions, Bail and Quashing.'],
  ['District Courts', 'Trials, Civil Suits, Recovery and Complaint cases.'],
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
  ['2011', 'Practice begins in Delhi', 'Starts as a chamber junior, assisting senior lawyers case by case.'],
  ['2018', 'Advocate-on-Record', 'Qualifies as an Advocate-on-Record of the Supreme Court of India and begins independent practice.'],
  ['2023', 'Lawyers on Borders', 'VanGuard Legal, the firm he leads alongside the chambers, launches free legal help for soldiers and their families.'],
];

export const beyond = [
  ['Supreme Court Advocates-on-Record Association', 'He has served as an elected member of the Association, which represents the Advocates-on-Record of the Supreme Court.'],
  ['Supreme Court Hackathon', 'Runner-up in the first Hackathon organised by the Supreme Court of India.'],
  ['Lawyers on Borders', 'Free legal consultancy and litigation support for soldiers and their families, launched in November 2023 by KhushHal Bharat Public Charitable Trust with VanGuard Legal. By late 2024 it had assisted more than 50 soldiers and families.'],
];

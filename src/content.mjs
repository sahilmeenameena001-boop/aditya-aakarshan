// All copy for the site lives here. Run `npm run pages` after editing.
// Facts about the advocate come from the INEX research file in CONTENT/, his SuperLawyer interview
// (30 November 2024) and his LinkedIn profile. The practice areas after the first five were added at
// the agency's instruction and are written as general legal information.

export const site = {
  name: 'Aakarshan Aditya',
  firm: 'Chambers of Aakarshan Aditya',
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
      'When a public authority acts beyond its power, unfairly or without reason, the remedy is a Writ. The chambers file and argue Writ Petitions, both Civil and Criminal, before the High Court and the Supreme Court, on constitutional questions and the enforcement of fundamental rights.',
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
      'A judgment is not always the end of a case. The chambers act in Contempt, Review and Curative Petitions before the Supreme Court and the High Court, and in Civil Miscellaneous Petitions before the High Court.',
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
  {
    slug: 'divorce-family',
    title: 'Divorce & Family',
    short: 'Divorce, Custody, Maintenance and protection from Domestic Violence, handled in confidence.',
    intro:
      'A family dispute is decided in court but lived at home. The chambers advise and appear in Divorce, Custody, Maintenance and Domestic Violence matters, and in the Transfer Petitions and Appeals that such cases often lead to.',
    points: [
      ['Divorce', 'Divorce by Mutual Consent and contested Divorce, and Judicial Separation.'],
      ['Custody and Guardianship', 'Custody, visitation and Guardianship of children, decided on the welfare of the child.'],
      ['Maintenance and Alimony', 'Interim Maintenance, Maintenance and permanent Alimony for spouses, children and parents.'],
      ['Domestic Violence', 'Protection, residence and monetary orders, and the defence of such proceedings.'],
      ['Transfer of matrimonial cases', 'Transfer Petitions before the Supreme Court to move a matrimonial case from one State to another.'],
    ],
    laws: ['Hindu Marriage Act, 1955', 'Special Marriage Act, 1954', 'Guardians and Wards Act, 1890', 'Protection of Women from Domestic Violence Act, 2005'],
  },
  {
    slug: 'corporate-commercial',
    title: 'Corporate & Commercial',
    short: 'Contracts, company law advice and the disputes that arise between shareholders, directors and businesses.',
    intro:
      'Most commercial disputes begin as a clause nobody read closely. The chambers advise businesses on contracts and company law, and act when a commercial relationship ends up in court.',
    points: [
      ['Contracts', 'Drafting and review of commercial agreements, and advice on breach and termination.'],
      ['Company law advice', 'Advice to companies, directors and shareholders on their rights and duties.'],
      ['Shareholder disputes', 'Disputes over oppression, mismanagement and control of a company.'],
      ['Joint Ventures', 'Agreements between business partners, and the disputes that follow when they part.'],
      ['Commercial litigation', 'Commercial disputes before the High Court and in Appeal to the Supreme Court.'],
    ],
    laws: ['Companies Act, 2013', 'Indian Contract Act, 1872', 'Commercial Courts Act, 2015'],
  },
  {
    slug: 'arbitration-dispute-resolution',
    title: 'Arbitration & Dispute Resolution',
    short: 'Arbitration, Mediation and the court proceedings that begin, support and follow them.',
    intro:
      'Not every dispute is best decided by a judgment. The chambers act in Arbitration and Mediation, and in the court proceedings that appoint an arbitrator, protect a party in the meantime and test the award afterwards.',
    points: [
      ['Arbitration', 'Conduct of claims and defences before arbitral tribunals.'],
      ['Appointment of arbitrators', 'Petitions to the High Court and the Supreme Court where the parties cannot agree on a tribunal.'],
      ['Interim relief', 'Petitions to protect property, money or position while an Arbitration is pending.'],
      ['Challenge and enforcement of awards', 'Petitions to set aside an award, Appeals from such orders, and enforcement.'],
      ['Mediation', 'Negotiated settlement, in court-referred and private Mediation.'],
    ],
    laws: ['Arbitration and Conciliation Act, 1996', 'Mediation Act, 2023', 'Commercial Courts Act, 2015'],
  },
  {
    slug: 'patents-trademarks',
    title: 'Patents & Trademarks',
    short: 'Protection and enforcement of Trademarks, Patents and Copyright.',
    intro:
      'A name, an invention or a piece of work is property only if it is protected and defended. The chambers advise on Trademarks, Patents and Copyright and act in disputes over their infringement.',
    points: [
      ['Trademarks', 'Advice on registration, and replies to objections and oppositions.'],
      ['Patents', 'Advice on patent protection and disputes over validity and infringement.'],
      ['Copyright', 'Protection of written, artistic and digital work, and licensing.'],
      ['Infringement and passing off', 'Suits for Injunction and damages against misuse of a mark or a work.'],
      ['Appeals', 'Appeals from orders in intellectual property matters to the High Court and the Supreme Court.'],
    ],
    laws: ['Trade Marks Act, 1999', 'Patents Act, 1970', 'Copyright Act, 1957'],
  },
  {
    slug: 'cyber-law',
    title: 'Cyber Law',
    short: 'Online fraud, misuse of data and disputes that arise from digital transactions.',
    intro:
      'Business and private life have moved online, and so have their disputes. The chambers advise and act in matters of online fraud, misuse of data and identity, and digital transactions.',
    points: [
      ['Online fraud', 'Complaints and proceedings over financial fraud committed online.'],
      ['Data and privacy', 'Advice and remedies where personal or business data is misused.'],
      ['Online content', 'Defamation, impersonation and harassment on social media, and removal of content.'],
      ['E-commerce disputes', 'Disputes between platforms, sellers and buyers.'],
      ['Electronic evidence', 'Proof and admissibility of electronic records in civil and criminal proceedings.'],
    ],
    laws: ['Information Technology Act, 2000', 'Digital Personal Data Protection Act, 2023', 'Bharatiya Sakshya Adhiniyam, 2023'],
  },
  {
    slug: 'taxation',
    title: 'Taxation',
    short: 'Tax notices, assessments and Appeals in direct and indirect tax matters.',
    intro:
      'A tax notice sets a deadline and expects an answer in a particular form. The chambers advise on notices and assessments and act in tax Appeals and Writ Petitions.',
    points: [
      ['Notices and assessments', 'Replies to notices and representation in assessment proceedings.'],
      ['Direct tax', 'Disputes over income tax, including reassessment and penalty.'],
      ['Goods and Services Tax', 'Disputes over demand, input tax credit, registration and refund.'],
      ['Tax Appeals', 'Appeals to the High Court and the Supreme Court on questions of law.'],
      ['Writ Petitions in tax matters', 'Challenges to notices and orders made without jurisdiction or in breach of natural justice.'],
    ],
    laws: ['Income-tax Act, 1961', 'Income-tax Act, 2025', 'Central Goods and Services Tax Act, 2017'],
  },
  {
    slug: 'real-estate-property',
    title: 'Real Estate & Property',
    short: 'Title, sale and lease of property, and disputes over ownership and possession.',
    intro:
      'Property is usually a family’s largest asset and its longest dispute. The chambers advise on title, sale and lease, and act in Suits and Appeals over ownership, possession and Partition.',
    points: [
      ['Title due diligence', 'Examination of title before a purchase, loan or development.'],
      ['Sale and lease', 'Drafting and review of agreements to sell, sale deeds and leases.'],
      ['Possession and Injunction', 'Suits to recover possession and to restrain interference.'],
      ['Partition', 'Division of jointly owned and ancestral property.'],
      ['Homebuyer and builder disputes', 'Claims over delay, refund and possession against developers.'],
    ],
    laws: ['Transfer of Property Act, 1882', 'Registration Act, 1908', 'Specific Relief Act, 1963', 'Real Estate (Regulation and Development) Act, 2016'],
  },
  {
    slug: 'employment-labour',
    title: 'Employment & Labour',
    short: 'Employment contracts, termination, workplace disputes and Service Matters.',
    intro:
      'An employment dispute affects a livelihood on one side and a workplace on the other. The chambers advise employers and employees and act in Service Matters and labour disputes.',
    points: [
      ['Employment contracts', 'Drafting and review of appointment letters, restrictive covenants and policies.'],
      ['Termination', 'Advice and proceedings over dismissal, retrenchment and unpaid dues.'],
      ['Workplace disputes', 'Disciplinary inquiries and complaints of harassment at the workplace.'],
      ['Service Matters', 'Disputes of government and public sector employees over appointment, promotion and pension.'],
      ['Labour law compliance', 'Advice to employers on wages, social security and industrial relations.'],
    ],
    laws: ['Industrial Relations Code, 2020', 'Code on Wages, 2019', 'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013'],
  },
];

// The first five areas come from the court-record research file; the rest were added afterwards.
export const RECORD_AREAS = 5;

export const steps = [
  ['The brief', 'You tell us what happened and what you need. We read every paper you have before we say what we think.'],
  ['The record', 'Orders, pleadings and documents are put in sequence. A case argued from a complete record is argued once.'],
  ['The draft', 'The petition, suit or reply is drafted in the chambers, with each statement tied to a document.'],
  ['The filing', 'The matter is filed in the right court, defects are cured and it is brought on the board.'],
  ['The hearing', 'The matter is argued. You hear from us the same day about what happened and what follows.'],
];

export const forums = [
  ['Supreme Court of India', 'Special Leave Petitions, Civil and Criminal Appeals, Transfer Petitions, and Review, Curative and Contempt Petitions, filed on record.'],
  ['High Court', 'Civil and Criminal Writ Petitions, Quashing, Company Petitions and Civil and Criminal Miscellaneous Petitions.'],
  ['District Courts', 'Recovery Suits and other Civil and Criminal Matters at Trial.'],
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
  'He grew up in a small town, in a home where the law arrived late: his mother joined the legal profession at the age of 45. He read law at Campus Law Centre, University of Delhi, enrolled in 2011 and spent his first years as a chamber junior in Delhi.',
  'In 2018 he qualified as an Advocate-on-Record of the Supreme Court of India and set up his own chambers. On LinkedIn he describes himself in three words: Counsel, Lawyer and Advocate-on-Record.',
];

// The journey, in chapters: [label, heading, paragraphs, art]. Art is a photograph (public/images/j-*.webp)
// or a line drawing (ART in scripts/build-pages.mjs). Education and enrolment are deliberately left out.
// Sources: SuperLawyer interview (30 Nov 2024) and his LinkedIn profile.
export const journey = [
  ['Early years', 'A small town, and a mother at the Bar', [
    'His mother joined the legal profession at the age of 45. By then his elder brother had joined the Army, his elder sister was in college studying medicine, and he was moving from Class 10 to Class 11. He names her resilience as the first influence on his choice of career.',
    'He was also a child who read the newspaper from end to end. The stories lawyers told, and the independence the profession offered, did the rest.',
  ], { draw: 'paper' }],
  ['The junior years', 'One case at a time', [
    'He starts in Delhi as a chamber junior, assisting other lawyers one case at a time.',
    'Of those years he recalls uncertain income, fees that came late and the work of keeping a client once found. His answer was to treat a slow week as time to read, prepare and meet people. He credits his seniors, who pass work and clients to the juniors they trust.',
  ], { photo: 'j-reports' }],
  ['2018', 'Advocate-on-Record', [
    'He qualifies as an Advocate-on-Record of the Supreme Court of India and sets up his own chambers. Asked why he went independent, he has said “it was a matter of timing.”',
    'He says the role deepened his grasp of the law, sharpened his written and oral advocacy, and widened the circle of lawyers he works with across the country.',
  ], { photo: 'j-court' }],
  ['At the Bar', 'Elected by his peers', [
    'He is elected a member of the Supreme Court Advocates-on-Record Association, and finishes runner-up in the first Hackathon organised by the Supreme Court.',
  ], { draw: 'scales' }],
  ['In court', 'A question of equality in sports broadcasting', [
    'One matter he has described concerned the Sports Broadcasting Signals (Mandatory Sharing with Prasar Bharati) Act, 2007, under which sporting events are notified as events of national importance. The challenge was under Article 14 of the Constitution: with no objective criteria for choosing events, the notifications were said to be arbitrary.',
    'He prepared it with research on Article 14, a study of Australia’s anti-siphoning list and the United Kingdom’s listed events, a close reading of the notifications themselves, and mock arguments with colleagues before the matter came up for admission.',
  ], { photo: 'j-preamble' }],
  ['2023', 'Lawyers on Borders', [
    'In November 2023 the KhushHal Bharat Public Charitable Trust and VanGuard Legal, the firm he leads, begin Lawyers on Borders: a helpline, free legal consultancy and litigation support for serving and retired soldiers and their families, in civil, criminal, service and consumer matters.',
    'By late 2024 it had helped more than 50 soldiers and families. He calls it “a way to repay our debt to the country.”',
  ], { draw: 'ridge' }],
  ['Today', 'Two desks, kept apart', [
    'He runs his chambers in the Supreme Court and leads VanGuard Legal, which are separate entities in separate offices, with a team handling the firm’s daily work. In his free hours he tests artificial intelligence tools on legal questions, out of curiosity about where the profession is going.',
  ], { photo: 'j-shelf' }],
];
export const journeyCredit = 'Photographs: Supreme Court of India by Legaleagle86 (CC BY-SA 3.0); law reports by David Whelan and library shelf by Dominic (CC0); the Preamble to the Constitution of India (public domain). All via Wikimedia Commons, shown in black and white.';

// His advice to young lawyers and his view of routine, paraphrased from the same interview.
export const counsel = [
  ['Master the fundamentals', 'Learn to draft and to research before anything else, and intern in more than one area of law.'],
  ['Begin in the Trial Courts', 'Start where evidence is led and work up to the higher courts.'],
  ['Find a mentor', 'Work under experienced lawyers, and stay close to seniors and peers.'],
  ['Learn to communicate', 'It decides how you argue in court and how you work with a client or a team.'],
  ['Finish what you start', 'Be patient, persistent and disciplined. Do not put things off, and stay calm under pressure.'],
  ['Stay a student', 'Keep up with the law, use technology, and hold on to humility along with confidence.'],
];
export const routine = [
  'Everyone is given the same 24 hours. He distrusts late nights and irregular days, and recommends the oldest routine there is: early to bed and early to rise.',
  'Good health comes first and the career is built on it. A lawyer also has to learn to leave “lawyer mode” at the door, most of all when family and close friends are lawyers too.',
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

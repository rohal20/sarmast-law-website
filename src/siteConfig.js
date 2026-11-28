import { isUrdu, deepMerge } from './i18n/lang.js'
import { configUr } from './i18n/ur.js'

export const siteConfig = {
  firmName: 'Sarmast Law Associates',
  tagline: 'Modern counsel. Courtroom-ready advocacy.',
  founded: 2005,
  // WhatsApp button. `number` is the default chat (international format, no +).
  // To send a practice area straight to a specialist, put their WhatsApp
  // number against the area's number in `byArea`, e.g. '01': '923001234567'.
  whatsapp: {
    number: '923332132578',
    display: '0333-2132578',
    byArea: {
      '01': null, // Taxation Law
      '02': null, // Corporate Law
      '03': null, // Administrative Law
      '04': null, // Alternate Dispute Resolution
      '05': null, // Banking
      '06': null, // Constitutional Law
      '07': null, // Family Law
      '08': null, // Human Rights
      '09': null, // Litigation Matters
      '10': null, // NAB Matters
      '11': null, // IPO Registration
      '12': null, // Civil & Criminal
      '13': null, // Labour Laws
    },
  },
  location: {
    city: 'Karachi',
    region: 'Sindh',
    country: 'Pakistan',
    addressLines: [
      'Suite No. 703, 7th Floor, Land Mark Plaza',
      'Opposite Jang Press, I.I Chundrigar Road',
      'Karachi, Sindh, Pakistan',
    ],
    // Used for the embedded Google Map and the "Get directions" link.
    mapQuery: 'Land Mark Plaza, I.I. Chundrigar Road, Karachi, Pakistan',
  },
  contact: {
    phoneDisplay: '021-37121333',
    phoneE164: '+922137121333',
    email: 'sarmast.law@gmail.com',
    hours: 'Mon - Sat: 9:00 AM - 6:00 PM',
  },
  hero: {
    eyebrow: 'Established 2005 - Karachi, Pakistan',
    headlineLines: ['Justice is Not', 'a Privilege.'],
    headlineAccent: "It's Your Right.",
    subtext:
      'Sarmast Law Associates (SLA) is a fast-growing law firm in Pakistan, providing professional legal services backed by deep expertise and tireless client advocacy.',
    stats: [
      { value: '500+', label: 'Cases Won' },
      { value: '20+ years', label: 'Established' },
      { value: '98%', label: 'Client Satisfaction' },
    ],
  },
  statement: {
    eyebrow: 'The Sarmast Standard',
    lead: 'We do not measure our work in cases filed, but in outcomes that',
    accent: 'hold.',
    foot: 'Every brief carries the full weight of the firm — and the resolve to see it through.',
  },
  practiceIntro:
    'SLA was established in 2005 and is one of the fast growing law firms in Pakistan, providing legal assistance in the fields of Civil, Labor, NAB, Corporate, Criminal, Revenue, Banking, Customs, and Taxation. Click any area to read more.',
  practiceAreas: [
    {
      num: '01',
      title: 'Taxation Law',
      core: true,
      desc: 'Federal, provincial and local tax planning, audit, refunds, and representation before Adjudication Authority, Appellate Tribunal, and High Courts.',
      learnMore: {
        description:
          "Our tax practice and strategic approach meets client needs on the federal, provincial and local levels. We have deep resources to provide assistance in virtually every area of the broad field of corporate tax law, from planning through audit as well as appeals and litigation when necessary. The firm's tax controversy attorneys represent public and significant privately held corporations in judicial and administrative proceedings throughout the country at both the provincial and federal levels. The Tax Department counsels and represents clients on a wide range of tax issues affecting business transactions for corporations, partnerships, joint ventures, sole proprietorships and individuals. Our tax partner, being an experienced tax litigator, offers expertise in negotiation and other dispute resolution techniques. He represents clients before the Adjudication Authority, Appellate Tribunal, and High Courts, and other governmental authorities.",
        highlights: [
          'Replying departmental audit observations on behalf of the clients',
          'Dealing Registration, De-registration and Refunds matters',
          'Filling and preparing monthly tax returns cum payment chalan and refund processing',
          'Filling monthly statement and annual returns under the Income Tax Ordinance 2001',
        ],
        whatYouGet: [
          'Representation before Adjudication Authority, Appellate Tribunal, and High Courts',
          'Expertise in negotiation and other dispute resolution techniques',
          'Assistance in virtually every area of corporate tax law from planning through audit',
          'Counselling on tax issues for corporations, partnerships, joint ventures, sole proprietorships and individuals',
        ],
      },
    },
    {
      num: '02',
      title: 'Corporate Law',
      desc: 'Corporate law governing creation and existence of corporate entities and commercial transactions. We are professional Corporate Consultants with expertise across the full lifecycle.',
      learnMore: {
        description:
          'Corporate law is the body of law developed to govern the creation and existence of corporate entities and commercial transactions. We are professional Corporate Consultants, having expertise in Incorporation of Corporate Entities, Preparation & Alteration of Memorandum & Articles of Association, Conversion of Private Ltd into Public Ltd, Prospectus, Allotment and Issue, Transfer of Shares, Debentures & Deposits, Issues of Share Capital & Debentures, Registration of Mortgages & Charges, Meetings & Resolutions, Matters concerning Board of Directors, Mergers, Amalgamation & Takeovers, Winding Up, Establishment of Foreign Corporate Entity, Registration of Liaison Offices, Partnership and Joint Venture Agreements, Start-up and Venture Capital Agreements, Issues at Securities & Exchange, Commercial Contracts & Foreign Collaboration Agreements, Large Scale Corporate Transactions, Formation of Trust, Registration & Regulation of Stock Exchanges, and Asset Management / Investment / Credit Rated Companies.',
        highlights: [
          'Incorporation of Corporate Entity / Company (Public / Private)',
          'Preparation & Alteration of Memorandum & Articles of Association',
          'Mergers, Amalgamation & Takeovers and Winding Up of Corporate Entity',
          'Partnership and Joint Venture Agreements, Start-up and Venture Capital Agreements',
        ],
        whatYouGet: [
          'Establishment of Foreign Corporate Entity and Registration of Liaison Offices',
          'Preparing reply to notices issued by the Securities & Exchange Commission of Pakistan',
          'Filing petitions / suits on behalf of company in courts of law',
          'Asset Management / Investment / Credit Rated Companies structuring and compliance',
        ],
      },
    },
    {
      num: '03',
      title: 'Administrative Law',
      desc: 'Legal principles governing the administration and regulation of Federal and Provincial governmental authorities - and challenging overreach before courts of law.',
      learnMore: {
        description:
          'Administrative law covers legal principles governing the administration and regulation of governmental authorities (both Federal and Provincial). Such authorities are vested/delegated certain powers and are under obligations to act as agents for the executives as well as administering justice, keeping under consideration the root requirements of laws and rules made hereunder. Generally, administrative authorities are created to protect a public interest rather than to vindicate private rights. Governmental authorities must act within Constitutional parameters. These and other limits have been codified into statutes such as the Constitution of Pakistan and provincial analogs like the Law of Writs. In any case if the authorities leave their track and/or transgress their powers then the aggrieved person is entitled to approach the Court of Law for his grievance.',
        highlights: [
          'Legal principles governing Federal and Provincial governmental authorities',
          'Constitutional parameters and codified statutory limits on authority',
          'Law of Writs and provincial analogs',
          'Representation of aggrieved persons before Courts of Law',
        ],
        whatYouGet: [
          'Challenge to authorities that transgress their delegated powers',
          'Writ petitions and constitutional applications on behalf of aggrieved parties',
          'Public interest and administrative justice proceedings',
          'Strategic approach to regulatory and administrative compliance',
        ],
      },
    },
    {
      num: '04',
      title: 'Alternate Dispute Resolution',
      desc: 'Settling disputes outside the courtroom through arbitration, mediation, early neutral evaluation, and conciliation - certified in almost all court systems.',
      learnMore: {
        description:
          'Alternative Dispute Resolution refers to any means of settling disputes outside of the courtroom. ADR typically includes arbitration, mediation, early neutral evaluation, and conciliation. Some of the means to settle the issue are voluntary and others are mandatory. The two most common forms of ADR are arbitration and mediation. Arbitration is a simplified version of a trial involving no discovery and simplified rules of evidence. Either both sides agree on one arbitrator, or each side selects one arbitrator and the two arbitrators elect the third to comprise a panel. Arbitration hearings usually last only a few hours and the opinions are not public record. Arbitration has long been used in labor, construction, and securities regulation, but is now gaining popularity in other business disputes. The lawyers are engaged in all aspects of alternative dispute resolution, including certified mediation in almost all court systems.',
        highlights: [
          'Arbitration - domestic and international, panel selection and representation',
          'Mediation - certified in almost all court systems in Pakistan',
          'Early neutral evaluation and conciliation services',
          'Both voluntary and mandatory ADR proceedings',
        ],
        whatYouGet: [
          'Cost-effective resolution outside the courtroom',
          'Arbitration hearings with simplified rules of evidence',
          'Certified mediators engaged in all aspects of ADR',
          'Used in labor, construction, securities regulation, and general business disputes',
        ],
      },
    },
    {
      num: '05',
      title: 'Banking',
      desc: 'Establishment and incorporation of banking companies, recovery of loans, mortgage matters, bank secrecy, negotiable instruments, and banking appeals.',
      learnMore: {
        description:
          'We deal in establishment, incorporation and share capital in Banking Companies, Cooperative Banks and Financial Institutions, Transactions of Banking Business, Suspension of Business and Winding up of Banking Business, Recovery of Loans, Mortgage Matters, Landlord & Tenant, Debtor & Creditor, Contracts, Bankruptcy, Bank Secrecy Matters and Negotiable Instruments. In addition to this we also file Banking Cases, Banking Appeals in Tribunal and High Court.',
        highlights: [
          'Establishment, incorporation and share capital in Banking Companies and Cooperative Banks',
          'Recovery of Loans and Mortgage Matters',
          'Landlord & Tenant, Debtor & Creditor, Contracts, and Bankruptcy',
          'Bank Secrecy Matters and Negotiable Instruments',
        ],
        whatYouGet: [
          'Filing Banking Cases and Banking Appeals in Tribunal and High Court',
          'Transactions of Banking Business and Suspension of Business matters',
          'Winding up of Banking Business proceedings',
          'Regulatory compliance for Banking Companies and Financial Institutions',
        ],
      },
    },
    {
      num: '06',
      title: 'Constitutional Law',
      desc: 'Fundamental Rights, security of person, freedom of movement, speech, trade, profession, and religion - petitions before superior courts of Pakistan.',
      learnMore: {
        description:
          'We deal with the matters of Constitutional Law like cases of Fundamental Rights, Security of Person, Safeguards as to arrest and detention, slavery, forced labor, Protection against retrospective and Double punishment, Self-incrimination, Inviolability of Dignity of person (man, woman and child), Freedom of Movement, Assembly, Association, Trade Business or Profession and Speech, to profess and to manage religious institutions, Safeguard as to educational institutions, and Safeguards against unlawful action by governmental authorities.',
        highlights: [
          'Fundamental Rights and Security of Person',
          'Safeguards as to arrest, detention, slavery, and forced labor',
          'Protection against retrospective punishment, double punishment, and self-incrimination',
          'Freedom of Movement, Assembly, Association, Trade, Business, Profession, and Speech',
        ],
        whatYouGet: [
          'Inviolability of Dignity of person - man, woman, and child',
          'Right to profess religion and manage religious institutions',
          'Safeguards as to educational institutions',
          'Petitions before High Courts and Supreme Court of Pakistan',
        ],
      },
    },
    {
      num: '07',
      title: 'Family Law',
      desc: 'Succession, marriage, divorce, dower, guardianship, custody, maintenance, Waqfs, trusts, and all family relations handled with care and precision.',
      learnMore: {
        description:
          'We deal with the matters relating to succession (whether testate or intestate), specially property of Females, Betrothal, Marriage, Divorce, Dower, Adoption, Guardianship, Minority, Family Relations, Wills, Legacies, Gifts, Religious Usages or Institutions including Waqfs, Trusts and Trust Properties and the Rule of Decisions subject to the provisions of any enactment for the time being in force. We also deal in cases regarding Maintenance of Women and Children, Restitution of Conjugal Rights, Custody of Minors and Wife.',
        highlights: [
          'Succession - testate and intestate, including property of Females',
          'Betrothal, Marriage, Divorce, and Dower',
          'Adoption, Guardianship, Minority, and Custody of Minors and Wife',
          'Wills, Legacies, Gifts, Waqfs, Trusts, and Trust Properties',
        ],
        whatYouGet: [
          'Maintenance of Women and Children',
          'Restitution of Conjugal Rights',
          'Religious Usages or Institutions including Waqfs and Trusts',
          'Rule of Decisions under all relevant enactments in force',
        ],
      },
    },
    {
      num: '08',
      title: 'Human Rights',
      desc: 'Individual human rights claims, extradition, torture, status of women, right of asylum, freedom of movement and speech, and protection of labour rights.',
      learnMore: {
        description:
          'We deal in the matters of Human Rights as claims of individual cases, extradition, torture, status of woman, Right of Asylum, violation of human rights, rights against exploitation, privileges and immunities of citizenship, freedom of movement and speech, right to profession or occupation, all matters about freedom of Religion, protection as aliens and protection to labour rights.',
        highlights: [
          'Individual human rights claims and extradition matters',
          'Torture, status of women, and Right of Asylum',
          'Violation of human rights and rights against exploitation',
          'Privileges and immunities of citizenship',
        ],
        whatYouGet: [
          'Freedom of movement and speech',
          'Right to profession or occupation',
          'Freedom of Religion - all matters',
          'Protection as aliens and protection to labour rights',
        ],
      },
    },
    {
      num: '09',
      title: 'Litigation Matters',
      desc: 'All aspects of business litigation - administrative proceedings, trial and appellate courts, arbitration, and ADR forums throughout Pakistan.',
      learnMore: {
        description:
          'Our litigation practice includes all aspects of business litigation. We regularly represent our clients in administrative proceedings, trial and appellate courts throughout the country, as well as in arbitration and other alternative dispute resolution forums. Our network allows us to provide clients with a cost-effective and coordinated strategy in matters involving multiple jurisdictions.',
        highlights: [
          'All aspects of business litigation',
          'Administrative proceedings throughout Pakistan',
          'Trial and appellate court representation',
          'Arbitration and alternative dispute resolution forums',
        ],
        whatYouGet: [
          'Cost-effective and coordinated strategy across multiple jurisdictions',
          'Regular representation in trial and appellate courts throughout the country',
          'Network to handle matters across all cities of Pakistan',
          'ADR as a complement to full litigation support',
        ],
      },
    },
    {
      num: '10',
      title: 'NAB Matters',
      desc: 'NAB cases, NAB Bails and NAB Court proceedings - discreet, strategic representation throughout all phases of accountability proceedings.',
      learnMore: {
        description:
          'We handle NAB cases, NAB Bails and NAB Court Proceedings. Our attorneys bring careful strategy and strict confidentiality to every matter before the National Accountability Bureau, representing clients through inquiries, investigations, voluntary return negotiations, and accountability court trials.',
        highlights: [
          'NAB Cases and full court proceedings',
          'NAB Bail applications and hearings',
          'NAB Court representation at all levels',
          'Inquiry and investigation proceedings',
        ],
        whatYouGet: [
          'Careful strategy and strict confidentiality',
          'Voluntary return and plea bargain negotiations',
          'Pre-arrest bail strategy and case analysis',
          'Full support through investigation and trial phases',
        ],
      },
    },
    {
      num: '11',
      title: 'IPO Registration',
      desc: 'Registration of Names, Logos, and Brands - filing applications and petitions before Trade Marks, Copyright, Patent, Design Registry, and related forums.',
      learnMore: {
        description:
          'Dealing with registration of Name, Logos and Brands and filing the applications and petitions before Trade Marks / Copyright / Patent / Design Registry and related other various forums.',
        highlights: [
          'Registration of Names, Logos, and Brands',
          'Trade Marks Registry applications and petitions',
          'Copyright, Patent, and Design Registry filings',
          'Applications before all related forums',
        ],
        whatYouGet: [
          'Protection of intellectual property assets',
          'Filing and follow-up before IPO and related authorities',
          'Advisory on brand protection strategy',
          'Proceedings before Trade Marks / Copyright / Patent / Design registries',
        ],
      },
    },
    {
      num: '12',
      title: 'Civil & Criminal',
      desc: 'Civil Suits, Appeals, Revisions, Reviews, Miscellaneous Applications. Criminal Trial, Bail, Appeals, Reviews, and Criminal Miscellaneous Applications.',
      learnMore: {
        description:
          'Filling Civil Suits, Civil Appeals, Civil Revisions, Civil Review, Civil Miscellaneous Applications. Criminal Trial, Criminal Bail, Criminal Appeals, Criminal Review, Criminal Miscellaneous Application.',
        highlights: [
          'Civil Suits, Civil Appeals, Civil Revisions',
          'Civil Review and Civil Miscellaneous Applications',
          'Criminal Trial and Criminal Bail',
          'Criminal Appeals, Criminal Review, Criminal Miscellaneous Applications',
        ],
        whatYouGet: [
          'Full spectrum civil and criminal representation',
          'Trial advocacy at all court levels',
          'Appeals and revision proceedings',
          'Bail applications and emergency criminal matters',
        ],
      },
    },
    {
      num: '13',
      title: 'Labour Laws',
      desc: 'Filing Suits, Appeals, and Petitions in Labour Court and High Court under various Labour Laws - with full advisory services on any Labour dispute.',
      learnMore: {
        description:
          'Filling Suits, Appeals and Petitions in the Labour Court as well as High Court under the various Labour Laws and we also render advisory services in relation to any Labour dispute.',
        highlights: [
          'Suits, Appeals, and Petitions in Labour Court',
          'High Court appeals in Labour matters',
          'Representation under all various Labour Laws',
          'Advisory services on Labour disputes',
        ],
        whatYouGet: [
          'Full representation in Labour Court and High Court',
          'Advisory on employment contracts and industrial relations',
          'Dispute resolution and settlement negotiations',
          "Compliance support under Pakistan's Labour law framework",
        ],
      },
    },
  ],
  about: {
    label: 'Overview',
    headline: { before: 'Trusted Counsel Since', accent: '2005' },
    quote:
      'The law is the last line between order and chaos - we stand firm on that line for every client we serve.',
    quoteAttribution: '- Sarmast Law Associates',
    paragraphs: [
      'Sarmast Law Associates (SLA) was established in 2005 and is one of the fast-growing law firms in Pakistan, run and managed by legal experts and energetic partners.',
      'Through laborious efforts coupled with deep legal knowledge, SLA strives to deliver professional services to clients across cities of Pakistan.',
      'We provide legal assistance in Civil, Labor, NAB, Corporate, Criminal, Revenue, Banking, Customs, and Taxation matters - with a client-first approach and meticulous preparation.',
    ],
    stats: [
      { num: 500, suffix: '+', label: 'Cases Won' },
      { num: 98, suffix: '%', label: 'Client Satisfaction' },
      { num: 2005, suffix: '', label: 'Founded' },
      { num: 7, suffix: '+', label: 'Associated Members' },
    ],
    values: [
      {
        title: 'Integrity',
        text: 'We advise and advocate with honesty, keeping clients informed at every stage of their matter.',
      },
      {
        title: 'Discretion',
        text: 'Confidentiality is fundamental. Sensitive matters are handled with care, judgment, and professional restraint.',
      },
      {
        title: 'Preparation',
        text: 'Courtroom results follow meticulous file work, research, and strategy - long before a hearing is called.',
      },
      {
        title: 'Client First',
        text: 'Every engagement is measured by the trust placed in us and the outcomes we deliver in court and at the negotiating table.',
      },
    ],
    milestones: [
      {
        year: '2005',
        title: 'Firm Founded',
        text: 'Sarmast Law Associates established in Karachi by legal experts committed to rigorous advocacy and client service.',
      },
      {
        year: 'Growth',
        title: 'Practice Expanded',
        text: 'From a boutique practice to a full-service litigation firm across taxation, corporate, NAB, civil, criminal, and family law.',
      },
      {
        year: 'Today',
        title: 'Courtroom-Ready Counsel',
        text: 'Active representation before Sindh High Court, district courts, tribunals, accountability forums, and superior courts nationwide.',
      },
    ],
    forums: [
      'Sindh High Court',
      'District & Sessions Courts',
      'Supreme Court of Pakistan',
      'NAB Accountability Courts',
      'Labour Courts',
      'Tax Tribunals',
      'Intellectual Property Office',
      'Arbitration & ADR Forums',
    ],
    fields: [
      'Civil Litigation',
      'Criminal Defence',
      'Corporate Advisory',
      'Taxation',
      'NAB Matters',
      'Family Law',
      'Banking & Revenue',
      'Labour Law',
      'Intellectual Property',
      'Constitutional Petitions',
    ],
  },
  // Attorney photos: put a portrait in /public/team/ (e.g. ajeet-kumar.jpg,
  // ideally square, ≥ 400×400) and set `photo: '/team/ajeet-kumar.jpg'`.
  // Cards show the initials until a photo is set.
  team: [
    {
      initials: 'AK',
      photo: null, // e.g. '/team/ajeet-kumar.jpg'
      name: 'Ajeet Kumar',
      role: 'Advocate High Court',
      spec: "With over 25 years of practice before the courts of Pakistan, and one of the firm's founding pillars. His practice spans the full breadth of Pakistani law - from corporate advisory and taxation to constitutional petitions, NAB proceedings, family matters, banking disputes, labour law, human rights, and intellectual property. Recognised for his command of both courtroom advocacy and out-of-court resolution, he has represented clients across every major court, tribunal, and forum in the country.",
      areas: ['Corporate Law', 'Constitutional', 'Civil Litigation','Family Law', 'Estate & Inheritance', 'Matrimonial','Human Rights','Labour Laws','Banking','Taxation','NAB Matters','IPO Registration','Litigation Matters','Administrative Law','Alternate Dispute Resolution'],
    },
    {
      initials: 'SS',
      photo: null, // e.g. '/team/shanawaz-sahito.jpg'
      name: 'Shanawaz M. Sahito',
      role: 'Advocate High Court',
      spec: 'Strong experience in civil and criminal litigation, constitutional matters, and NAB proceedings. He represents clients across trial and appellate courts, handling bail applications, fundamental rights petitions, and complex multi-forum disputes throughout Pakistan.',
      areas: ['Civil & Criminal','Constitutional','NAB Matters','Litigation Matters'],
    },
    {
      initials: 'NA',
      photo: null, // e.g. '/team/nadir-hussain-abro.jpg'
      name: 'Nadir Hussain Abro',
      role: 'Advocate High Court',
      spec: 'Practising across taxation, intellectual property, family law, and civil litigation. He advises on income tax matters and departmental proceedings, handles trademark and brand registrations before the IPO, and represents clients in succession, divorce, custody, and civil suits.',
      areas: ['Taxation','IPO Registration','Family Law','Civil'],
    },
    {
      initials: 'RS',
      photo: null, // e.g. '/team/rochlani-sumair.jpg'
      name: 'Rochlani Sumair',
      role: 'Advocate High Court',
      spec: 'Focused practice in taxation and property law. He represents clients in tax audits, refunds, and appellate proceedings, while also handling title transfers, property disputes, mortgage matters, and real estate due diligence.',
      areas: ['Taxation','Property Law'],
    },
  ],
  careers: {
    label: 'Careers',
    hero: {
      eyebrow: 'Karachi - Established 2005',
      subtitle:
        'Join a litigation-focused firm where professionalism, courtroom exposure, and client service are taken seriously. We invest in people who show discipline, integrity, and a genuine commitment to the law.',
    },
    intro:
      'Sarmast Law Associates has grown from a boutique practice into one of Karachi\'s fast-moving litigation firms. Whether you are an advocate building your courtroom career or a legal professional supporting our practice, you will work alongside experienced partners across taxation, corporate, NAB, civil, criminal, and family matters.',
    whyJoin: [
      'Direct exposure to High Court and tribunal proceedings',
      'Mentorship from senior advocates across multiple practice areas',
      'A professional office environment in the heart of Karachi',
      'Long-term growth paths for committed team members',
    ],
    culture: [
      { title: 'Discipline', text: 'We value punctuality, preparation, and attention to detail in every matter we handle.' },
      { title: 'Client First', text: 'Our work is measured by the trust clients place in us - and the results we deliver in court.' },
      { title: 'Collaboration', text: 'Associates, clerks, and support staff work as one team with clear communication and respect.' },
    ],
    benefits: [
      'Competitive compensation aligned with experience',
      'Structured onboarding and role-specific training',
      'Meaningful involvement in active litigation files',
      'Professional, well-equipped office at Land Mark Plaza, I.I. Chundrigar Road',
    ],
    openings: [
      {
        title: 'Receptionist',
        type: 'Full Time',
        location: 'Karachi Office',
        icon: 'admin',
        summary:
          'We are looking for a polished, organized receptionist to be the first point of contact for clients, counsel, and visitors at our Land Mark Plaza office on I.I. Chundrigar Road.',
        responsibilities: [
          'Greet clients and visitors with professionalism and discretion',
          'Manage incoming calls, messages, and appointment scheduling',
          'Coordinate meeting rooms and maintain the front-desk area',
          'Assist with basic filing, document routing, and office correspondence',
          'Support day-to-day administrative tasks for the legal team',
        ],
        requirements: [
          'Strong communication skills in English and Urdu',
          'Prior front-desk or office coordination experience preferred',
          'Comfortable using email, calendars, and basic office software',
          'Presentable demeanor and ability to handle confidential information',
          'Karachi-based and available during office hours (Mon - Sat)',
        ],
      },
    ],
    process: [
      'Email your CV and a brief cover letter to our careers inbox.',
      'Shortlisting call to discuss your background and the role.',
      'In-person interview at our Karachi office.',
      'Reference check and offer for successful candidates.',
    ],
    applyNote:
      'Use the subject line "Application - [Role Title]" and attach your updated CV. Include your expected joining date and current location. We review applications on a rolling basis and will contact shortlisted candidates directly.',
    equalOpportunity:
      'Sarmast Law Associates is an equal opportunity employer. We welcome applications from qualified candidates regardless of background and assess every applicant on merit.',
  },
  ticker: ['Taxation', 'Corporate', 'NAB', 'Civil', 'Criminal', 'Labour', 'Banking', 'Family', 'ADR', 'Constitutional', 'IPO', 'Human Rights'],
  courtBulletin: {
    label: 'Court Bulletin',
    navLabel: 'Results',
    sectionId: 'bulletin',
    headline: { before: 'Recent', accent: 'Judgments & Filings' },
    subtext:
      'Reported judgments and tribunal decisions from the firm\u2019s taxation practice - available to read or download in full.',
    sourceLabel: 'Reported Tax Judgments',
    sourceUrl: '/judgments/2020-PTD-1407.pdf',
    stats: [
      { value: '6', label: 'Reported Cases' },
      { value: 'SHC', label: 'High Court & Forums' },
      { value: '20+', label: 'Years Active' },
    ],
    items: [
      {
        id: 'pta-2020-1407',
        type: 'Taxation',
        title: 'Yaqoob Ahmed & Others v. Federation of Pakistan & Others',
        court: 'Sindh High Court, Karachi',
        tagLine:
          'Constitutional challenge to the Income Support Levy Act, 2013. The Court held that the levy was not a tax within Article 73, could not be introduced through a money bill, and created an unconstitutional classification under Article 25. Notices and assessment proceedings after repeal were declared without lawful authority.',
        matter: 'Constitutional Petitions (C.P. No. D-3757 of 2013 & connected petitions)',
        citation: '2020 PTD 1407',
        status: 'Reported Judgment',
        judges: "Hon'ble Mr. Justice Aqeel Ahmed Abbasi, Hon'ble Mr. Justice Muhammad Junaid Ghaffar",
        orderDate: '02-JUL-20',
        readMoreUrl: '/judgments/2020-PTD-1407.pdf',
      },
      {
        id: 'ptcl-2020-47',
        type: 'Taxation',
        title: 'Lajpal Rice Mills v. Federation of Pakistan & Others',
        court: 'Sindh High Court, Karachi',
        tagLine:
          'Writ petition on further tax and extra tax. Following settled High Court precedent, petitioners not making taxable supplies were held not liable to further/extra tax under SRO 509(I)/2013, with exemption under the Sixth Schedule for milling products upheld.',
        matter: 'Constitutional Petition (C.P. No. D-7005 of 2017)',
        citation: '2020 PTCL 47 · 2019 PTD 1958',
        status: 'Reported Judgment',
        judges: "Hon'ble Mr. Justice Aqeel Ahmed Abbasi, Hon'ble Mr. Justice Abdul Maalik Gaddi",
        orderDate: '31-JAN-19',
        readMoreUrl: '/judgments/PTCL-2020-CL-47.pdf',
      },
      {
        id: 'ptd-2019-886',
        type: 'Taxation',
        title: 'Messrs Father & Sons (Pvt.) Ltd. v. Commissioner Inland Revenue',
        court: 'Inland Revenue Appellate Tribunal',
        tagLine:
          'Sales tax appeal on whether Ispaghol (psyllium) husk was taxable. Tribunal examined Sixth Schedule exemptions and Ayurvedic classification under the Customs tariff, addressing departmental treatment of the product as a food supplement.',
        matter: 'Sales Tax Appeal (S.T.A. No. 573/KB of 2017)',
        citation: '2019 PTD (Trib.) 886',
        status: 'Reported Judgment',
        judges: "Mrs. Ambreen Aslam, Judicial Member; Syed Tahir Raza Zaidi, Accountant Member",
        orderDate: '30-APR-18',
        readMoreUrl: '/judgments/2019-PTD-Trib-886.pdf',
      },
      {
        id: 'ptd-2017-1638',
        type: 'Taxation',
        title: 'Messrs S.S.D. Rice Mills, Daharki v. Commissioner Inland Revenue',
        court: 'Inland Revenue Appellate Tribunal',
        tagLine:
          'Income tax appeal against amendment of assessment under Section 122(5-A) for turnover tax under Section 113. Tribunal vacated the orders below for denial of fair hearing and for failure to apply SRO 57(I)/2012 in favour of the taxpayer.',
        matter: 'Income Tax Appeal (I.T.A. No. 410/KB of 2014)',
        citation: '2017 PTD (Trib.) 1638',
        status: 'Reported Judgment',
        judges: 'Muhammad Jawed Zakaria, Judicial Member',
        orderDate: '07-JUN-16',
        readMoreUrl: '/judgments/2017-PTD-Trib-1638.pdf',
      },
      {
        id: 'ptd-2016-711',
        type: 'Taxation',
        title: 'C.I.R., Zone-IV, LTU, Karachi v. Hamdam Paper Products (Pvt.) Ltd.',
        court: 'Inland Revenue Appellate Tribunal',
        tagLine:
          'Departmental sales tax appeal on excess input tax adjustment under Section 8B. Tribunal dismissed the appeal, holding that Section 8B restricts excessive input but does not create further charge without compliance under Section 66.',
        matter: 'Sales Tax Appeal (S.T.A. No. 144/KB of 2012)',
        citation: '2016 PTD (Trib.) 711',
        status: 'Reported Judgment',
        judges: 'Mrs. Seema Imran, Judicial Member; Faheemul Haq Khan, Accountant Member',
        orderDate: '30-JUN-15',
        readMoreUrl: '/judgments/2016-PTD-Trib-711.pdf',
      },
      {
        id: 'ptd-2015-2141',
        type: 'Taxation',
        title: 'Muhammad Ali v. Secretary Revenue Division, Islamabad',
        court: 'Federal Tax Ombudsman',
        tagLine:
          'Complaint against fresh show-cause notices on sales tax input already adjudged in favour of the taxpayer. FTO recommended withdrawal of the notices, holding that reopening the same issue required lawful action under Section 45-A of the Sales Tax Act, 1990.',
        matter: 'Complaint No. 452/KHI/ST(236)/1518 of 2014',
        citation: '2015 PTD 2141',
        status: 'Reported Decision',
        judges: 'Abdur Rauf Chaudhry, Federal Tax Ombudsman',
        orderDate: '10-APR-15',
        readMoreUrl: '/judgments/2015-PTD-2141.pdf',
      },
    ],
  },
  matterFinder: {
    label: 'Legal Compass',
    headline: 'What are you facing?',
    subtext: 'Select your situation - we will route you to the right practice area and pre-fill your enquiry.',
    scenarios: [
      { prompt: 'Tax notice or audit', area: 'Taxation Law' },
      { prompt: 'NAB / accountability matter', area: 'NAB Matters' },
      { prompt: 'Company or contract issue', area: 'Corporate Law' },
      { prompt: 'Family or custody dispute', area: 'Family Law' },
      { prompt: 'Criminal charge or FIR', area: 'Civil & Criminal' },
      { prompt: 'Banking or loan dispute', area: 'Banking' },
      { prompt: 'Labour / employment issue', area: 'Labour Laws' },
      { prompt: 'Court litigation', area: 'Litigation Matters' },
    ],
  },
  clientJourney: {
    label: 'Client Experience',
    navLabel: 'Our Process',
    sectionId: 'process',
    headline: { before: 'Your Path to', accent: 'Counsel' },
    subtext: 'From first message to courtroom strategy - a clear, confidential process built around your matter.',
    steps: [
      {
        title: 'Confidential Enquiry',
        time: 'Day 1',
        desc: 'Share your matter through our form or by phone. Every detail is handled with strict confidentiality.',
      },
      {
        title: 'Partner Review',
        time: 'Within 24 hours',
        desc: 'A senior advocate reviews your case and identifies the right practice lead for your situation.',
      },
      {
        title: 'Strategy Consultation',
        time: 'Scheduled promptly',
        desc: 'You meet with counsel to discuss facts, legal options, timelines, and the recommended course of action.',
      },
      {
        title: 'Courtroom-Ready Action',
        time: 'Ongoing',
        desc: 'We prepare filings, represent you before tribunals and courts, and keep you informed at every stage.',
      },
    ],
  },
  clients: {
    label: 'Client Roster',
    navLabel: 'Clients',
    sectionId: 'clients',
    headline: { before: 'Counsel to', accent: 'Industry Leaders' },
    subtext:
      'Named organisations that entrust Sarmast Law Associates with corporate, regulatory, and courtroom counsel across Pakistan.',
    featured: {
      name: 'Popular Group Companies',
      sector: 'Diversified Business Group',
      note: 'A flagship client relationship spanning corporate advisory, regulatory counsel, and multi-entity representation across the Popular house of companies.',
    },
    // Sister companies under the Popular umbrella — shown as a constellation.
    house: {
      label: 'The Popular House',
      entities: [
        { name: 'Popular Securities', legal: 'PVT LTD', sector: 'Capital Markets' },
        { name: 'Popular Tea Products', legal: 'PVT LTD', sector: 'FMCG' },
        { name: 'Popular Technology Network', legal: 'Private Limited', sector: 'Technology' },
      ],
    },
    roster: [
      { name: 'Teltonika', legal: 'PVT LTD', sector: 'Technology & IoT', icon: 'tech' },
      { name: 'Lucky Global Commodities', legal: '', sector: 'Commodities & Trade', icon: 'trade' },
      { name: 'E-Planet Communications', legal: 'PVT LTD', sector: 'Telecommunications', icon: 'comms' },
      { name: 'Bolan Casting', legal: 'LTD', sector: 'Manufacturing', icon: 'factory' },
      { name: 'Olive Digital', legal: 'PVT LTD', sector: 'Digital Media', icon: 'digital' },
      { name: 'Golden Harvest Foods', legal: 'PVT LTD', sector: 'Food & Agri', icon: 'food' },
      { name: 'Sachal News Network', legal: 'PVT LTD', sector: 'Broadcast Media', icon: 'media' },
    ],
    note: 'Client names appear with permission. Engagements span corporate, commercial, and regulatory matters.',
    cta: { label: 'Discuss your matter', section: 'contact' },
  },
  legal: {
    disclaimerShort:
      'This website is for general information only and does not constitute legal advice. Viewing or contacting us does not create an attorney-client relationship.',
  },
}

// Keep the English practice-area names (used in enquiry emails to the firm).
siteConfig.practiceAreas.forEach((p) => { p.titleEn = p.title })

// Urdu: overlay translated content before any component reads the config.
if (isUrdu) deepMerge(siteConfig, configUr)

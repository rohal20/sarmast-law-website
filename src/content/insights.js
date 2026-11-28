// Insights / articles. Each article renders at /insights/<slug>.
// Keep content general — the page shows a "not legal advice" notice.
// To add an article, copy one object below and edit it; newest first.

export const insights = [
  {
    slug: 'received-an-fbr-tax-notice',
    category: 'Taxation',
    title: 'Received a Notice from the FBR? Five Things to Do First',
    summary:
      'Most tax disputes are won or lost at the notice stage. A calm, documented reply on time keeps your options open — silence usually closes them.',
    date: '2026-11-28',
    readMinutes: 5,
    sections: [
      {
        heading: 'Confirm the notice is genuine',
        paragraphs: [
          'Income tax and sales tax notices are issued through IRIS, the FBR’s online portal. Log in to your own IRIS account and check that the notice appears there with the same reference number and date. Be wary of notices that arrive only by WhatsApp or from an unfamiliar email address and ask for payment.',
          'Notices served through IRIS are generally treated as validly served, whether or not you have read them — so if you have not logged in recently, check now.',
        ],
      },
      {
        heading: 'Identify what kind of notice it is',
        paragraphs: [
          'The section of the law quoted on the notice tells you what the department wants and how serious it is:',
        ],
        list: [
          'Section 114 — a notice to file a return you have not filed.',
          'Section 176 — a request to produce information, records or documents.',
          'Section 177 — selection for audit; the department will examine your books.',
          'Section 122 — a show-cause notice proposing to amend an assessment already made. This is where additional tax demands usually originate.',
          'Sales Tax Act, section 11 — a show-cause notice proposing to assess sales tax, often with default surcharge and penalty.',
        ],
      },
      {
        heading: 'Note the deadline — and never let it pass in silence',
        paragraphs: [
          'Each notice states a date for compliance. If you cannot reply in time, file a written request for adjournment before the date, giving reasons, and keep proof that you filed it.',
          'If a notice is ignored, the officer may proceed on the material already on file and pass an order — including a best-judgment assessment — without hearing your side. Correcting that later is slower and costlier than answering now.',
        ],
      },
      {
        heading: 'Gather your documents before you write anything',
        paragraphs: [
          'Collect the returns and wealth statements for the tax year in question, bank statements, sales and purchase records, invoices, withholding certificates and any earlier correspondence with the department. Your reply should answer each point raised in the notice and attach the evidence that supports it.',
          'Keep the reply factual and complete. Statements made at this stage are on record and can be relied upon — or used against you — in any later appeal.',
        ],
      },
      {
        heading: 'If an order is passed, act within days, not weeks',
        paragraphs: [
          'Time limits for filing an appeal are short, and they run from the date the order is received. The appellate route for income tax and sales tax disputes was restructured in 2024 and changed again by the Finance Act 2025, so the correct forum and deadline depend on the date and value of your case.',
          'Recovery of tax can also proceed while an appeal is pending unless a stay is obtained. If you receive an order you disagree with, take professional advice immediately so the appeal — and any stay application — is filed in the right forum on time.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-for-your-first-consultation',
    category: 'Client Guide',
    title: 'Preparing for Your First Consultation: What to Bring',
    summary:
      'A well-prepared first meeting lets your advocate give clear advice on options, timelines and costs from day one. Here is what helps most.',
    date: '2026-11-28',
    readMinutes: 4,
    sections: [
      {
        heading: 'Every document you have received',
        paragraphs: [
          'Bring the original or a clear copy of every notice, summons, FIR, order, agreement or letter connected to your matter — including envelopes or emails that show the date you received them. Dates matter: many legal deadlines are counted from the day a document was served.',
        ],
      },
      {
        heading: 'A short written timeline',
        paragraphs: [
          'One page is enough. List the key events in date order: when the relationship or transaction began, when the problem arose, who said or did what, and what steps you have already taken. This saves time in the meeting and helps your advocate spot issues early.',
        ],
      },
      {
        heading: 'Identity and authority',
        paragraphs: [
          'Bring your CNIC. If you are acting for a company, firm or family member, bring proof of your authority — a board resolution, partnership deed or power of attorney — so instructions can be accepted without delay.',
        ],
        list: [
          'Companies: certificate of incorporation, the latest annual return and particulars of directors filed with the SECP, and relevant board resolutions.',
          'Tax matters: returns, wealth statements and IRIS correspondence for the years involved.',
          'Property matters: title documents, sale agreements, mutation or transfer records.',
          'Family matters: nikahnama, birth certificates and any earlier court orders.',
        ],
      },
      {
        heading: 'Your questions — and what you want to achieve',
        paragraphs: [
          'Write down your questions in advance and think about the outcome you want: a settlement, an appeal, a defence, or simply understanding where you stand. Your advocate can then explain the realistic routes, likely timelines and costs for each.',
        ],
      },
      {
        heading: 'Confidentiality',
        paragraphs: [
          'Everything you share in a consultation is treated in strict confidence. Be complete and candid — including facts that seem unhelpful. Sound advice depends on knowing the whole picture.',
        ],
      },
    ],
  },
]

export const findInsight = (slug) => insights.find((a) => a.slug === slug)

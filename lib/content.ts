export const site = {
  brand: "Harbour & Quill",
  descriptor: "Grant Writing & Funding Consultancy",
  owner: "Qudus Ajibola",
  email: "ajibola.qudus151@gmail.com",
  yearsExperience: "5+",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  portrait: "/images/image1.jpg",
  description:
    "Grant research, proposal development and funding strategy for humanitarian and education organisations, with support across other sectors.",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Expertise", href: "/expertise" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Results", href: "/results" },
];

export const hero = {
  eyebrow: "Grant Writer & Funding Consultant",
  headline: "Turning Ambitious Ideas Into Fundable Projects.",
  text: "Strategic grant research, compelling proposals, and funding development support for organisations creating measurable impact.",
  primary: { label: "Explore My Work", href: "/portfolio" },
  secondary: { label: "Discuss a Funding Opportunity", href: "/contact" },
};

export const credibility = [
  { value: "5+", label: "Years in grant development" },
  { value: "Grant Research", label: "Finding the right funders" },
  { value: "Proposal Development", label: "Donor-aligned narratives" },
  { value: "Funding Strategy", label: "Prioritised, realistic pipelines" },
];

export const bio = {
  short:
    "I am a grant writer and funding consultant with more than five years of experience in grant development, focused on humanitarian and education projects. I help organisations move from a good idea to a proposal that a donor can fund with confidence.",
  long: [
    "My work sits between programme design and donor expectations. Most funding rejections come from weak alignment, unclear logic or unsupported budgets rather than a weak idea, so I spend as much time on the structure behind a proposal as on the writing itself.",
    "I work with NGOs, education providers and humanitarian organisations to research suitable funders, shape concept notes, write full applications and review drafts before submission.",
    "[Add your career journey here: where you started, the roles you have held, and what led you into grant development.]",
  ],
  philosophy:
    "A fundable project is clear about the problem, honest about capacity and specific about results. My job is to make that case in the donor’s own terms without overstating what the organisation can deliver.",
  approach:
    "I begin with the organisation, not the funder. Once its mission, capacity and priorities are clear, I identify opportunities that genuinely fit and build applications around them.",
};

export const values = [
  { title: "Accuracy", text: "Every claim in a proposal can be supported with evidence." },
  { title: "Alignment", text: "Applications respond to what the donor funds, not what is easy to say." },
  { title: "Transparency", text: "Clear scope, honest timelines and no guaranteed outcomes." },
  { title: "Confidentiality", text: "Organisational information is handled with care and never shared without permission." },
];

export const qualifications = [
  { title: "[Add verified qualification or degree]", note: "Institution, year" },
  { title: "[Add relevant training or certification]", note: "Provider, year" },
  { title: "[Add professional membership, if any]", note: "Body, year" },
];

export const services = [
  {
    slug: "grant-research",
    icon: "Search",
    title: "Grant Research and Prospect Identification",
    short: "Identifying funding opportunities that match your mission, project objectives and eligibility.",
    what: "A structured search for donors and funding calls that fit your organisation, with a clear view of eligibility, deadlines and strategic fit.",
    problem: "Many organisations spend weeks on applications they were never eligible for, or miss calls that suit them well.",
    who: "Organisations starting to seek funding, or those whose current pipeline has stalled.",
    does: [
      "Review your mission, projects and eligibility",
      "Search donor programmes and open calls",
      "Score opportunities for fit, effort and likelihood",
    ],
    deliverables: ["Prioritised funder shortlist", "Eligibility and fit summary", "Deadline calendar"],
    how: ["Intake conversation", "Research and scoring", "Findings call and shortlist handover"],
  },
  {
    slug: "proposal-development",
    icon: "PenLine",
    title: "Grant Proposal Development",
    short: "Structured, persuasive and donor-aligned proposals built from your project idea.",
    what: "End-to-end development of a full grant application, from project logic and narrative to supporting sections.",
    problem: "Strong projects lose out when the proposal is unclear, inconsistent or not written to the donor’s criteria.",
    who: "Organisations with a defined project and a target funding call.",
    does: [
      "Develop the problem statement, objectives and results",
      "Write the narrative to the donor’s criteria",
      "Check consistency across narrative, logframe and budget",
    ],
    deliverables: ["Complete proposal draft", "Revision round", "Submission-ready version"],
    how: ["Briefing and call analysis", "Drafting and feedback cycles", "Final review"],
  },
  {
    slug: "concept-notes",
    icon: "FileSignature",
    title: "Concept Notes and Letters of Intent",
    short: "Concise project concepts and preliminary applications that open the door to full funding.",
    what: "Short, sharp documents that present the idea, the need and the ask, often the first step in a donor relationship.",
    problem: "A long, unfocused first approach rarely gets read, and a weak one can close the door.",
    who: "Organisations approaching a donor for the first time or responding to a two-stage call.",
    does: [
      "Distil the project into its strongest case",
      "Match tone and structure to the donor’s format",
      "Keep within word and page limits",
    ],
    deliverables: ["Concept note", "Letter of intent", "Short project summary"],
    how: ["Idea workshop", "Drafting", "Edit and finalise"],
  },
  {
    slug: "funding-strategy",
    icon: "Compass",
    title: "Funding Strategy Development",
    short: "A structured approach to identifying, prioritising and pursuing funding over time.",
    what: "A practical plan for how your organisation finds and wins funding, based on its real capacity.",
    problem: "Ad hoc applications drain time. Without a strategy, effort goes to the wrong donors.",
    who: "Founders and directors planning the next one to three years of funding.",
    does: [
      "Assess current funding mix and gaps",
      "Define target donor categories",
      "Set a realistic application calendar",
    ],
    deliverables: ["Funding strategy document", "Priority donor map", "Action calendar"],
    how: ["Diagnostic", "Strategy workshop", "Written plan and handover"],
  },
  {
    slug: "application-review",
    icon: "ClipboardCheck",
    title: "Grant Application Review and Editing",
    short: "Review for clarity, completeness, consistency, technical accuracy and donor compliance.",
    what: "An independent review of a draft application, with specific, usable feedback and edits.",
    problem: "Teams that wrote the draft often cannot see its gaps, and small compliance errors can sink an application.",
    who: "Organisations with a draft ready who want a second set of expert eyes before submission.",
    does: [
      "Check against the donor’s guidelines and scoring criteria",
      "Test logic across objectives, activities and budget",
      "Edit for clarity, tone and length",
    ],
    deliverables: ["Annotated draft", "Review summary with priorities", "Edited final text"],
    how: ["Draft handover", "Review", "Feedback session"],
  },
  {
    slug: "reporting-compliance",
    icon: "FileCheck2",
    title: "Grant Reporting and Compliance Support",
    short: "Reporting documentation, deliverable tracking and alignment with grant requirements.",
    what: "Support to meet the reporting and compliance obligations that come with an award.",
    problem: "Late or inconsistent reports damage donor trust and can put future funding at risk.",
    who: "Grant recipients managing narrative and financial reporting requirements.",
    does: [
      "Map reporting obligations and deadlines",
      "Draft and edit narrative reports",
      "Track deliverables against the approved plan",
    ],
    deliverables: ["Reporting calendar", "Draft reports", "Deliverable tracker"],
    how: ["Review of the grant agreement", "Setup", "Ongoing support as agreed"],
  },
];

export const sectors = [
  {
    slug: "humanitarian",
    icon: "LifeBuoy",
    title: "Humanitarian Development",
    featured: true,
    text: "Funding for programmes that respond to displacement, crisis recovery and community resilience.",
    examples: ["Emergency response and recovery", "Water, sanitation and hygiene", "Livelihoods for displaced households"],
  },
  {
    slug: "education",
    icon: "GraduationCap",
    title: "Education and Research",
    featured: true,
    text: "Funding for learning access, teacher development and education research initiatives.",
    examples: ["Foundational literacy and numeracy", "Teacher training", "Learning recovery and access"],
  },
  {
    slug: "health",
    icon: "HeartPulse",
    title: "Healthcare and Public Health",
    featured: false,
    text: "Support is available for health programmes, with proposals built on the same alignment and evidence approach.",
    examples: ["Community health programmes", "Health systems strengthening"],
  },
  {
    slug: "climate",
    icon: "Leaf",
    title: "Climate and Environmental Sustainability",
    featured: false,
    text: "Support is available for environmental and climate-resilience projects.",
    examples: ["Community resilience", "Sustainable livelihoods"],
  },
  {
    slug: "technology",
    icon: "Cpu",
    title: "Technology and Innovation",
    featured: false,
    text: "Support is available for innovation-led and technology-enabled social projects.",
    examples: ["Digital access", "Social innovation pilots"],
  },
  {
    slug: "social",
    icon: "Users",
    title: "Social Development",
    featured: false,
    text: "Support is available for community development and inclusion programmes.",
    examples: ["Youth and skills", "Inclusion and empowerment"],
  },
];

export const methodology = [
  { n: "01", icon: "Building2", title: "Organisational Assessment", text: "Understand the organisation, its mission, capacity, objectives and funding needs." },
  { n: "02", icon: "Search", title: "Funding Opportunity Identification", text: "Research relevant donors and opportunities, and assess eligibility and strategic alignment." },
  { n: "03", icon: "PenLine", title: "Proposal Development", text: "Develop the narrative, objectives, activities, outcomes and supporting documentation." },
  { n: "04", icon: "Calculator", title: "Budget and Supporting Documentation", text: "Prepare or review budgets, justifications, implementation plans and required materials." },
  { n: "05", icon: "Send", title: "Submission and Follow-up Support", text: "Assist with final review, readiness, submission coordination and follow-up where agreed." },
];

export const competencies = [
  { icon: "GitBranch", title: "Theory of Change", text: "Mapping how activities lead to outcomes and long-term change, with the assumptions made explicit." },
  { icon: "Table", title: "Logical Framework (LogFrame)", text: "A matrix of goals, outcomes, outputs, indicators and assumptions that keeps a proposal internally consistent." },
  { icon: "LineChart", title: "Monitoring, Evaluation and Learning", text: "Indicators, data sources and review points that show donors what is changing." },
  { icon: "Calculator", title: "Grant Budget Development", text: "Budgets built from the activity plan, within donor cost rules and ceilings." },
  { icon: "Receipt", title: "Budget Justification", text: "Plain explanations of why each cost is necessary, reasonable and linked to results." },
  { icon: "PencilRuler", title: "Project Design and Planning", text: "Realistic activities, timelines and staffing that match organisational capacity." },
  { icon: "Sprout", title: "Sustainability Planning", text: "How results and services continue once grant funding ends." },
  { icon: "ScrollText", title: "Donor Guidelines and Compliance", text: "Reading calls closely and meeting eligibility, format and eligibility-of-cost rules." },
  { icon: "Target", title: "Objectives and Outcomes", text: "Specific, measurable statements of what the project will achieve and for whom." },
  { icon: "ShieldAlert", title: "Risk Assessment", text: "Identifying what could go wrong, how likely it is and how it will be managed." },
  { icon: "Users", title: "Stakeholder Analysis", text: "Understanding who is affected, who holds influence and how each is engaged." },
  { icon: "Gauge", title: "Impact Measurement", text: "Choosing evidence that credibly demonstrates results beyond activity counts." },
];

export const funders = {
  note: "These institutions are examples of the wider funding landscape. They do not indicate partnerships, endorsements or past awards.",
  groups: [
    { title: "International and Multilateral", items: ["United Nations Development Programme (UNDP)", "UNICEF", "World Health Organization (WHO)", "European Union"] },
    { title: "Foundations and Philanthropy", items: ["Bill & Melinda Gates Foundation", "Wellcome", "IKEA Foundation", "Ford Foundation"] },
    { title: "Government and Bilateral", items: ["USAID (status subject to change)", "Foreign, Commonwealth & Development Office (FCDO)", "Other bilateral and national programmes"] },
  ],
};

export const testimonials: {
  quote: string;
  name: string;
  role: string;
  org: string;
}[] = [];

export const filters = ["All", "Healthcare", "Education", "Research", "Humanitarian", "Environment", "Social Development", "Other"];

export const projects = [
  {
    slug: "wash-resilience-sample",
    title: "Community Water, Sanitation and Hygiene Resilience Programme",
    sector: "Humanitarian",
    orgType: "Humanitarian NGO (illustrative)",
    donor: "Illustrative multilateral humanitarian funding call",
    kind: "Independent sample project (placeholder)",
    status: "Sample, not submitted. Replace with real work.",
    challenge: "A fictional NGO needs funding to restore safe water access for displaced households.",
    contribution: "Full concept note, logframe and narrative developed as a practice sample.",
    deliverables: ["Concept note", "Logframe", "Narrative draft"],
    caseStudy: {
      background: "[Replace with a real or anonymised background.] This is an illustrative sample showing how a case study is structured.",
      challenge: "The organisation had a strong field presence but no clear way to present its need to a multilateral donor.",
      objectives: ["Restore safe water access", "Improve hygiene practices", "Strengthen local water committees"],
      opportunity: "Illustrative humanitarian funding call.",
      strategy: "Analyse call criteria, align results to donor priorities and build indicators from a theory of change.",
      contribution: "Concept note, logframe and narrative sections written as a sample.",
      deliverables: ["Concept note", "Logframe", "Narrative draft"],
      outcome: "Sample only. No application was submitted and no funding was sought.",
      lessons: ["Alignment with the call matters more than volume of detail", "Indicators should be set before activities"],
    },
  },
  {
    slug: "learning-recovery-sample",
    title: "Foundational Literacy and Learning Recovery Programme",
    sector: "Education",
    orgType: "Education nonprofit (illustrative)",
    donor: "Illustrative education foundation call",
    kind: "Independent sample project (placeholder)",
    status: "Sample, not submitted. Replace with real work.",
    challenge: "A fictional education nonprofit seeks funding to help primary pupils recover lost learning.",
    contribution: "Proposal outline, MEL plan and budget justification prepared as a practice sample.",
    deliverables: ["Proposal outline", "MEL plan", "Budget justification"],
    caseStudy: {
      background: "[Replace with a real or anonymised background.] Illustrative sample.",
      challenge: "The nonprofit had promising pilot results but struggled to explain them to a funder.",
      objectives: ["Raise early-grade reading levels", "Train teachers in structured pedagogy", "Track learning gains"],
      opportunity: "Illustrative education foundation call.",
      strategy: "Frame pilot evidence, define measurable learning outcomes and cost them transparently.",
      contribution: "Outline, MEL plan and budget justification written as a sample.",
      deliverables: ["Proposal outline", "MEL plan", "Budget justification"],
      outcome: "Sample only. No application was submitted and no funding was sought.",
      lessons: ["Lead with evidence of need", "Link every budget line to an outcome"],
    },
  },
  {
    slug: "livelihoods-displaced-sample",
    title: "Livelihoods Recovery for Displaced Households",
    sector: "Humanitarian",
    orgType: "Community-based organisation (illustrative)",
    donor: "Illustrative bilateral funding programme",
    kind: "Independent sample project (placeholder)",
    status: "Sample, not submitted. Replace with real work.",
    challenge: "A fictional community organisation wants to fund skills and small business support for displaced families.",
    contribution: "Funding strategy summary and letter of intent prepared as a practice sample.",
    deliverables: ["Funding strategy summary", "Letter of intent"],
    caseStudy: {
      background: "[Replace with a real or anonymised background.] Illustrative sample.",
      challenge: "The organisation relied on a single donor and had no plan for diversifying.",
      objectives: ["Diversify funding sources", "Secure a first bilateral grant", "Build a three-year pipeline"],
      opportunity: "Illustrative bilateral funding programme.",
      strategy: "Map donor categories, score opportunities for fit and effort, and sequence applications.",
      contribution: "Funding strategy summary and letter of intent written as a sample.",
      deliverables: ["Funding strategy summary", "Letter of intent"],
      outcome: "Sample only. No application was submitted and no funding was sought.",
      lessons: ["Diversification starts with an honest capacity check", "Sequence applications to avoid overload"],
    },
  },
];

export const results = {
  note: "This page lists only verified outcomes. Placeholders below are to be replaced with real, confirmed information.",
  categories: [
    { title: "Successfully Funded Projects", text: "Grants awarded, with the funder, amount and my role.", items: [] as string[] },
    { title: "Submitted Applications", text: "Applications submitted and awaiting a decision.", items: [] as string[] },
    { title: "Projects Under Review", text: "Applications currently being assessed by a donor.", items: [] as string[] },
    { title: "Grant Development Contributions", text: "Concept notes, proposals, budgets and reviews I have contributed to.", items: [] as string[] },
  ],
};

export const contactOptions = {
  orgTypes: ["NGO / Nonprofit", "Research institution", "Educational institution", "Healthcare organisation", "Humanitarian organisation", "Startup / Social enterprise", "Foundation", "Other"],
  sectors: ["Humanitarian", "Education", "Healthcare", "Climate and Environment", "Technology and Innovation", "Social Development", "Other"],
  enquiries: ["Grant research", "Proposal development", "Concept note / LOI", "Funding strategy", "Application review", "Reporting and compliance", "Not sure yet"],
  funding: ["Under $10,000", "$10,000 to $50,000", "$50,000 to $250,000", "Over $250,000", "Not sure yet"],
  methods: ["Email", "Video call", "Phone / WhatsApp"],
};

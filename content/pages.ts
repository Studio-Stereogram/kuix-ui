// The subpages' copy: Services, and what they share with the homepage.
// Everything here is DRAFT unless marked otherwise: written from the
// homepage's content so the pages read as finished, and kept in this one
// file so the real copy can replace it page by page without touching the
// layout. Client names and numbers are the homepage's sample ones.
//
// In any title, [brackets] mark the first line (ink); the rest is the
// second line (muted). See components/motion/Title.tsx.

export const siteNav = [
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
  { href: "/industries/", label: "Industries" },
  { href: "/culture/", label: "Culture" },
];

export type Tint = "green" | "blue" | "orange" | "ruby";

// The impact bento shared by the collection pages: a ruby highlight number
// in place of the homepage's message window, and three numbers beside it.
export type Impact = {
  label: string;
  title: string;
  text?: string;
  highlight: { value: string; note: string; text: string };
  stats: { value: string; note: string; text: string }[];
};

export const servicesImpact: Impact = {
  label: "What it adds up to",
  title: "[Four stages,] one record.",
  text: "The numbers behind the method, across every project since 2017.",
  highlight: { value: "10 wks", note: "Halcyon, discovery to launch", text: "From the first workshop to an AI underwriting tool the whole lending team uses every day." },
  stats: [
    { value: "60+", note: "Since 2017", text: "Products shipped" },
    { value: "94%", note: "Repeat work", text: "Clients who come back" },
    { value: "Fri", note: "Every week", text: "A working demo, not a status report" },
  ],
};

export type Service = {
  slug: string;
  n: string;
  title: string;
  icon: string;
  tint: Tint;
  /** The two-line hero title. */
  heading: string;
  lead: string;
  /** On the Services page, under the title. */
  summary: string;
  includes: string[];
  length: string;
  story: { title: string; text: string[] }[];
  /** Case studies that used this stage (homepage work, by client). */
  related: string[];
};

export const servicesPage = {
  meta: "Services · 4 stages",
  title: "[One team,] start to finish.",
  lead: "Four stages, each with something you can hold at the end of it. You can stop after any of them, or take a product all the way from a question to a launch.",
  indexLabel: "The four stages",
  indexTitle: "[From a question] to a product.",
  indexText: "Each stage ends with a deliverable your team keeps, whether or not you carry on with us.",
};

export const serviceList: Service[] = [
  {
    slug: "discovery",
    n: "01",
    title: "Discovery",
    icon: "discovery",
    tint: "green",
    heading: "[Discovery.] Find the real problem.",
    lead: "We ask questions and challenge assumptions until the real problem is clear, and everyone agrees on it.",
    summary: "Two to four weeks of workshops, research and technical spikes. You leave with a shared definition of the problem, the opportunities worth chasing, and an honest view of what AI can and cannot do for you.",
    includes: ["Stakeholder workshops", "User research", "AI opportunity map", "Technical feasibility"],
    length: "2–4 weeks",
    story: [
      { title: "What it is", text: ["Most projects that fail were aimed at the wrong problem from the start. Discovery is where we make sure that does not happen: a short, intense stretch of listening before anything is drawn or built.", "We talk to the people who will pay for the product, the people who will use it and the people who will run it, and we look at the data and systems already in place."] },
      { title: "How we work", text: ["Workshops with your team in the first week, interviews and observation with users in the second, and technical spikes on the riskiest assumptions alongside. Where AI is on the table, we test it on your own data, not on a demo.", "Every Friday you see what we learned that week, and what it changes."] },
      { title: "What you get", text: ["A problem statement everyone has signed up to, an opportunity map ranked by value and effort, the research behind it, and a feasibility note for each idea that involves a model. Enough to plan with, or to stop with confidence."] },
    ],
    related: ["Halcyon", "Arcadia Health", "Parallel"],
  },
  {
    slug: "planning",
    n: "02",
    title: "Planning",
    icon: "planning",
    tint: "blue",
    heading: "[Planning.] One buildable plan.",
    lead: "Personas, journeys and scope come together into one clear plan that design, engineering and the business can all agree on.",
    summary: "We turn what discovery found into something buildable: who it is for, the journeys they take, what goes into the first release and what waits. Architecture and estimates come with it, so the plan has a price.",
    includes: ["Personas and journeys", "Feature scope", "Architecture", "Roadmap and estimates"],
    length: "3–6 weeks",
    story: [
      { title: "What it is", text: ["A plan is only useful if the people building it believe it. Planning is where we make the decisions that are expensive to change later, together, and write them down.", "It is also where the first release gets smaller. That is usually the most valuable thing we do."] },
      { title: "How we work", text: ["Personas and journeys first, drawn from the research rather than imagined. Then scope, cut release by release, with engineering in the room so every line has an estimate and a reason.", "The architecture follows the journeys: which data, which services, which model, and where a person stays in the loop."] },
      { title: "What you get", text: ["Personas and journey maps, a release-by-release scope, an architecture outline and a roadmap with estimates. Your team can build from it with us, with someone else, or on its own."] },
    ],
    related: ["Northwind", "Oakline", "Vertex Labs"],
  },
  {
    slug: "implementation",
    n: "03",
    title: "Implementation",
    icon: "implementation",
    tint: "orange",
    heading: "[Implementation.] Built in short cycles.",
    lead: "Design, build and test side by side, in two-week cycles, with a working demo every Friday.",
    summary: "Designers and developers work on the same thing at the same time, so what is designed can be built and what is built looks right. You see working software every week, and you can change direction every two.",
    includes: ["Product and interface design", "Frontend and backend", "Model integration", "QA and launch"],
    length: "8–20 weeks",
    story: [
      { title: "What it is", text: ["The longest stage, and the one most studios start with. By the time we get here the problem is clear and the plan is agreed, so the work can move quickly without guessing.", "One team designs, builds, tests and ships. No hand-offs between agencies, no specification thrown over a wall."] },
      { title: "How we work", text: ["Two-week cycles, each ending in a demo of working software on real data. Design leads each cycle by a few days, never by months.", "Models are integrated like any other dependency: measured, versioned and tested, with a fallback when they are wrong."] },
      { title: "What you get", text: ["A launched product, the design system it is built on, the code and its documentation, and a team on your side who knows how it all fits together."] },
    ],
    related: ["Halcyon", "Meridian", "Arcadia Health"],
  },
  {
    slug: "maintenance",
    n: "04",
    title: "Maintenance",
    icon: "maintenance",
    tint: "ruby",
    heading: "[Maintenance.] Better every month.",
    lead: "After launch we keep improving the product as your business, your users and the models underneath it change.",
    summary: "A launch is the first day real people use the product. We watch how they do, keep the models honest, keep it fast, and ship the next things on the roadmap, on a monthly rhythm you can plan around.",
    includes: ["Monitoring and evaluation", "Model updates", "Performance", "New features"],
    length: "Ongoing, monthly",
    story: [
      { title: "What it is", text: ["Products drift. Users find paths nobody drew, data changes shape, and the model that was accurate in spring is less so by autumn. Maintenance is how a product stays as good as the day it launched, and gets better.", "Most of our clients stay with us here. Northwind has since 2024."] },
      { title: "How we work", text: ["A monthly cycle: we review usage and model evaluations, agree priorities with you, ship, and report. Urgent issues are handled the same day.", "Model updates go through the same tests as the first release, so a better model never quietly breaks a journey."] },
      { title: "What you get", text: ["Monitoring and evaluation dashboards, a monthly report, model and dependency updates, performance work, and new features from the roadmap, with one team that already knows your product."] },
    ],
    related: ["Northwind", "Lumen", "Vertex Labs"],
  },
];

// Culture (About and Team). DRAFT: the five names after the three leads,
// the milestones and the partner list are placeholders.
export const culturePage = {
  meta: "Culture · Eight of us",
  title: "[The studio,] and who is in it.",
  lead: "Designers, developers and problem-solvers who enjoy turning something complex into something simple. Three of us lead it; specialists join when a project needs them.",
  teamLabel: "The team",
  teamTitle: "[Eight of us,] plus specialists.",
  teamText: "Small on purpose: everyone on a project knows the whole of it.",
  filters: ["All", "Leads", "Design", "Development", "Operations"],
  team: [
    { name: "Barnabás", role: "Strategy and method", group: ["Leads"], img: "/people/barnabas.jpg", tint: "green" },
    { name: "Péter", role: "Technology", group: ["Leads", "Development"], img: "/people/peter.jpg", tint: "orange" },
    { name: "Lejla", role: "Operations and partnerships", group: ["Leads", "Operations"], img: "/people/lejla.jpg", tint: "blue" },
    { name: "Dóra", role: "Product designer", group: ["Design"], tint: "ruby" },
    { name: "Márk", role: "Frontend developer", group: ["Development"], tint: "green" },
    { name: "Zsófi", role: "UX researcher", group: ["Design"], tint: "blue" },
    { name: "Bence", role: "Backend and ML engineer", group: ["Development"], tint: "orange" },
    { name: "Eszter", role: "Project manager", group: ["Operations"], tint: "ruby" },
  ] as { name: string; role: string; group: string[]; img?: string; tint: Tint }[],
  storyLabel: "Our story",
  storyTitle: "[How we got] here.",
  milestones: [
    { year: "2017", phase: "Founded", line: "Two designers and a developer, one room, the first client.", tint: "green" },
    { year: "2019", phase: "First model in production", line: "A pricing model that a retail client still runs every night.", tint: "blue" },
    { year: "2021", phase: "Erzsébet tér", line: "A real studio in the middle of Budapest, and room for eight.", tint: "orange" },
    { year: "2024", phase: "Northwind", line: "The start of our longest relationship, and still going.", tint: "ruby" },
    { year: "Today", phase: "Where we are", line: "Eight of us, sixty products shipped, the same core team.", tint: "green" },
  ] as { year: string; phase: string; line: string; tint: Tint }[],
  lifeLabel: "Office life",
  lifeTitle: "[Life at] the studio.",
  lifeCta: "Join the team",
  partnersLabel: "Partners",
  partnersTitle: "[Who we] work with.",
  partners: ["Northwind", "Halcyon", "Meridian", "Arcadia Health", "Lumen", "Vertex Labs", "Oakline", "Parallel", "Hexa Data", "Brightline", "Kestrel", "Solace"],
};

// Industries. DRAFT: the copy and the numbers.
export type Industry = {
  slug: string;
  name: string;
  icon: string;
  tint: Tint;
  count: number;
  /** The card line on the Industries page. */
  summary: string;
  heading: string;
  lead: string;
  story: { title: string; text: string[] }[];
  impact: Impact;
  /** Case studies in this field (homepage work, by client). */
  related: string[];
};

export const industriesPage = {
  meta: "Industries · 6 sectors",
  title: "[Six sectors,] one method.",
  lead: "The same four stages in every field, and what we have learned in each of them. Pick a sector to see the work and the numbers.",
  indexLabel: "Where we work",
  indexTitle: "[Fields we] know well.",
  indexText: "Sixty products across six sectors. The method stays the same; the constraints change.",
  filters: ["All", "Regulated", "Consumer", "Operations"],
};

export const industriesImpact: Impact = {
  label: "Across every sector",
  title: "[In numbers] so far.",
  text: "What sixty products in six fields add up to.",
  highlight: { value: "6", note: "Sectors, one method", text: "From lending to logistics, every project runs through the same four stages." },
  stats: [
    { value: "61", note: "Since 2017", text: "Products shipped across all six" },
    { value: "17", note: "Our largest field", text: "SaaS products, the most of any sector" },
    { value: "94%", note: "Repeat work", text: "Clients who come back" },
  ],
};

const ind = (
  slug: string, name: string, icon: string, tint: Tint, count: number, group: string, summary: string,
  heading: string, lead: string, field: string[], know: string[], help: string[],
  hl: Impact["highlight"], stats: Impact["stats"], related: string[],
): Industry & { group: string } => ({
  slug, name, icon, tint, count, group, summary, heading, lead,
  story: [
    { title: "The field", text: field },
    { title: "What we know", text: know },
    { title: "Where we help", text: help },
  ],
  impact: { label: `${name} impact`, title: "[In numbers] so far.", highlight: hl, stats },
  related,
});

export const industryList = [
  ind("fintech", "Fintech", "fintech", "green", 12, "Regulated",
    "Underwriting, onboarding and risk tools where accuracy and auditability matter.",
    "[Fintech.] Fast decisions that a person, and a regulator, can follow.",
    "Lending, payments and risk products where every automated decision has to be explained to a person, and sometimes to a regulator.",
    ["Financial products live under two pressures at once: customers expect an answer in minutes, and compliance expects every answer to be traceable. Most of the work is making both true.", "Our clients here are lenders, payment providers and the teams inside banks building something new."],
    ["Models in finance are only useful if a person can follow them. We design the explanation alongside the decision, so underwriters trust the tool and auditors can read it.", "Onboarding is where most customers are lost. We have rebuilt it four times, and each time cut the drop-off by more than half."],
    ["Discovery for new credit and payment products, underwriting and risk tools with models in the loop, onboarding and KYC flows, and the internal dashboards that run them."],
    { value: "10 wks", note: "Halcyon", text: "From the first workshop to an AI underwriting tool the lending team uses every day." },
    [{ value: "12", note: "Since 2017", text: "Fintech products shipped" }, { value: "−58%", note: "Onboarding", text: "Average drop-off after a rebuild" }, { value: "3 min", note: "Halcyon", text: "From application to decision" }],
    ["Halcyon", "Parallel", "Vertex Labs"]),
  ind("healthtech", "Healthtech", "healthtech", "blue", 8, "Regulated",
    "Patient-facing flows and clinical tooling, built with privacy from day one.",
    "[Healthtech.] Care that fits in a pocket, with privacy from the first screen.",
    "Patient apps and clinical tools where privacy, accessibility and plain language matter more than features.",
    ["Health products are used by people on their worst days, and by clinicians with no time to spare. Both need fewer screens, not more.", "We work with care providers and the startups building for them, always with clinicians in the room."],
    ["Privacy is designed in, not added: what is stored, where, and who can see it is decided in discovery. Accessibility is tested with real patients, including older ones.", "Clinical language needs translating twice: once for patients, and once for the model."],
    ["Patient apps, booking and triage flows, clinical dashboards, and careful use of models for summarising and routing."],
    { value: "4.8", note: "Arcadia Health", text: "App store rating for the patient app, six months after launch." },
    [{ value: "8", note: "Since 2019", text: "Healthtech products shipped" }, { value: "AA", note: "WCAG", text: "Accessibility on every patient flow" }, { value: "−40%", note: "Arcadia", text: "Calls to the front desk" }],
    ["Arcadia Health", "Northwind", "Lumen"]),
  ind("retail", "Retail and commerce", "retail", "orange", 14, "Consumer",
    "Catalogue, search and merchandising systems that learn from every visit.",
    "[Retail and commerce.] Stores that learn what their customers are looking for.",
    "Headless storefronts, search and merchandising tools that get better with every visit.",
    ["Retail moves fast and margins are thin, so every change has to pay for itself. Search, product data and checkout are where it usually does.", "Our clients are retailers moving off a monolith, and brands selling direct for the first time."],
    ["Search is the store for most visitors. We tune it on real queries, measure it weekly, and use models where they beat rules, not everywhere.", "Headless only helps if the team can run it. We build the merchandising tools as carefully as the storefront."],
    ["Headless storefronts, search and recommendations, product data pipelines, and merchandising and pricing tools."],
    { value: "3.4×", note: "Meridian", text: "Faster search, and a team that finally trusts the results." },
    [{ value: "14", note: "Since 2017", text: "Commerce products shipped" }, { value: "+22%", note: "Meridian", text: "Conversion from search" }, { value: "0.9 s", note: "Median", text: "Page load on the new storefronts" }],
    ["Meridian", "Lumen", "Halcyon"]),
  ind("saas", "SaaS", "saas", "ruby", 17, "Operations",
    "Onboarding, growth and AI features inside platforms that already work.",
    "[SaaS.] Features people find, use and keep paying for.",
    "Onboarding, growth and AI features inside platforms that already have customers, and cannot afford to break them.",
    ["Most SaaS work is not a blank page. It is a product with paying customers, a backlog, and a team that needs to keep shipping while we help.", "We join as an extension of that team, not a replacement."],
    ["Onboarding decides retention. We measure where people stall, fix the first ten minutes, and add AI where it removes a step rather than adding a feature.", "Internal tooling is SaaS too: the tools a company builds for itself deserve the same care."],
    ["Onboarding and activation, AI features inside existing products, design systems, and internal tools."],
    { value: "+31%", note: "Parallel", text: "Activation in the first week after the new onboarding shipped." },
    [{ value: "17", note: "Our largest field", text: "SaaS products shipped" }, { value: "2 wks", note: "Cycles", text: "A demo every other Friday" }, { value: "6", note: "Design systems", text: "Built and handed over" }],
    ["Parallel", "Vertex Labs", "Northwind"]),
  ind("logistics", "Logistics", "logistics", "green", 6, "Operations",
    "Planning and operations dashboards that turn data into decisions.",
    "[Logistics.] Turning operational data into decisions people can act on.",
    "Planning tools, fleet dashboards and agent workflows that turn operational data into the next decision.",
    ["Logistics runs on data that is late, partial and spread across systems. The job is to make it useful to the person who has to decide what happens next.", "Our clients run fleets, warehouses and the operations teams behind them."],
    ["Dashboards fail when they show everything. We design them around the five decisions a planner makes most, and let models suggest the rest.", "Agents are useful here: routine replanning and paperwork can run themselves, with a person approving the exceptions."],
    ["Fleet and planning dashboards, agent workflows for operations, data integration, and mobile tools for drivers and warehouse staff."],
    { value: "−18%", note: "Oakline", text: "Empty kilometres across the fleet in the first quarter." },
    [{ value: "6", note: "Since 2020", text: "Logistics products shipped" }, { value: "2 yrs", note: "Northwind", text: "Of agent workflows in production" }, { value: "5", note: "Decisions", text: "Every dashboard is built around" }],
    ["Oakline", "Northwind", "Vertex Labs"]),
  ind("public", "Public sector", "public", "blue", 4, "Regulated",
    "Accessible digital services for everyone who needs them.",
    "[Public sector.] Services that work for everyone, including the people who need them most.",
    "Digital public services built for everyone who needs them, including the people least likely to use a website.",
    ["Public services cannot choose their users. Everything has to work for a pensioner on an old phone and a business filing on a deadline.", "We work with agencies and the partners who deliver for them."],
    ["Plain language does more than any feature. We test every form with real residents and rewrite until the questions answer themselves.", "Procurement and accessibility rules are constraints we plan for from the first week, not surprises at the end."],
    ["Service design and discovery, accessible forms and portals, and the case-handling tools behind them."],
    { value: "AA", note: "WCAG 2.2", text: "Every public service we have shipped meets it, tested with residents." },
    [{ value: "4", note: "Since 2021", text: "Public services shipped" }, { value: "−35%", note: "Support", text: "Calls about a form after a rewrite" }, { value: "100%", note: "Plain language", text: "Every form tested with residents" }],
    ["Lumen", "Arcadia Health", "Parallel"]),
];

// Work: the case studies. DRAFT: every client, quote and number here is the
// homepage's sample content, written out.
export type Case = {
  slug: string;
  client: string;
  heading: string;
  lead: string;
  services: string[];
  industry: string;
  year: string;
  tint: Tint;
  story: { title: string; text: string[] }[];
  impact: Impact;
  related: string[];
};

export const workPage = {
  meta: "Work · 8 case studies",
  title: "[Selected] work.",
  lead: "Three projects on the board right now, the rest delivered. Each one started with a question and ended with something people use every day.",
  indexLabel: "Case studies",
  indexTitle: "[On the board] right now.",
  indexText: "The longest relationship is Northwind, since 2024.",
  filters: ["All", "Active", "Delivered"],
  clientsLabel: "Clients",
  clientsTitle: "[Who we've] built for.",
  clientsText: "Teams in health, finance, logistics and research, some of them since 2017.",
};

export const workImpact: Impact = {
  label: "What clients say",
  title: "[Our] impact.",
  text: "Behind every case study, a number someone refused to round.",
  highlight: { value: "3.4×", note: "Meridian", text: "Faster search, and a team that finally trusts the results." },
  stats: [
    { value: "60+", note: "Since 2017", text: "Products shipped" },
    { value: "10 wks", note: "Halcyon", text: "From the first workshop to launch" },
    { value: "94%", note: "Repeat work", text: "Clients who come back" },
  ],
};

const cs = (
  slug: string, client: string, heading: string, lead: string, services: string[], industry: string, year: string, tint: Tint,
  challenge: string[], approach: string[], outcome: string[], hl: Impact["highlight"], stats: Impact["stats"], related: string[],
): Case => ({
  slug, client, heading, lead, services, industry, year, tint,
  story: [
    { title: "The challenge", text: challenge },
    { title: "The approach", text: approach },
    { title: "The outcome", text: outcome },
  ],
  impact: { label: "Project impact", title: "[What it] changed.", highlight: hl, stats },
  related,
});

export const caseList: Case[] = [
  cs("halcyon", "Halcyon", "[Halcyon.] A loan decision in minutes, with every reason in plain sight.", "An AI underwriting tool for a digital lender: applications decided in minutes, every decision explained.", ["discovery", "planning", "implementation"], "fintech", "2025–2026", "green",
    ["Halcyon’s underwriters spent most of their day copying numbers between systems. Applications waited three days for a decision, and the best applicants did not wait.", "A model could help, but only if underwriters and auditors could follow its reasoning."],
    ["Two weeks of discovery with the underwriting team showed where the time went: not in judgement, but in collecting evidence. We designed the tool around that evidence.", "The model proposes; the underwriter decides. Every proposal comes with the three facts that drove it, in plain language."],
    ["The tool launched ten weeks after the first workshop. Simple applications are decided in minutes; complex ones reach an underwriter with the evidence already gathered.", "The lending team uses it every day, and the auditors signed it off first time."],
    { value: "10 wks", note: "Discovery to launch", text: "From the first workshop to a tool the whole lending team uses every day." },
    [{ value: "3 min", note: "Decision time", text: "For a simple application, down from three days" }, { value: "−58%", note: "Onboarding", text: "Drop-off in the new application flow" }, { value: "100%", note: "Audit", text: "Decisions with a readable reason" }],
    ["Parallel", "Vertex Labs", "Meridian"]),
  cs("arcadia-health", "Arcadia Health", "[Arcadia.] A clinic in your pocket, built for patients of every age.", "A patient app for a network of clinics: booking, results and messages in one place, built for patients of every age.", ["discovery", "planning", "implementation", "maintenance"], "healthtech", "2026", "blue",
    ["Arcadia’s patients booked by phone, waited on hold for results, and called again to ask what they meant. The front desks spent half the day on the phone.", "Many patients are over seventy. Whatever replaced the phone had to work for them first."],
    ["We tested every screen with patients in the clinics, including the oldest. Fewer screens won every time.", "Results arrive with a short plain-language summary, written by a model and checked by a clinician before it is sent."],
    ["Booking, results and messages now live in one app. Calls to the front desk dropped by forty percent in three months, and the app holds a 4.8 rating."],
    { value: "4.8", note: "App store rating", text: "Six months after launch, from patients of every age." },
    [{ value: "−40%", note: "Front desk", text: "Calls in the first three months" }, { value: "AA", note: "WCAG 2.2", text: "On every patient flow" }, { value: "71%", note: "Adoption", text: "Of patients booking in the app" }],
    ["Halcyon", "Lumen", "Northwind"]),
  cs("northwind", "Northwind", "[Northwind.] Operations that run themselves, with people on the exceptions.", "Agent workflows for a logistics operator: routine replanning and paperwork handled by agents, exceptions handled by people.", ["implementation", "maintenance"], "logistics", "2024–2026", "orange",
    ["Northwind’s planners spent their mornings on paperwork and their afternoons replanning routes after the morning’s surprises. The decisions that needed them waited.", "They wanted automation, but not a black box running the fleet."],
    ["We started with one workflow, customs paperwork, and ran it beside the people doing it for a month before it ran alone.", "Each new workflow follows the same path: shadow, suggest, then act with a person approving the exceptions."],
    ["Six workflows now run in production. Planners approve exceptions instead of filling forms, and Northwind has been with us since 2024, our longest relationship."],
    { value: "6", note: "Workflows in production", text: "Agents handling routine replanning and paperwork, with people on the exceptions." },
    [{ value: "2 yrs", note: "Since 2024", text: "Our longest relationship" }, { value: "−11 h", note: "Per planner", text: "Of paperwork a week" }, { value: "99.2%", note: "Accuracy", text: "On customs documents" }],
    ["Oakline", "Vertex Labs", "Halcyon"]),
  cs("meridian", "Meridian", "[Meridian.] Search that finally understands what forty thousand products mean.", "A headless store with a rebuilt search for a retailer with forty thousand products.", ["implementation"], "retail", "2025", "ruby",
    ["Meridian’s customers searched for what they wanted and found something else. The old search matched words, not intent, and the team had stopped trusting it.", "Moving to headless commerce was the chance to fix it properly."],
    ["We rebuilt search on real queries: the ten thousand most common, measured every week. A model ranks the results; rules handle what the business must guarantee.", "The merchandising tools were designed with the team that uses them, so they can tune search without us."],
    ["The new search is 3.4 times faster, conversion from search rose by twenty-two percent, and the team finally trusts the results."],
    { value: "3.4×", note: "Faster search", text: "And a team that finally trusts the results." },
    [{ value: "+22%", note: "Conversion", text: "From search" }, { value: "0.9 s", note: "Median", text: "Page load on the new store" }, { value: "40k", note: "Catalogue", text: "Products in the new search" }],
    ["Lumen", "Halcyon", "Parallel"]),
  cs("oakline", "Oakline", "[Oakline.] A whole fleet on one screen, from the depot to the driver.", "A planning dashboard for a fleet operator, built around the five decisions a planner makes most.", ["planning", "implementation"], "logistics", "2025", "green",
    ["Oakline had data on every truck and no way to use it. Planners had eleven tabs open and still drove empty kilometres.", "They needed fewer numbers, not more."],
    ["We watched planners work for a week and listed every decision they made. Five decisions covered most of the day, so the dashboard was built around those five.", "A model suggests the next load for every empty truck; the planner accepts or ignores it."],
    ["Empty kilometres fell by eighteen percent in the first quarter, and the eleven tabs became one screen."],
    { value: "−18%", note: "Empty kilometres", text: "Across the fleet in the first quarter." },
    [{ value: "1", note: "Screen", text: "Instead of eleven tabs" }, { value: "5", note: "Decisions", text: "The dashboard is built around" }, { value: "64%", note: "Suggestions", text: "Accepted by planners" }],
    ["Northwind", "Vertex Labs", "Meridian"]),
  cs("vertex-labs", "Vertex Labs", "[Vertex.] Internal tools the team actually wants to open every morning.", "Internal tooling for a SaaS company: the admin, support and billing tools behind a product with forty thousand customers.", ["planning", "implementation", "maintenance"], "saas", "2024–2025", "blue",
    ["Vertex’s product was polished; the tools behind it were not. Support agents switched between five systems to answer one ticket.", "Every hour lost there was an hour a customer waited."],
    ["We treated the internal tools as a product: personas, journeys and a design system, the same as for customers.", "One console replaced five systems, with a model drafting replies that agents edit and send."],
    ["Ticket handling time halved, and the design system now powers both the internal tools and the customer product."],
    { value: "−50%", note: "Handling time", text: "Per support ticket, with one console instead of five systems." },
    [{ value: "5 → 1", note: "Systems", text: "Per support ticket" }, { value: "1", note: "Design system", text: "For internal and customer tools" }, { value: "18 mo", note: "Together", text: "From planning to maintenance" }],
    ["Parallel", "Northwind", "Oakline"]),
  cs("parallel", "Parallel", "[Parallel.] The first ten minutes, redesigned so new customers stay.", "A new onboarding for a B2B data platform: from sign-up to the first useful result in one sitting.", ["discovery", "implementation"], "saas", "2024", "orange",
    ["Parallel’s trial users signed up, connected nothing and left. The product was powerful; the first ten minutes did not show it.", "Sales blamed the product, product blamed marketing."],
    ["Discovery settled it: users stalled at connecting their data. We rebuilt onboarding around a sample dataset, so the first result came before the first connection.", "A model suggests the first question to ask of the data, based on the user’s role."],
    ["Activation in the first week rose by thirty-one percent, and trial-to-paid conversion followed."],
    { value: "+31%", note: "Activation", text: "In the first week after the new onboarding shipped." },
    [{ value: "8 min", note: "Median", text: "From sign-up to first result" }, { value: "+19%", note: "Conversion", text: "From trial to paid" }, { value: "6 wks", note: "Discovery to launch", text: "For the new onboarding" }],
    ["Vertex Labs", "Halcyon", "Meridian"]),
  cs("lumen", "Lumen", "[Lumen.] Energy, explained in words every household understands.", "A marketing site for an energy provider that explains tariffs in plain language, for every customer.", ["implementation", "maintenance"], "public", "2024", "ruby",
    ["Lumen’s tariffs were fair and impossible to understand. Customers called to ask what they were paying for, and comparison sites told the story for them.", "The site had to work for everyone, including customers on old phones."],
    ["We rewrote every tariff in plain language and tested it with customers until the questions stopped.", "The site is fast on any connection and meets WCAG 2.2 AA, tested with real users."],
    ["Calls about tariffs fell by a third, and the new site loads in under a second on a mid-range phone."],
    { value: "−35%", note: "Calls about tariffs", text: "After every tariff was rewritten in plain language." },
    [{ value: "AA", note: "WCAG 2.2", text: "Tested with real users" }, { value: "0.8 s", note: "Load", text: "On a mid-range phone" }, { value: "12", note: "Tariffs", text: "Rewritten and tested" }],
    ["Meridian", "Arcadia Health", "Parallel"]),
];

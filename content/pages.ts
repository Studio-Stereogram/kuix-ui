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
  { href: "/#work", label: "Work" },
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
    "[Fintech.] Decisions you can audit.",
    "Lending, payments and risk products where every automated decision has to be explained to a person, and sometimes to a regulator.",
    ["Financial products live under two pressures at once: customers expect an answer in minutes, and compliance expects every answer to be traceable. Most of the work is making both true.", "Our clients here are lenders, payment providers and the teams inside banks building something new."],
    ["Models in finance are only useful if a person can follow them. We design the explanation alongside the decision, so underwriters trust the tool and auditors can read it.", "Onboarding is where most customers are lost. We have rebuilt it four times, and each time cut the drop-off by more than half."],
    ["Discovery for new credit and payment products, underwriting and risk tools with models in the loop, onboarding and KYC flows, and the internal dashboards that run them."],
    { value: "10 wks", note: "Halcyon", text: "From the first workshop to an AI underwriting tool the lending team uses every day." },
    [{ value: "12", note: "Since 2017", text: "Fintech products shipped" }, { value: "−58%", note: "Onboarding", text: "Average drop-off after a rebuild" }, { value: "3 min", note: "Halcyon", text: "From application to decision" }],
    ["Halcyon", "Parallel", "Vertex Labs"]),
  ind("healthtech", "Healthtech", "healthtech", "blue", 8, "Regulated",
    "Patient-facing flows and clinical tooling, built with privacy from day one.",
    "[Healthtech.] Care that fits in a pocket.",
    "Patient apps and clinical tools where privacy, accessibility and plain language matter more than features.",
    ["Health products are used by people on their worst days, and by clinicians with no time to spare. Both need fewer screens, not more.", "We work with care providers and the startups building for them, always with clinicians in the room."],
    ["Privacy is designed in, not added: what is stored, where, and who can see it is decided in discovery. Accessibility is tested with real patients, including older ones.", "Clinical language needs translating twice: once for patients, and once for the model."],
    ["Patient apps, booking and triage flows, clinical dashboards, and careful use of models for summarising and routing."],
    { value: "4.8", note: "Arcadia Health", text: "App store rating for the patient app, six months after launch." },
    [{ value: "8", note: "Since 2019", text: "Healthtech products shipped" }, { value: "AA", note: "WCAG", text: "Accessibility on every patient flow" }, { value: "−40%", note: "Arcadia", text: "Calls to the front desk" }],
    ["Arcadia Health", "Northwind", "Lumen"]),
  ind("retail", "Retail and commerce", "retail", "orange", 14, "Consumer",
    "Catalogue, search and merchandising systems that learn from every visit.",
    "[Retail and commerce.] Stores that learn.",
    "Headless storefronts, search and merchandising tools that get better with every visit.",
    ["Retail moves fast and margins are thin, so every change has to pay for itself. Search, product data and checkout are where it usually does.", "Our clients are retailers moving off a monolith, and brands selling direct for the first time."],
    ["Search is the store for most visitors. We tune it on real queries, measure it weekly, and use models where they beat rules, not everywhere.", "Headless only helps if the team can run it. We build the merchandising tools as carefully as the storefront."],
    ["Headless storefronts, search and recommendations, product data pipelines, and merchandising and pricing tools."],
    { value: "3.4×", note: "Meridian", text: "Faster search, and a team that finally trusts the results." },
    [{ value: "14", note: "Since 2017", text: "Commerce products shipped" }, { value: "+22%", note: "Meridian", text: "Conversion from search" }, { value: "0.9 s", note: "Median", text: "Page load on the new storefronts" }],
    ["Meridian", "Lumen", "Halcyon"]),
  ind("saas", "SaaS", "saas", "ruby", 17, "Operations",
    "Onboarding, growth and AI features inside platforms that already work.",
    "[SaaS.] Features people find.",
    "Onboarding, growth and AI features inside platforms that already have customers, and cannot afford to break them.",
    ["Most SaaS work is not a blank page. It is a product with paying customers, a backlog, and a team that needs to keep shipping while we help.", "We join as an extension of that team, not a replacement."],
    ["Onboarding decides retention. We measure where people stall, fix the first ten minutes, and add AI where it removes a step rather than adding a feature.", "Internal tooling is SaaS too: the tools a company builds for itself deserve the same care."],
    ["Onboarding and activation, AI features inside existing products, design systems, and internal tools."],
    { value: "+31%", note: "Parallel", text: "Activation in the first week after the new onboarding shipped." },
    [{ value: "17", note: "Our largest field", text: "SaaS products shipped" }, { value: "2 wks", note: "Cycles", text: "A demo every other Friday" }, { value: "6", note: "Design systems", text: "Built and handed over" }],
    ["Parallel", "Vertex Labs", "Northwind"]),
  ind("logistics", "Logistics", "logistics", "green", 6, "Operations",
    "Planning and operations dashboards that turn data into decisions.",
    "[Logistics.] Data into decisions.",
    "Planning tools, fleet dashboards and agent workflows that turn operational data into the next decision.",
    ["Logistics runs on data that is late, partial and spread across systems. The job is to make it useful to the person who has to decide what happens next.", "Our clients run fleets, warehouses and the operations teams behind them."],
    ["Dashboards fail when they show everything. We design them around the five decisions a planner makes most, and let models suggest the rest.", "Agents are useful here: routine replanning and paperwork can run themselves, with a person approving the exceptions."],
    ["Fleet and planning dashboards, agent workflows for operations, data integration, and mobile tools for drivers and warehouse staff."],
    { value: "−18%", note: "Oakline", text: "Empty kilometres across the fleet in the first quarter." },
    [{ value: "6", note: "Since 2020", text: "Logistics products shipped" }, { value: "2 yrs", note: "Northwind", text: "Of agent workflows in production" }, { value: "5", note: "Decisions", text: "Every dashboard is built around" }],
    ["Oakline", "Northwind", "Vertex Labs"]),
  ind("public", "Public sector", "public", "blue", 4, "Regulated",
    "Accessible digital services for everyone who needs them.",
    "[Public sector.] Services for everyone.",
    "Digital public services built for everyone who needs them, including the people least likely to use a website.",
    ["Public services cannot choose their users. Everything has to work for a pensioner on an old phone and a business filing on a deadline.", "We work with agencies and the partners who deliver for them."],
    ["Plain language does more than any feature. We test every form with real residents and rewrite until the questions answer themselves.", "Procurement and accessibility rules are constraints we plan for from the first week, not surprises at the end."],
    ["Service design and discovery, accessible forms and portals, and the case-handling tools behind them."],
    { value: "AA", note: "WCAG 2.2", text: "Every public service we have shipped meets it, tested with residents." },
    [{ value: "4", note: "Since 2021", text: "Public services shipped" }, { value: "−35%", note: "Support", text: "Calls about a form after a rewrite" }, { value: "100%", note: "Plain language", text: "Every form tested with residents" }],
    ["Lumen", "Arcadia Health", "Parallel"]),
];

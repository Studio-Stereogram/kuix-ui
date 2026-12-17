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
  { href: "/#industries", label: "Industries" },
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

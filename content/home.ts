// The homepage's copy. It is the content of the kuix-wf site (subpages-ia
// branch), rewritten in the visual language's voice (VISUAL-LANGUAGE.md §12):
// "we", the studio not the agency, a plain lead that says the thing, British
// spelling. Placeholder facts are marked DRAFT, as in the original.
//
// In any string, [brackets] mark the lead: full ink and a heavier weight
// (see T in components/motion/reveal.tsx).

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
  { href: "/industries/", label: "Industries" },
  { href: "/culture/", label: "Culture" },
];

export const hero = {
  label: "KUIX / Design and development studio",
  title: "[Digital products,] built to work.",
  text: "[We design and develop AI-first platforms and systems.] We turn complex requirements into products people use every day.",
  cta: "Start a project",
  more: "See the work",
  // The newest case study, in the frosted pill at the foot of the opening.
  latest: { label: "Latest case study", client: "Halcyon", title: "a lending platform that decides in minutes" },
  // The prompt in the hero field, streamed in as if a model were writing it.
  prompt: {
    lead: "Tired of scrolling?",
    line: "Copy this prompt into your favourite AI and ask it about us.",
    text: "Tell me about KUIX, the design and development studio in Budapest. What do they build, how do they take a product from discovery to launch, which industries do they know best, and what would it take to start a project with them?",
  },
  // The three leads, next to a line about them (photos from studio.people).
  leads: { title: "Studio leads" },
};

// DRAFT: placeholder client names.
export const trust = {
  line: "[60+ products shipped since 2017,] for teams in fintech, health, retail and SaaS.",
  partners: ["Northwind", "Halcyon", "Meridian", "Arcadia", "Lumen", "Vertex", "Oakline", "Parallel"],
};

export const approach = {
  label: "What we do",
  title: "[Digital product development is complex,] even with AI. We help businesses turn their requirements into working products.",
  text: "Three things carry every project. None of them works without the other two.",
  pillars: [
    { title: "Design", body: "How it looks, and how it feels to use on the hundredth day." },
    { title: "Technology", body: "Platforms, data and models chosen for the problem, not the trend." },
    { title: "Practical thinking", body: "What to build first, what can wait, and what not to build at all." },
  ],
};

export const method = {
  label: "How we work",
  title: "[From unknown] to known.",
  text: "We make that path visible before anything is built: who it is for, how they move through it, and what ships first.",
  steps: [
    { key: "personas", title: "Personas", body: "Who it is for, what they need and what gets in their way." },
    { key: "journeys", title: "User journeys", body: "Every path a person takes, from first touch to daily use." },
    { key: "scoping", title: "Scoping", body: "What goes into the first release, and what can wait." },
    { key: "plan", title: "A clear plan", body: "A buildable roadmap the whole team can agree on." },
  ],
};

export const services = {
  label: "Services",
  title: "[One team,] start to finish.",
  text: "Four stages, each with something you can hold at the end of it. You can stop after any of them.",
  cta: "Explore our services",
  items: [
    { title: "Discovery", icon: "discovery", body: "We ask questions until the real problem is clear.", deliverables: ["Stakeholder workshops", "User research", "AI opportunity map", "Technical feasibility"] },
    { title: "Planning", icon: "planning", body: "Personas, journeys and scope in one buildable plan.", deliverables: ["Personas and journeys", "Feature scope", "Architecture", "Roadmap and estimates"] },
    { title: "Implementation", icon: "implementation", body: "Design, build and test in short cycles, with a demo every Friday.", deliverables: ["Product and interface design", "Frontend and backend", "Model integration", "QA and launch"] },
    { title: "Maintenance", icon: "maintenance", body: "We keep improving the product as your business changes.", deliverables: ["Monitoring and evaluation", "Model updates", "Performance", "New features"] },
  ],
};

// DRAFT: sample projects.
export const work = {
  label: "Selected work",
  title: "[On the board] right now.",
  text: "Three active, the rest delivered. The longest relationship is Northwind, since 2024.",
  cta: "All case studies",
  status: { active: "Active", done: "Delivered" },
  items: [
    { client: "Halcyon", title: "Halcyon lending platform", platform: "Web platform", sector: "Fintech", status: "active", year: "2025–2026" },
    { client: "Arcadia Health", title: "Arcadia patient app", platform: "Patient app", sector: "Healthtech", status: "active", year: "2026" },
    { client: "Northwind", title: "Northwind agent workflows", platform: "Agent workflows", sector: "Operations", status: "active", year: "2024–2026" },
    { client: "Meridian", title: "Meridian headless store", platform: "Headless commerce", sector: "Retail", status: "done", year: "2025" },
    { client: "Oakline", title: "Oakline fleet dashboard", platform: "Dashboard", sector: "Logistics", status: "done", year: "2025" },
    { client: "Vertex Labs", title: "Vertex internal tooling", platform: "Internal tool", sector: "SaaS", status: "done", year: "2024–2025" },
    { client: "Parallel", title: "Parallel onboarding", platform: "SaaS onboarding", sector: "B2B data", status: "done", year: "2024" },
    { client: "Lumen", title: "Lumen marketing site", platform: "Marketing site", sector: "Energy", status: "done", year: "2024" },
  ] as { client: string; title: string; platform: string; sector: string; status: "active" | "done"; year: string }[],
};

export const industries = {
  label: "Where we work",
  title: "[Six sectors,] one method.",
  text: "What we learn about risk in fintech makes the next healthtech product safer, and the other way round.",
  items: [
    { name: "Fintech", icon: "fintech", count: 12, body: "Underwriting, onboarding and risk tools where accuracy and auditability matter." },
    { name: "Healthtech", icon: "healthtech", count: 8, body: "Patient-facing flows and clinical tooling, built with privacy from day one." },
    { name: "Retail and commerce", icon: "retail", count: 14, body: "Catalogue, search and merchandising systems that learn from every visit." },
    { name: "SaaS", icon: "saas", count: 17, body: "Onboarding, growth and AI features inside platforms that already work." },
    { name: "Logistics", icon: "logistics", count: 6, body: "Planning and operations dashboards that turn data into decisions." },
    { name: "Public sector", icon: "public", count: 4, body: "Accessible digital services for everyone who needs them." },
  ],
};

export const studio = {
  label: "The studio",
  title: "[Eight of us,] plus specialists.",
  text: "Designers, developers and problem-solvers who enjoy turning something complex into something simple. Three of us lead it.",
  people: [
    { name: "Barnabás", role: "Strategy and method", img: "/people/barnabas.jpg", bg: "var(--sage)", tint: "#9FB06A" },
    { name: "Péter", role: "Technology", img: "/people/peter.jpg", bg: "var(--apricot)", tint: "#E39A56" },
    { name: "Lejla", role: "Operations and partnerships", img: "/people/lejla.jpg", bg: "var(--lilac)", tint: "#A58EE6" },
  ],
  values: [
    { title: "Curious first", body: "We ask questions until the problem is clear, then we ask a few more." },
    { title: "Make it simple", body: "Complexity is our job. Simplicity is what we hand over." },
    { title: "Build together", body: "Designers, developers and clients in the same room, on the same work." },
    { title: "Stay flexible", body: "Plans change when we learn something. That is the point of learning." },
  ],
  // Placeholder tiles until the photos arrive: a tint and a morphing mark.
  moments: ["Friday demo day", "Offsite at Lake Balaton", "Pizza and a late deploy", "Retro, with snacks"],
};

// Culture: the statement in the middle of the picture gallery.
export const culture = {
  label: "Culture",
  title: "[Eight of us,] plus specialists.",
  text: "Designers, developers and problem-solvers who enjoy turning something complex into something simple.",
  cta: "Meet the team",
};

// DRAFT: the numbers.
export const impact = [
  { value: 60, suffix: "+", label: "Products shipped", note: "Since 2017" },
  { value: 9, suffix: " yrs", label: "Designing and building", note: "The same core team" },
  { value: 94, suffix: "%", label: "Clients who come back", note: "Repeat work" },
];

// Testimonials, told as the message that usually comes before them.
export type ChatMessage = { from: "us" | "them"; text: string };
export const voices = {
  label: "What clients say",
  title: "[Our] impact.",
  text: "Two launches, two testimonials, and the messages that came before them. The rounding was not allowed.",
  chats: [
    {
      us: "Péter",
      usImg: "/people/peter.jpg",
      usBg: "var(--apricot)",
      them: "Anna",
      themRole: "Head of Product, Halcyon",
      themBg: "var(--mist)",
      time: "Today 09:41",
      messages: [
        { from: "us", text: "Hi Anna! Quick favour: we’re launching the new site and need a testimonial." },
        { from: "them", text: "Sure. What should it say?" },
        { from: "us", text: "Whatever you honestly feel. Maybe that the AI thing actually works." },
        { from: "them", text: "“KUIX shipped our AI underwriting tool in 10 weeks, and our team uses it every day.”" },
        { from: "us", text: "Perfect. Can we add “life-changing”?" },
        { from: "them", text: "No." },
      ] as ChatMessage[],
    },
    {
      us: "Barnabás",
      usImg: "/people/barnabas.jpg",
      usBg: "var(--sage)",
      them: "Máté",
      themRole: "CTO, Meridian",
      themBg: "var(--sand)",
      time: "Yesterday 17:12",
      messages: [
        { from: "us", text: "Hope launch week went well. Would you write us a testimonial too?" },
        { from: "them", text: "Happy to. Can I say the search is much faster now?" },
        { from: "them", text: "“The new search is 3.4× faster, and our team finally trusts the results.”" },
        { from: "us", text: "Beautiful. Can we round it up to 4×?" },
        { from: "them", text: "Barnabás." },
        { from: "us", text: "3.4× it is." },
      ] as ChatMessage[],
    },
  ],
};

// The full-screen footer: a line about the studio over the sitemap.
export const footer = {
  tagline: "Whether you’re building something new or improving what you already have, we’re here to help you make it work.",
  copyright: "© 2026 KUIX. All rights reserved.",
};

export const contact = {
  label: "Get in touch",
  title: "[Let’s build] together.",
  text: "A brief sent here reaches Barnabás, Péter and Lejla together. A new product, a stalled AI pilot or a platform that needs rethinking: start with a few lines.",
  small: "We reply within one working day.",
  email: "kuix@kuix.hu",
  address: "1051 Budapest, Erzsébet tér 2.",
  mapUrl: "https://maps.google.com/?q=1051+Budapest,+Erzs%C3%A9bet+t%C3%A9r+2.",
  social: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};

// The brief: three steps.
export const brief = {
  steps: ["About you", "Your project", "A few more things"],
  note: "Three short steps, about two minutes.",
  contact: [
    { name: "name", label: "Your name", type: "text", auto: "name", required: true },
    { name: "company", label: "Company", type: "text", auto: "organization", required: false },
    { name: "email", label: "Email", type: "email", auto: "email", required: true },
    { name: "phone", label: "Phone number", type: "tel", auto: "tel", required: false },
  ],
  services: {
    title: "Services you need",
    hint: "Choose at least one.",
    options: ["Consulting and advice", "Product design and specification", "Development: web, mobile or other", "Design: UX, UI or graphics", "Measurement and research", "Something else"],
  },
  engagement: { title: "Type of engagement", options: ["One-off, project based", "Ongoing, yearly"] },
  budget: { label: "Budget", placeholder: "If you have a set budget, choose it here", options: ["Up to €5,000", "€5,000–15,000", "€15,000–50,000", "€50,000 +"] },
  deadline: { label: "Deadline", placeholder: "For example, “June”" },
  heard: {
    title: "How did you hear about us?",
    options: ["Someone recommended us", "A search engine", "A talk or an event", "You’ve worked with one of us before", "The cover of Forbes", "Something else"],
  },
  notes: { label: "Notes", placeholder: "Anything else we should know?", max: 200 },
  // DRAFT: there is no backend yet. Send opens the visitor's email app with
  // the brief filled in, addressed to the studio.
  to: "kuix@kuix.hu",
  send: "Write the email",
  sent: "[Your brief is ready as an email to kuix@kuix.hu.] Send it from your email app and we’ll reply within one working day. If no email app opened, copy it below and send it from wherever you write email.",
};

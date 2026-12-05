export const profile = {
  name: "Serob Khurshudyan",
  title: "Senior Full-Stack Engineer",
  location: "Armenia",
  timezone: "UTC+4",
  email: "serobkhurshudyan111@gmail.com",
  phone: "+374 94 998 222",
  linkedin: "https://www.linkedin.com/in/serob-khurshudyan/",
  github: "https://github.com/serob111/",
  toptalListing: "https://www.toptal.com/developers/openai/united-arab-emirates/dubai",
};

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#mobilio", label: "Mobilio" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export type EventTone = "ok" | "warn" | "err" | "info" | "idle";

/** Illustrative renewal-recovery flow shown in the hero console. */
export const heroEvents: { name: string; meta: string; tone: EventTone }[] = [
  { name: "customer.subscription.created", meta: "sub created", tone: "info" },
  { name: "invoice.payment_failed", meta: "card declined", tone: "err" },
  { name: "payment_intent.requires_action", meta: "3D Secure", tone: "warn" },
  { name: "queue.renewal_retry", meta: "attempt 2 in 48h", tone: "idle" },
  { name: "payment_intent.succeeded", meta: "$49.00", tone: "ok" },
  { name: "invoice.paid", meta: "dunning closed", tone: "ok" },
  { name: "rag.answer", meta: "4 sources, 410 ms", tone: "info" },
];

export const architecture = [
  { mark: "$", color: "#635BFF", title: "Stripe and Chargebee", text: "Charges, 3D Secure, invoices" },
  { mark: "API", color: "#E0234E", title: "Webhook API", text: "NestJS, idempotent handlers" },
  { mark: "Q", color: "#D82C20", title: "Queues", text: "Redis and BullMQ, retries" },
  { mark: "DB", color: "#336791", title: "PostgreSQL", text: "Ledger, row-level security" },
  { mark: "AI", color: "#10A37F", title: "AI layer", text: "OpenAI and Claude, RAG" },
];

export const stats = [
  { value: "1M+ users", label: "on the SaaS whose billing I run, with 10,000+ active subscriptions" },
  { value: "10–15% fewer", label: "failed renewals after reworking 3D Secure, retries and dunning" },
  { value: "20,000 jobs", label: "processed every day through Redis and BullMQ queues" },
  { value: "Under 500 ms", label: "for SQL queries that used to take 2–3 seconds" },
];

export const cases = [
  {
    year: "2026",
    title: "AI real estate platform, core built in three months",
    org: "FelixSells.ai, contract through Toptal",
    body: "An 18-step seller onboarding, transaction workflows and a RAG assistant over about 1,000 past deals that finds the right document, drafts the listing and estimates a price. Seven integrations including Stripe, Persona identity checks and DocuSeal e-signatures.",
    stack: "Next.js, TypeScript, Supabase, PostgreSQL with row-level security, Claude API, Stripe, Persona, DocuSeal, Twilio, Slack",
  },
  {
    year: "2024 to now",
    title: "Subscription billing for 10,000+ subscribers",
    org: "AppsGeyser, full-time",
    body: "I own Stripe and Chargebee billing for a platform with over a million monthly users. Reworking 3D Secure, off-session renewals, retries and dunning cut failed renewals by roughly 10–15%. Heavy work moved to queues, and slow queries went from seconds to milliseconds.",
    stack: "Node.js, TypeScript, React, Next.js, MySQL, Redis, BullMQ, Stripe, Chargebee, Nginx",
  },
  {
    year: "2023 to 2024",
    title: "Live auctions for about 5,000 vehicles",
    org: "Gauge Automotive, full-time",
    body: "A car marketplace with hundreds of auctions running at once. Real-time bid updates, auction state and bid eligibility enforced on the server, and dashboards for buyers and sellers.",
    stack: "React, TypeScript, Redux, Node.js, Express, WebSockets",
  },
];

export const workSteps = [
  {
    title: "A call and a written plan",
    text: "We agree on scope, risks and a first milestone. You get the plan in writing within two days.",
  },
  {
    title: "Small milestones you can test",
    text: "Working features on staging every week, with short written updates instead of long meetings.",
  },
  {
    title: "Launch and stay on it",
    text: "Deploy, monitoring and production support, plus documentation your team can keep using.",
  },
];

export const tools = [
  "Node.js",
  "NestJS",
  "TypeScript",
  "React",
  "Next.js",
  "PostgreSQL",
  "Supabase",
  "Redis",
  "BullMQ",
  "Stripe",
  "Chargebee",
  "OpenAI",
  "Claude",
  "React Native",
  "Docker",
  "AWS",
];

export const experience = [
  { org: "AppsGeyser", role: "Senior Full-Stack Engineer", period: "2024 to now" },
  { org: "FelixSells.ai", role: "Full-Stack Developer through Toptal", period: "2026" },
  { org: "SDH-IT", role: "Senior Front-End Developer", period: "2025 to 2026" },
  { org: "Gauge Automotive", role: "Full-Stack Developer", period: "2023 to 2024" },
  { org: "Metacade", role: "Senior Frontend Developer", period: "2022 to 2023" },
  { org: "Prof It", role: "Backend Engineer", period: "2020 to 2022" },
];

export const education = "B.Sc. in Finance, Armenian State University of Economics";

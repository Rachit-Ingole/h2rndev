/*
 * All editable site content lives here.
 * Swap placeholders for real clients / testimonials without touching components.
 */

export const site = {
  name: "H2RN Dev",
  email: "H2RN.dev@gmail.com",
  tagline: "Four minds. One development team.",
  // add { label, href } entries once social profiles are supplied
  socials: [] as { label: string; href: string }[],
};

export function mailto(subject?: string, body?: string) {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}${params.length ? `?${params.join("&")}` : ""}`;
}

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "why", label: "Why us" },
  { id: "clients", label: "Clients" },
  { id: "testimonials", label: "Testimonials" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
] as const;

/* ---------- hero badges ---------- */

/* What people turn up with. One badge each: printed `lead`, hand-written `ask`. Keep `ask` short. */
export const asks: { lead: string; ask: string; color: string }[] = [
  { lead: "I need a", ask: "website", color: "var(--color-tomato)" },
  { lead: "I need an", ask: "app", color: "var(--color-pen)" },
  { lead: "I have a", ask: "problem", color: "var(--color-ink)" },
  { lead: "I have a", ask: "weird idea", color: "#0b7a4b" },
];

/* ---------- logo letters ---------- */

/* H2RN = two H's, a 2, an R and an N, each drawn by hand */
export type Letter = "H1" | "H2" | "R" | "N" | "two";

/* ---------- services ---------- */

export type ServiceId = "ai" | "web" | "webapp" | "apps" | "automation" | "ux";

export type Service = {
  id: ServiceId;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: "ai",
    title: "AI tools",
    description:
      "Apps and workflows with AI inside, or AI added to something you already run. Good for the jobs that start with a messy pile of text.",
  },
  {
    id: "web",
    title: "Websites",
    description:
      "Company sites, campaign pages, product pages and landing pages that work on whatever screen people open them on.",
  },
  {
    id: "webapp",
    title: "Web apps",
    description:
      "Dashboards, portals, platforms and management systems, built around the way your team already works.",
  },
  {
    id: "apps",
    title: "Mobile and desktop apps",
    description:
      "One product across phone and computer, with the features people need and not twenty they don't.",
  },
  {
    id: "automation",
    title: "Automation and custom software",
    description:
      "Internal tools and API integrations that take over the copying, pasting and reminding.",
  },
  {
    id: "ux",
    title: "Design and prototypes",
    description:
      "Rough idea in, clickable prototype out. We work through the screens with you before anyone writes the real thing.",
  },
];

/* ---------- why ---------- */

export const reasons: { title: string; description: string }[] = [
  {
    title: "We move quickly",
    description: "Four people can decide something over lunch and start on it that afternoon.",
  },
  {
    title: "We take deadlines seriously",
    description: "You get a plan up front and regular word on where things are.",
  },
  {
    title: "You talk to the builders",
    description: "Your messages go straight to the people working on your product.",
  },
  {
    title: "No template",
    description: "We work out what the problem is first, then build around that.",
  },
  {
    title: "Current tools, chosen on purpose",
    description: "We pick technology that suits the job and that someone can still maintain later.",
  },
  {
    title: "Your feedback changes things",
    description: "We show you work while it's still easy to change.",
  },
];

/* ---------- clients ---------- */

export type Client = {
  name: string;
  /** file in public/. shown on its own, so it should include the name. leave out for a text-only entry */
  logo?: string;
  category?: string;
  description?: string;
  /** marks the entry as a stand-in until a real client is approved */
  placeholder?: boolean;
};

export const clients: Client[] = [
  { name: "Anubhavv Foundation", logo: "clients/anubhavv.webp" },
  { name: "ThinkSharp Foundation", logo: "clients/thinksharp.webp" },
  { name: "SPCM & Associates", logo: "clients/spcm.webp" },
];

/* ---------- testimonials ---------- */

export type Testimonial = {
  name: string;
  role?: string;
  company?: string;
  quote: string;
  /** optional profile photo or company logo */
  image?: string;
  placeholder?: boolean;
};

// "Coming soon" cards. Swap in approved testimonials only, and drop `placeholder`.
export const testimonials: Testimonial[] = [
  {
    name: "Coming soon",
    quote: "Nothing here yet. Client quotes are coming soon.",
    placeholder: true,
  },
  {
    name: "Coming soon",
    quote: "This spot is saved for a real quote. We'd rather wait than make one up.",
    placeholder: true,
  },
  {
    name: "Coming soon",
    quote: "Work with us and this one could be yours.",
    placeholder: true,
  },
];

/* ---------- process ---------- */

export const processSteps = [
  {
    title: "Discover",
    description: "We ask a lot of questions: your idea, who it's for, what's in the way, what a good result looks like.",
  },
  {
    title: "Plan",
    description: "We agree on scope, priorities, a timeline and how we'll build it.",
  },
  {
    title: "Build",
    description: "We work in short stages and show you each one.",
  },
  {
    title: "Refine",
    description: "We test it, use it, listen to you and fix what's annoying.",
  },
  {
    title: "Launch",
    description: "We help you release it and agree on what happens next, support included.",
  },
];

/* ---------- faq ---------- */

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "We work on AI solutions, websites, landing pages, web applications, mobile or desktop apps, automation, integrations, and custom software.",
  },
  {
    q: "Who do you work with?",
    a: "We are open to working with companies, startups, NGOs, student organisations, and individuals who have a clear problem or idea they want to develop.",
  },
  {
    q: "Do you work on projects from scratch?",
    a: "Yes. We can help shape an early idea, define the scope, plan the product, and build it. We can also contribute to an existing project.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope and complexity. After understanding your requirements, we can propose a realistic timeline and milestones.",
  },
  {
    q: "Can we request changes during development?",
    a: "Yes. We build feedback and review points into the process. Larger changes to scope may affect the timeline and estimate, which we will discuss clearly.",
  },
  {
    q: "How do we get started?",
    a: "Email us at H2RN.dev@gmail.com with a short description of your idea, what you need, and any timeline you have in mind.",
  },
];

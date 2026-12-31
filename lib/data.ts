export const PROFILE = {
  name: "Natnael Demelash",
  role: "Software & Automation Engineer",
  email: "natnael.dev101@gmail.com",
  location: "Addis Ababa, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  github: "https://github.com/NatnaelDemelash",
  linkedin: "https://www.linkedin.com/in/natnaeldemelash/",
};

export const NAV_LINKS = [
  { label: "Services", id: "services" },
  { label: "Work", id: "projects" },
  { label: "Automations", id: "automations" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
];

/** Interactive concepts: working demos on sample data, not finished products. */
export const CONCEPTS = [
  {
    id: "busywork",
    title: "Busywork",
    tagline: "Describe the task you hate. Watch it run itself.",
    description:
      "A boring weekly task, turned into a process that runs on its own. Press Break it to see what happens when a step fails.",
  },
  {
    id: "paper-trail",
    title: "Paper Trail",
    tagline: "Every number shows where it came from.",
    description:
      "An invoice checked against its order. Point at any value to see its source, and see why the wrong total is held for approval.",
  },
  {
    id: "front-desk",
    title: "Front Desk",
    tagline: "Answers the call. Fills the calendar.",
    description:
      "How a voice assistant could handle a booking call: offer free times, book one and confirm. Press Play call to follow it.",
  },
] as const;

export type ConceptId = (typeof CONCEPTS)[number]["id"];

export const PROJECTS = [
  {
    title: "ExplainThisBug",
    description: "Explains error messages at your level and suggests a fix.",
    tech: "Next.js · Groq AI",
    href: "https://explain-this-bug.vercel.app/",
  },
  {
    title: "CronEase",
    description: "Turns plain English into cron schedules, and back.",
    tech: "Next.js · TypeScript",
    href: "https://cron-ease-beta.vercel.app/",
  },
  {
    title: "Upwork Job Alert",
    description: "Finds fresh listings, and AI sends only good matches to Telegram.",
    tech: "n8n · Groq AI",
    href: "https://github.com/NatnaelDemelash/upwork-job-alert-n8n",
  },
];

export const AUTOMATIONS = [
  {
    title: "An inbox that answers itself",
    description:
      "An AI agent reads each message, looks up the customer, and drafts a reply using your own documents. Your team approves it with one click.",
    steps: ["Inbox", "AI agent", "Approve", "Reply"],
    safeguard: "If the AI isn't sure, a person gets the message with the full context.",
  },
  {
    title: "Documents in, clean data out",
    description:
      "Invoices, forms and PDFs are read, checked against your records, and saved where they belong. Nobody retypes a thing.",
    steps: ["PDF", "AI reader", "Check", "Save"],
    safeguard: "Totals that don't match are held for review, never saved silently.",
  },
  {
    title: "Every tool telling the same story",
    description:
      "Your CRM, spreadsheets, payments and chat stay in sync as things happen, even when the tools have no ready-made integration.",
    steps: ["Webhook", "n8n", "API", "Sync"],
    safeguard: "The same event arriving twice never creates a duplicate record.",
  },
  {
    title: "Follow-ups that never slip",
    description:
      "New leads get a quick reply, a reminder if they go quiet, and a booking link when they're ready. It stops the moment they answer.",
    steps: ["Lead", "Wait", "Follow up", "Book"],
    safeguard: "Failed messages are retried, then flagged to your team with the reason.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    caption: "Interfaces that feel fast and premium.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue", "Framer Motion"],
  },
  {
    title: "Automation & Workflow",
    caption: "Glue the tools your team already uses.",
    items: ["n8n", "Zapier", "API integrations", "Slack API", "Jira Automation", "AI agents"],
  },
  {
    title: "Backend",
    caption: "Enough backend to ship end-to-end.",
    items: ["Node.js", "Supabase", "Firebase", "REST APIs"],
  },
  {
    title: "Tools & DevOps",
    caption: "How the work gets shipped.",
    items: ["Git & GitHub", "Vercel", "Postman", "Jira", "Slack", "Trello"],
  },
];

export const EXPERIENCES = [
  {
    period: "Jan 2024 — Present",
    role: "Software Engineer",
    company: "GoodayOn",
    current: true,
    points: [
      "Lead a small engineering team: plan the work, review code, and help teammates grow.",
      "Design, build and maintain the n8n automations that daily operations run on, from first spec to production.",
      "Build internal web apps and connect them to Slack, Jira and other APIs.",
    ],
    tech: ["React", "Next.js", "Vue", "Tailwind", "Firebase", "n8n", "Slack API"],
  },
  {
    period: "Feb 2021 — Dec 2023",
    role: "IT Support",
    company: "GoodayOn",
    points: [
      "Led the operations team and drove process improvements across multiple projects.",
      "Introduced Jira automations that removed manual steps from everyday workflows.",
      "Ran projects in Jira and Trello alongside cross-functional teams.",
    ],
    tech: ["Jira", "Jira Automation", "Trello"],
  },
  {
    period: "May 2019 — Jul 2019",
    role: "Junior Developer (Intern)",
    company: "Addis Ababa University",
    points: [
      "Built front-end features and UI enhancements with designers and senior developers.",
      "Debugged and polished interfaces for larger client projects.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

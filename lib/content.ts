/* ---------------------------------------------------------------------------
 * Marketing copy
 *
 * Every claim here must match the product as it is. Mark each feature with
 * its real status: "available" (in the product today), "in-development"
 * (in the version 1.0 scope) or "planned" (on the roadmap, after 1.0).
 * Do not add testimonials, customer names or metrics until they are real.
 * ------------------------------------------------------------------------- */

export const siteConfig = {
  name: "aga-pay",
  tagline: "Payroll and HR for Indian businesses",
  description:
    "Payroll and HR software for Indian businesses. Salary structures, leave and attendance, monthly payroll with approval, and payslips in one place. Early access is open.",
  links: {
    earlyAccess: "/#early-access",
    features: "/#features",
  },
};

export const navLinks = [
  { label: "Product", href: "/#product" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Docs", href: "/docs" },
  { label: "Download", href: "/download" },
];

export const heroContent = {
  badge: "Early access is open",
  headline: "Payroll and HR for",
  headlineHighlight: "Indian businesses",
  subheadline:
    "Salary structures, leave and attendance, monthly payroll runs you approve, and payslips, all in one place.",
  primaryCta: "Join early access",
  secondaryCta: "See what's included",
};

export type FeatureStatus = "available" | "in-development" | "planned";

export const featureStatusLabels: Record<FeatureStatus, string> = {
  available: "Built",
  "in-development": "In development",
  planned: "Planned",
};

export type FeatureCategoryId =
  | "hr-payroll"
  | "indian-payroll"
  | "data-migration"
  | "security"
  | "ai";

export const featureCategories: {
  id: FeatureCategoryId;
  title: string;
  subtitle: string;
  features: { name: string; description?: string; status: FeatureStatus }[];
}[] = [
  {
    id: "hr-payroll",
    title: "HR & Payroll",
    subtitle: "Employee records, leave, attendance and a monthly payroll run in one system.",
    features: [
      { name: "Employee records", description: "Departments, managers and employee profiles.", status: "available" },
      { name: "Leave management", description: "Leave types, holidays, balances and approvals.", status: "available" },
      { name: "Attendance", description: "Approved leave flows into attendance automatically.", status: "available" },
      { name: "Salary structures", description: "Earnings and deductions as fixed amounts, percentages or formulas.", status: "available" },
      { name: "Monthly payroll run", description: "Calculate, adjust, approve and lock, with an audit entry at each step.", status: "available" },
      { name: "Loss of pay", description: "Unpaid leave and absences reduce pay automatically.", status: "available" },
      { name: "Salary revisions and arrears", description: "Dated revisions, with arrears added to the next run.", status: "available" },
      { name: "Payslips", description: "On screen and as PDF.", status: "available" },
      { name: "Payroll reports", description: "Payroll register and summaries as CSV, Excel or PDF.", status: "available" },
      { name: "Bank payout file", description: "Net pay per employee, ready for your bank.", status: "in-development" },
      { name: "More languages", description: "English and Tamil today; Hindi, Bengali, Marathi, Telugu, Malayalam and Kannada to follow.", status: "in-development" },
      { name: "Full and final settlement", status: "planned" },
    ],
  },
  {
    id: "indian-payroll",
    title: "Indian Payroll",
    subtitle: "Statutory deductions for Indian employers, checked by a payroll professional before launch.",
    features: [
      { name: "Provident fund", description: "Wage ceiling, employee and employer shares.", status: "in-development" },
      { name: "ESI", description: "Eligibility by wage, employee and employer contributions.", status: "in-development" },
      { name: "Professional tax", description: "Income slabs you can edit for your state.", status: "in-development" },
      { name: "TDS on salary", status: "in-development" },
      { name: "Labour welfare fund", status: "in-development" },
      { name: "Statutory summaries", description: "Monthly PF, ESI and professional tax summaries for your accountant.", status: "in-development" },
      { name: "Statutory returns and Form 16", status: "planned" },
    ],
  },
  {
    id: "data-migration",
    title: "Moving In",
    subtitle: "Bring your employees and salaries across from Excel or another payroll tool.",
    features: [
      { name: "Employee and salary import", description: "Upload Excel or CSV, with errors reported before anything is saved.", status: "in-development" },
      { name: "Year-to-date figures", description: "Opening totals, so you can switch in the middle of the year.", status: "in-development" },
      { name: "Attendance import", status: "planned" },
    ],
  },
  {
    id: "security",
    title: "Security & Control",
    subtitle: "Decide who sees salaries, and keep a record of every payroll step.",
    features: [
      { name: "Permissions by role", description: "Control who can view, edit and approve payroll.", status: "available" },
      { name: "Approval before payroll is final", description: "A run is approved, then locked so it can't change.", status: "available" },
      { name: "Payroll audit trail", description: "Who calculated, changed, approved and locked each run, and when.", status: "available" },
      { name: "Your own address and isolated data", description: "Each business on its own subdomain, with its data kept apart.", status: "in-development" },
      { name: "One sign-in across Aganox apps", status: "in-development" },
    ],
  },
  {
    id: "ai",
    title: "AI Assistant",
    subtitle: "An assistant that prepares and explains payroll. You approve everything it prepares.",
    features: [
      { name: "Payroll preparation", description: "Gathers attendance, leave and salary changes into a draft run for your review.", status: "planned" },
      { name: "Payslip explainer", description: "Explains why a salary changed, line by line, from the actual calculation.", status: "planned" },
      { name: "Anomaly checks", description: "Flags unusual amounts before a run is approved.", status: "planned" },
      { name: "Assisted import", description: "Matches your spreadsheet columns to aga-pay's fields.", status: "planned" },
    ],
  },
];

export const roadmapContent = {
  badge: "Planned — not in the first release",
  title: "Coming later: an assistant that prepares payroll for your approval",
  subtitle:
    "We plan to add AI that does the gathering and explaining, while calculations keep following your rules and nothing is final until a person approves it.",
  examples: [
    {
      prompt: "Prepare April payroll",
      description:
        "The assistant collects attendance, leave and salary changes, then prepares the run for you to review and approve.",
    },
    {
      prompt: "Why did Ravi's salary change this month?",
      description:
        "The assistant explains the difference from the actual payroll calculation, such as a revision or unpaid days.",
    },
  ],
};

export const platformHighlights = [
  "Payroll runs you approve before they lock",
  "Leave and attendance flow into loss of pay",
  "An audit entry at every payroll step",
  "In the cloud, with a server edition to follow",
];

export const benefits = [
  "Leave and attendance feed payroll, so loss of pay isn't argued over every month",
  "Every run is calculated, reviewed, approved and then locked",
  "Payslips as PDF, and the payroll register as CSV, Excel or PDF",
  "Salary revisions and arrears carried into the next run",
  "Permissions decide who can see and approve salaries",
];

export const payrollMonthSteps = [
  { label: "Draft", description: "Start the month's run." },
  { label: "Calculated", description: "Salaries, deductions and loss of pay worked out from your rules." },
  { label: "Reviewed", description: "Adjust any line before it goes for approval." },
  { label: "Approved", description: "An authorised person signs off." },
  { label: "Locked", description: "The run can no longer change. Payslips are issued." },
];

export const pricingTiers = [
  {
    name: "Starter",
    price: "Free",
    description: "For small teams.",
    features: [
      "Up to 10 employees",
      "Monthly payroll and payslips",
      "Leave and attendance",
      "Email support",
    ],
    cta: "Join early access",
    href: "/#early-access",
    badge: null as string | null,
  },
  {
    name: "Growth",
    price: "Announced at launch",
    description: "For businesses with more than 10 employees.",
    features: [
      "More than 10 employees",
      "Statutory deductions as they are released",
      "Employee and salary import",
      "Priority support",
      "First three businesses: three months free",
    ],
    cta: "Join early access",
    href: "/#early-access",
    badge: "Early access offer" as string | null,
  },
  {
    name: "Server edition",
    price: "Contact us",
    description: "For organisations that want aga-pay on their own server.",
    features: [
      "Installed on your own server",
      "Your data stays on your premises",
      "Follows the cloud version",
    ],
    cta: "Ask about it",
    href: "/#early-access",
    badge: null as string | null,
  },
];

export const faqItems = [
  {
    question: "Can I use aga-pay today?",
    answer:
      "Not yet. We are working with our first businesses now, ahead of launch in 2027. Join early access and we'll be in touch to show you aga-pay and talk about your payroll.",
  },
  {
    question: "Which statutory deductions do you support?",
    answer:
      "aga-pay can already hold provident fund and professional tax as simple salary rules. Full support for provident fund, ESI, professional tax by state slab, labour welfare fund and TDS on salary is in development, and a payroll professional will check the calculations before launch.",
  },
  {
    question: "Is aga-pay AI-powered?",
    answer:
      "Not yet. An assistant that prepares payroll for your approval and explains payslips is on our roadmap. Calculations will always follow your rules, and nothing will be final until a person approves it.",
  },
  {
    question: "Can we move from Excel or another payroll tool?",
    answer:
      "Excel and CSV import for employees and salaries is in development, along with year-to-date figures so you can switch in the middle of the year.",
  },
  {
    question: "Which languages does aga-pay support?",
    answer:
      "English and Tamil today. Hindi, Bengali, Marathi, Telugu, Malayalam and Kannada are in development.",
  },
  {
    question: "Is it in the cloud, or on our own server?",
    answer:
      "aga-pay runs in the cloud, with each business on its own address. A server edition that you install on your own server will follow.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Free for up to 10 employees. Pricing above that will be announced at launch. The first three businesses with more than 10 employees get three months free.",
  },
];

export const earlyAccessContent = {
  title: "Join early access",
  subtitle:
    "Tell us about your business and we'll get in touch to show you aga-pay. The first three businesses with more than 10 employees get three months free.",
  privacyNote:
    "We use these details only to contact you about aga-pay. We don't share them with anyone else.",
  employeeBands: [
    { value: "2-10", label: "2 to 10" },
    { value: "11-50", label: "11 to 50" },
    { value: "51-100", label: "51 to 100" },
    { value: "101-300", label: "101 to 300" },
    { value: "301-1000", label: "301 to 1,000" },
    { value: "1000+", label: "More than 1,000" },
  ],
};

export const footerLinks = {
  product: [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Documentation", href: "/docs" },
    { label: "Server download", href: "/download" },
    { label: "FAQ", href: "/#faq" },
  ],
  company: [{ label: "Contact", href: "/#early-access" }],
};

/* ---------------------------------------------------------------------------
 * Server edition downloads
 *
 * Installers are hosted in Cloudflare R2 under `server/<version>/<fileName>`.
 * The bucket's public address comes from NEXT_PUBLIC_DOWNLOADS_BASE_URL at
 * build time (see .env.local.example).
 *
 * To publish a release: run scripts/publish-server-release.ps1, paste the
 * entry it prints below (it sets `published`, `releaseDate`, `size` and
 * `sha256`), then rebuild the site. An entry with `published: false`, or a
 * build without the base URL, is listed but shown as not yet available.
 * Newest release first.
 * ------------------------------------------------------------------------- */

export const downloadsBaseUrl = (process.env.NEXT_PUBLIC_DOWNLOADS_BASE_URL ?? "").replace(/\/+$/, "");

export type ServerRelease = {
  version: string;
  channel: "Stable" | "Preview";
  fileName: string;
  platform: string;
  /** True once the installer has been uploaded to R2. */
  published: boolean;
  /** ISO date, e.g. "2027-04-15". */
  releaseDate?: string;
  /** Human-readable size, e.g. "182 MB". */
  size?: string;
  sha256?: string;
  notes: string[];
};

/** Public R2 address of a release's installer, or null if it is not downloadable. */
export function releaseUrl(release: ServerRelease): string | null {
  if (!release.published || !downloadsBaseUrl) return null;
  return `${downloadsBaseUrl}/server/${encodeURIComponent(release.version)}/${encodeURIComponent(release.fileName)}`;
}

/** Public R2 address of the release's `.sha256` checksum file, or null. */
export function releaseChecksumUrl(release: ServerRelease): string | null {
  const url = releaseUrl(release);
  return url && release.sha256 ? `${url}.sha256` : null;
}

export const serverDownload = {
  title: "Download aga-pay Server",
  subtitle:
    "Install aga-pay on your own Windows server. The installer sets up the web app and API as a Windows service and connects them to your SQL Server.",
  contactHref: "/#pricing",
  releases: [
    {
      version: "1.0.0",
      channel: "Preview",
      fileName: "AganoxLms-Setup-1.0.0-x64.exe",
      platform: "Windows, 64-bit",
      published: true,
      releaseDate: "2026-12-12",
      size: "65.6 MB",
      sha256: "3d71be8c146079cda1ef4307325d5723d311685086238321938c9a6065801df5",
      notes: [
        "Installs the web app and API as the AganoxLmsApi Windows service.",
        "Detects existing SQL Server instances, or installs SQL Server 2025 Express.",
        "Upgrades in place: run a newer installer over an existing install; your configuration is kept.",
        "Starts automatically after a reboot, once a local SQL Server is running.",
        "Preview build: payroll rules have not yet been reviewed by a payroll professional.",
      ],
    },
  ] as ServerRelease[],
  requirements: [
    {
      component: "Operating system",
      requirement: "Windows Server 2019 or later, or Windows 10/11 (64-bit, x64)",
    },
    {
      component: "Database",
      requirement:
        "SQL Server 2025 Express (installed by setup if no instance is found) or an existing SQL Server instance. LocalDB is not supported.",
    },
    {
      component: ".NET runtime",
      requirement: "None to install; the runtime is included in the installer.",
    },
    { component: "Memory", requirement: "4 GB RAM recommended" },
    {
      component: "Disk space",
      requirement: "About 500 MB for the application, plus space for the database and logs",
    },
    { component: "Permissions", requirement: "Local administrator rights to run setup" },
    {
      component: "Network",
      requirement:
        "Internet access during setup if SQL Server Express is installed. The service listens on port 8080 by default; setup can add the Windows Firewall rule.",
    },
    {
      component: "HTTPS",
      requirement:
        "For access from other machines, place IIS or another reverse proxy with a TLS certificate in front of the service.",
    },
    {
      component: "Browser",
      requirement: "A current version of Chrome, Edge, Firefox or Safari",
    },
  ],
  installSteps: [
    "Download the installer and, if a checksum is listed, verify it.",
    "Run the installer as an administrator on the server.",
    "Choose the SQL Server instance (or let setup install SQL Server Express), the database name and the HTTP port.",
    "When setup finishes, open http://localhost:8080 (or your chosen port) on the server to sign in.",
  ],
};

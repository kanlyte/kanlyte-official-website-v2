import type { Prisma } from "@prisma/client";
import { serviceGroups } from "./company-services";

// PageContent and PageCapability remain editable in the content manager.
type Details = {
  heading: [string, string];
  focus: string;
  capabilities?: [string, string][];
};

const details: Record<string, Details> = {
  "web-cloud": {
    heading: ["Your business,", "always online."], focus: "Hosting, email and infrastructure",
    capabilities: [["Web Hosting", "Server"], ["Email Hosting", "Mail"], ["cPanel", "Settings"], ["Cloud Infrastructure", "Cloud"], ["Domain Management", "Globe"], ["SSL Certificates", "Lock"], ["Server Configuration", "Database"]],
  },
  "software-development": {
    heading: ["Software for", "the way you work"], focus: "Web, mobile and enterprise systems",
    capabilities: [["Custom Software", "Code"], ["Website & E-commerce", "Globe"], ["Mobile Apps", "Smartphone"], ["ERP Customisation", "Settings"]],
  },
  "research-innovation": {
    heading: ["From a question to", "a published result"], focus: "Research, data and technology",
    capabilities: [["Artificial Intelligence", "Cpu"], ["IoT Solutions", "Wifi"], ["Academic Research", "GraduationCap"], ["Data Collection & Analysis", "Database"], ["Proposal and Report Writing", "FileText"], ["Manuscript Writing & Typesetting", "BookOpen"], ["Publication Support", "Globe"]],
  },
  "corporate-enterprise": {
    heading: ["Equip your team", "for everyday work"], focus: "Training, workplace tools and governance",
    capabilities: [["Skills assessment", "GraduationCap"], ["Technology planning", "Map"], ["Workspace setup", "Monitor"], ["Team onboarding", "Users"], ["Business documentation", "FileText"], ["Policy reviews", "ClipboardCheck"]],
  },
  uncategorized: {
    heading: ["Protect your data", "and review your systems"], focus: "Recovery, security and IT assurance",
    capabilities: [["Backup planning", "Database"], ["Recovery testing", "RefreshCw"], ["Risk assessment", "Shield"], ["Control reviews", "ClipboardList"], ["Audit reports", "FileText"], ["Remediation planning", "ListChecks"]],
  },
  "web-hosting": {
    heading: ["A home for", "your website"], focus: "Storage, domains and site management",
    capabilities: [["Website File Hosting", "Server"], ["Domain Setup", "Globe"], ["Storage Configuration", "Database"], ["SSL Setup", "Lock"], ["Email Configuration", "Mail"], ["Hosting Support", "Headphones"]],
  },
  "email-hosting": {
    heading: ["Business email on", "your own domain"], focus: "Mailboxes for your whole team",
    capabilities: [["Custom Domain Email", "Mail"], ["Mailbox Setup", "Users"], ["Webmail Access", "Globe"], ["Email Client Setup", "Settings"], ["Mailbox Administration", "Users"], ["Email Support", "Headphones"]],
  },
  cpanel: {
    heading: ["Manage your hosting", "in cPanel"], focus: "Files, email and databases in one place",
    capabilities: [["Mailboxes", "Mail"], ["SSD Disk Space", "Database"], ["Domain Management", "Globe"], ["SSL Certificates", "Lock"], ["Bandwidth", "Zap"], ["MySQL & PostgreSQL", "Server"]],
  },
  "cloud-infrastructure": {
    heading: ["Cloud resources for", "your applications"], focus: "Compute, storage and networking",
    capabilities: [["Compute Planning", "Cpu"], ["Server Deployment", "Server"], ["Network Configuration", "Globe"], ["Storage Setup", "Database"], ["Access Configuration", "Lock"], ["Resource Monitoring", "Activity"]],
  },
  "domain-names": {
    heading: ["Choose and manage", "your domain"], focus: "From registration to renewal",
    capabilities: [["Name availability", "Search"], ["Domain registration", "Globe"], ["Domain transfers", "ArrowRightLeft"], ["DNS records", "Network"], ["Email routing", "Mail"], ["Renewals", "Calendar"]],
  },
  "ssl-certificates": {
    heading: ["Secure your site", "with HTTPS"], focus: "Certificate setup and renewal",
    capabilities: [["Domain review", "Globe"], ["Certificate selection", "FileCheck"], ["Ownership validation", "CheckCircle"], ["Installation", "Settings"], ["HTTPS checks", "Lock"], ["Renewal planning", "Calendar"]],
  },
  "server-management": {
    heading: ["Keep your servers", "running reliably"], focus: "Configuration, updates and monitoring",
    capabilities: [["Server setup", "Server"], ["Access management", "Users"], ["Software updates", "RefreshCw"], ["Resource monitoring", "Activity"], ["Backup planning", "Database"], ["Performance reviews", "Gauge"]],
  },
  "custom-software": {
    heading: ["Turn your workflows", "into software"], focus: "From requirements to maintenance",
    capabilities: [["Requirements Discovery", "Search"], ["Workflow Design", "Settings"], ["Software Architecture", "Database"], ["Application Development", "Code"], ["System Integration", "Globe"], ["Testing & Maintenance", "CheckCircle"]],
  },
  "website-development": {
    heading: ["Build your website", "or online shop"], focus: "From the first visit to checkout",
    capabilities: [["Website Design", "Palette"], ["Responsive Layout", "Smartphone"], ["Content Management", "FileText"], ["Product Catalogue", "Package"], ["Online Checkout", "CreditCard"], ["Website Maintenance", "Settings"]],
  },
  "app-development": {
    heading: ["Apps for", "iOS and Android"], focus: "Design, development and release",
    capabilities: [["Android App Development", "Smartphone"], ["iOS App Development", "Smartphone"], ["User Interface Design", "Palette"], ["App APIs", "Database"], ["App Testing", "CheckCircle"], ["App Maintenance", "Settings"]],
  },
  "odoo-erp-customizations": {
    heading: ["Adapt your ERP to", "your business"], focus: "Workflows, integrations and reporting",
    capabilities: [["Odoo Module Customisation", "Settings"], ["Workflow Configuration", "RefreshCw"], ["Data Migration", "Database"], ["System Integrations", "Globe"], ["Custom Reports", "FileText"], ["User Training", "GraduationCap"]],
  },
  "ai-machine-learning": {
    heading: ["Apply AI to", "a business problem"], focus: "Assess your data and test a use case",
    capabilities: [["AI Use Case Review", "Search"], ["Data Readiness", "Database"], ["Machine Learning", "Cpu"], ["Model Evaluation", "CheckCircle"], ["AI Integration", "Settings"], ["Responsible AI Review", "ShieldCheck"]],
  },
  "iot-solutions": {
    heading: ["Connect devices to", "live dashboards"], focus: "Sensor data, alerts and monitoring",
    capabilities: [["Device Integration", "Wifi"], ["Sensor Data Collection", "Database"], ["Device Connectivity", "Network"], ["Live Dashboards", "ChartColumn"], ["Alerts & Automation", "Bell"], ["Device Access Controls", "Lock"]],
  },
  "academic-research": {
    heading: ["Plan a study around", "your research question"], focus: "Research design and academic guidance",
    capabilities: [["Topic refinement", "Lightbulb"], ["Literature review", "BookOpen"], ["Study design", "ClipboardList"], ["Sampling plans", "Users"], ["Research ethics", "Scale"], ["Methods review", "FileSearch"]],
  },
  "data-collection-analysis": {
    heading: ["Make sense of", "your data"], focus: "From survey design to interpretation",
    capabilities: [["Survey design", "ClipboardList"], ["Data collection", "Database"], ["Data cleaning", "ListChecks"], ["Statistical analysis", "ChartColumn"], ["Qualitative coding", "Tags"], ["Visual reports", "ChartPie"]],
  },
  "proposal-report-writing": {
    heading: ["Explain your project", "and its results"], focus: "Proposals, progress reports and final reports",
    capabilities: [["Concept notes", "Lightbulb"], ["Project objectives", "Target"], ["Methodology", "ClipboardList"], ["Work plans", "Calendar"], ["Findings and tables", "ChartColumn"], ["Editorial review", "FileCheck"]],
  },
  "manuscript-typesetting": {
    heading: ["Prepare a manuscript", "for submission"], focus: "Writing support, editing and page layout",
    capabilities: [["Manuscript structure", "BookOpen"], ["Language editing", "Pencil"], ["Citation formatting", "Quote"], ["Tables and figures", "ChartColumn"], ["Page layout", "PanelsTopLeft"], ["Proofreading", "FileCheck"]],
  },
  "publication-support": {
    heading: ["Navigate the", "publication process"], focus: "Journal selection, submission and revisions",
    capabilities: [["Journal selection", "Library"], ["Author guidelines", "BookOpen"], ["Submission checks", "ListChecks"], ["Cover letters", "Mail"], ["Reviewer responses", "MessageSquare"], ["Proof review", "FileCheck"]],
  },
  "ict-training": {
    heading: ["Practical ICT skills", "for your team"], focus: "Hands-on learning for work and study",
    capabilities: [["Training Needs Assessment", "Search"], ["Course Planning", "BookOpen"], ["Practical ICT Training", "GraduationCap"], ["Hands-on Exercises", "Code"], ["Progress Review", "ChartColumn"], ["Team Training", "Users"]],
  },
  "it-consultancy": {
    heading: ["Plan your next", "technology investment"], focus: "Independent guidance on tools and systems",
    capabilities: [["Technology Needs Review", "Search"], ["Solution Selection", "CheckCircle"], ["Systems Planning", "Layers"], ["Vendor Assessment", "Building2"], ["Implementation Roadmap", "Map"], ["Technology Advisory", "Users"]],
  },
  "microsoft-365": {
    heading: ["Get your team onto", "Microsoft 365"], focus: "Business email and collaboration",
    capabilities: [["Tenant setup", "Settings"], ["Domain connection", "Globe"], ["User accounts", "Users"], ["Exchange Online", "Mail"], ["Microsoft Teams", "Video"], ["OneDrive and SharePoint", "Cloud"]],
  },
  "company-registration": {
    heading: ["Prepare to register", "your company"], focus: "Documentation and application support",
    capabilities: [["Name selection", "Search"], ["Registration checklist", "ClipboardList"], ["Company particulars", "Building2"], ["Document preparation", "FileText"], ["Application review", "FileCheck"], ["Filing support", "FolderOpen"]],
  },
  "ict-governance": {
    heading: ["Define how your team", "uses technology"], focus: "Policies, responsibilities and oversight",
    capabilities: [["Policy review", "FileSearch"], ["Acceptable use", "Monitor"], ["Data handling", "Database"], ["Access policies", "Lock"], ["Roles and duties", "Users"], ["Review schedules", "Calendar"]],
  },
  "backup-recovery": {
    heading: ["Plan for", "data recovery"], focus: "Backups you can restore when needed",
    capabilities: [["Data inventory", "Database"], ["Recovery objectives", "Target"], ["Backup schedules", "Calendar"], ["Storage selection", "Cloud"], ["Restore testing", "RefreshCw"], ["Recovery procedures", "ClipboardList"]],
  },
  "security-assessment": {
    heading: ["Understand your", "security risks"], focus: "Authorised assessments and remediation guidance",
    capabilities: [["Scope and consent", "ClipboardCheck"], ["Risk review", "Shield"], ["Impact assessment", "ChartColumn"], ["Findings report", "FileText"], ["Remediation priorities", "ListChecks"], ["Follow-up review", "CheckCircle"]],
  },
  "it-audit": {
    heading: ["Review your", "IT controls"], focus: "Evidence, findings and practical recommendations",
    capabilities: [["Audit scope", "Target"], ["Asset inventory", "Monitor"], ["Process review", "ClipboardList"], ["Control assessment", "ShieldCheck"], ["Audit reporting", "FileText"], ["Action tracking", "ListChecks"]],
  },
};

export async function syncServiceDetails(tx: Prisma.TransactionClient) {
  for (const group of serviceGroups) {
    for (const slug of [group.slug, ...group.offerings.map(([slug]) => slug)]) {
      const { heading, focus, capabilities } = details[slug];
      const main = slug === group.slug;
      await tx.pageContent.update({
        where: { slug },
        data: {
          title: heading[0], highlight: heading[1], subtitle: focus,
          primaryBtnLabel: "Enquire Now", primaryBtnHref: `/contact-us?service=${slug}`,
          secondaryBtnLabel: main ? "Explore Services" : "What's Included",
          secondaryBtnHref: main ? "#offerings" : "#capabilities",
        },
      });
      if (!capabilities) continue;
      const existing = await tx.pageCapability.findMany({ where: { slug, isActive: true }, select: { name: true } });
      const remaining = Math.max(0, capabilities.length - existing.length);
      const data = capabilities.map(([name, icon], order) => ({ slug, name, icon, order }))
        .filter(item => !existing.some(row => row.name === item.name))
        .slice(0, remaining);
      if (data.length) await tx.pageCapability.createMany({ data });
    }
  }
}

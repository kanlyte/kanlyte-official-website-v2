type ServiceGroup = {
  slug: string;
  title: string;
  icon: string;
  description: string;
  offerings: [slug: string, title: string, icon: string, description: string][];
};

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "web-cloud", title: "Web and Cloud", icon: "Cloud",
    description: "Register a domain, host your website and email, and manage the servers that keep them running.",
    offerings: [
      ["web-hosting", "Web Hosting", "Server", "Host your website and its files on a server suited to your traffic and storage needs."],
      ["email-hosting", "Email Hosting", "Mail", "Set up professional mailboxes using your organisation’s domain."],
      ["cpanel", "cPanel", "LayoutDashboard", "Manage website files, mailboxes, domains and databases from one hosting control panel."],
      ["cloud-infrastructure", "Cloud Infrastructure", "Cloud", "Plan and configure cloud computing, networking and storage for your applications."],
      ["domain-names", "Domain Registry & Management", "Globe", "Register, renew and manage domain names and DNS records."],
      ["ssl-certificates", "SSL Certificates", "Lock", "Install and renew certificates for secure HTTPS connections."],
      ["server-management", "Server Management & Configuration", "Settings", "Configure servers, manage updates and monitor performance."],
    ],
  },
  {
    slug: "software-development", title: "Software and Systems", icon: "Code2",
    description: "Build websites, apps and business systems around the way your organisation works.",
    offerings: [
      ["custom-software", "Custom Software", "Code2", "Build software for your organisation’s workflows and reporting needs."],
      ["website-development", "Website & E-commerce", "Globe", "Create a website or online shop with product listings, ordering and checkout."],
      ["app-development", "Apps Development", "Smartphone", "Design and build mobile applications for Android and iOS."],
      ["odoo-erp-customizations", "ERP Customisation", "Monitor", "Adapt ERP modules, reports and integrations to your business processes."],
    ],
  },
  {
    slug: "research-innovation", title: "Research and Innovation", icon: "Lightbulb",
    description: "Develop new technologies and get support from the first research question through to publication.",
    offerings: [
      ["ai-machine-learning", "Artificial Intelligence", "Brain", "Apply machine learning and automation to business and research problems."],
      ["iot-solutions", "IoT Solutions", "Wifi", "Connect sensors and devices to collect data and monitor operations."],
      ["academic-research", "Academic Research", "GraduationCap", "Get guidance on research questions, study design and methods."],
      ["data-collection-analysis", "Data Collection & Analysis", "ChartColumn", "Design data collection tools, clean datasets and interpret findings."],
      ["proposal-report-writing", "Proposal and Report Writing", "FileText", "Present research objectives, methods and findings in clear proposals and reports."],
      ["manuscript-typesetting", "Manuscript Writing & Typesetting", "BookOpen", "Prepare and format manuscripts, figures and references for publication."],
      ["publication-support", "Publication Support", "Library", "Prepare submissions and respond to editorial and reviewer feedback."],
    ],
  },
  {
    slug: "corporate-enterprise", title: "Corporate and Enterprise", icon: "Briefcase",
    description: "Equip your team with practical ICT skills, workplace tools and technology policies.",
    offerings: [
      ["ict-training", "ICT Training", "GraduationCap", "Build practical ICT skills through hands-on training for individuals and teams."],
      ["it-consultancy", "Consultancy", "Users", "Get advice on technology selection, implementation and planning."],
      ["microsoft-365", "Microsoft 365 Setup", "Mail", "Configure Microsoft 365 accounts, email and collaboration tools for your team."],
      ["company-registration", "Company Registration", "Building2", "Get help preparing documentation for company registration."],
      ["ict-governance", "ICT Policies & Governance", "ClipboardList", "Define responsibilities and policies for managing technology and information."],
    ],
  },
  {
    slug: "uncategorized", title: "Uncategorized", icon: "ShieldCheck",
    description: "Protect business data, review security and assess your IT systems.",
    offerings: [
      ["backup-recovery", "Data Backup and Recovery Solutions", "Database", "Plan backups and recovery so your team can restore important files and systems."],
      ["security-assessment", "Vulnerability Assessment and Penetration Testing", "ShieldCheck", "Assess security risks and prioritise improvements for your organisation."],
      ["it-audit", "IT Audit and Reporting", "ClipboardCheck", "Review IT controls and document findings and recommendations."],
    ],
  },
];

export const profile = {
  name: "Auvadaiappan S",
  role: "Senior Salesforce Engineer",
  company: "Rootstock Software",
  location: "Bengaluru, India",
  available: "Open to Opportunities",
  intro: "8x Salesforce Certified developer & solution architect building scalable CRM and ERP solutions across real estate, banking, retail and manufacturing.",
  email: "adhavanajith2002@gmail.com",
  linkedin: "https://www.linkedin.com/in/auvadaiappan-s-466727229",
  github: "https://github.com/Auvadaiappan",
  trailhead: "https://www.salesforce.com/trailblazer/auvadaiappan",
  portfolio: "https://auvadaiappan.github.io/New-Portfolio/",
  resume: "https://drive.google.com/file/d/1uFQmunoZIPr84uLyWtzAXlkJq72dCGrB/view",
};

export const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "8x", label: "SF Certified" },
  { value: "15+", label: "Client Projects" },
  { value: "50+", label: "LWCs Built" },
];

export const certifications = [
  { name: "Administrator", color: "#00A1E0" },
  { name: "Platform Developer I", color: "#6B4FBB" },
  { name: "Platform Developer II", color: "#8B6FF3" },
  { name: "JavaScript Developer", color: "#F7DF1E", textColor: "#000" },
  { name: "Agentforce Specialist", color: "#FF6B35" },
  { name: "AI Associate", color: "#00C49A" },
  { name: "Data 360 Consultant", color: "#0EA5A0" },
  { name: "Platform Data Architect", color: "#9333EA" },
];

export const skills = [
  {
    category: "Salesforce Development",
    items: ["Apex & Triggers", "Lightning Web Components", "Aura Components", "Visualforce Pages", "SOQL & SOSL", "Flows & Automation", "Platform Events", "Test Classes"],
  },
  {
    category: "Salesforce Products",
    items: ["Experience Cloud", "Field Service", "Sales Cloud", "Service Cloud", "Agentforce", "Einstein AI", "Data Cloud", "Rootstock ERP"],
  },
  {
    category: "Integrations",
    items: ["SAP Integration", "REST & SOAP APIs", "WhatsApp Business API", "Twilio SMS", "Razorpay & PayU", "Bayut & Property Finder", "OpenCTI / Tata CTI / 360 CTI", "Platform Events"],
  },
  {
    category: "Tools & DevOps",
    items: ["Salesforce CLI", "Data Loader", "Git & GitHub", "Sandbox Management", "Claude Code AI", "JavaScript", "HTML & CSS", "Data Migration"],
  },
];

export const experience = [
  {
    role: "Software Engineer – Salesforce",
    company: "Rootstock Software",
    location: "Bengaluru · Hybrid",
    period: "Jul 2026 – Present",
    color: "#0EA5A0",
    points: [
      "Develop and enhance enterprise ERP Sales modules — Sales Orders, Quotations, Pricing, Invoicing using Apex, LWC, SOQL & Flows.",
      "Investigated and resolved complex bugs through RCA — minimising production downtime for enterprise clients globally.",
      "Performed peer code reviews and optimised SOQL for performance under high data volumes.",
      "Leveraged multi-agent AI development using Claude Code to accelerate sprint delivery.",
      "Collaborated with Product Managers, Architects & QA in full Agile ceremonies.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Levarus",
    location: "Chennai · On-site",
    period: "May 2025 – Jun 2026",
    color: "#a855f7",
    points: [
      "Led, mentored and trained interns and junior developers in Salesforce development.",
      "Delivered 15+ end-to-end implementations for EMAAR Dubai, Croyez Immigration, Le Marble, Vijay Raja Group & Arcedior.",
      "Architected a full-scale HRMS on Salesforce Experience Cloud — Onboarding, Attendance, Leave, Expense & Exit Management.",
      "Built custom Field Service solutions — Geo-Fencing, Employee Geo Tracker & adaptive mobile components.",
      "Integrated Razorpay, PayU, Bayut, Property Finder, Agentforce & Einstein AI across client orgs.",
    ],
  },
  {
    role: "Junior Software Engineer",
    company: "Levarus",
    location: "Chennai · On-site",
    period: "May 2024 – May 2025",
    color: "#e879f9",
    points: [
      "Sole Salesforce developer across 8–10+ client projects in real estate, banking, retail and food & beverage.",
      "Engineered 50+ LWCs including live POS, property portals, order tracking, warehouse & delivery management.",
      "Architected bidirectional SAP–Salesforce integration — orders, invoices, AR payments & customer sync in real time.",
      "Integrated WhatsApp, Twilio SMS, OpenCTI, Tata CTI & 360 CTI for unified telephony.",
      "Executed Salesforce-to-Salesforce & Zoho CRM-to-Salesforce migrations handling lakhs of records.",
    ],
  },
];

export const projects = [
  {
    title: "HRMS on Salesforce",
    category: "Product Architecture",
    desc: "Full-scale Human Resource Management System built on Salesforce Experience Cloud — 10+ modules including Attendance, Leave, Expense, Onboarding & Exit Management.",
    tags: ["Experience Cloud", "LWC", "Apex", "Architecture"],
    color: "#a855f7",
  },
  {
    title: "EMAAR Dubai CRM",
    category: "Real Estate",
    desc: "End-to-end Salesforce implementation for Dubai's leading real estate developer — property portals, Bayut & Property Finder integration with onsite go-live in UAE.",
    tags: ["Sales Cloud", "LWC", "API Integration", "Onsite"],
    color: "#0EA5A0",
  },
  {
    title: "SAP ↔ Salesforce Integration",
    category: "Enterprise Integration",
    desc: "Bidirectional real-time integration between SAP and Salesforce covering order creation, invoice generation, AR invoices, AR payments and business customer sync.",
    tags: ["REST API", "SOAP", "SAP", "Platform Events"],
    color: "#e879f9",
  },
  {
    title: "Field Service & Geo Tracking",
    category: "Field Service",
    desc: "Custom Field Service Lightning solution with Geo-Fencing module, real-time Employee Geo Tracker and adaptive mobile components for field technicians.",
    tags: ["Field Service", "LWC", "Geo-Fencing", "Mobile"],
    color: "#FF6B35",
  },
  {
    title: "POS System in Salesforce",
    category: "Retail",
    desc: "Fully functional Point of Sale system built entirely within Salesforce — currently live and actively used in production by the client.",
    tags: ["LWC", "Apex", "Live Production", "Retail"],
    color: "#00C49A",
  },
  {
    title: "CTI & Communication Hub",
    category: "Telephony",
    desc: "Unified CTI implementation — OpenCTI, Tata CTI, Twilio & 360 CTI integrated with WhatsApp Business API for OTP and automated customer notifications.",
    tags: ["OpenCTI", "Twilio", "WhatsApp", "Telephony"],
    color: "#6B4FBB",
  },
];

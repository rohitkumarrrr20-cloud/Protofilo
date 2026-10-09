export const content = {
  siteUrl: "https://example.com", // TODO: Replace with the deployed portfolio URL for sitemap and Open Graph.
  showPhone: false,
  monogram: "CH",
  name: "CH Rohit Kumar",
  title: "Cyber Security & Digital Forensics Student",
  email: "rohitkumarrrr20@gmail.com",
  phone: "+91 91777 72858",
  location: "Gudivada, Krishna District, Andhra Pradesh, India",
  summary:
    "M.Sc. Cyber Security & Digital Forensics student with a B.Sc. in Forensic Science and hands-on training in cybercrime investigation, digital evidence handling, computer forensics, and network analysis, along with offensive security training (Code: Breach Super 30, CRTOM). Familiar with industry-standard forensic and security tools, with a strong interest in digital investigations, incident response, and cyber threat analysis.",
  socials: {
    linkedin: "", // TODO: Add the LinkedIn profile URL.
    github: "", // TODO: Add the GitHub profile URL.
    tryHackMe: "", // TODO: Add the TryHackMe profile URL.
    hackTheBox: "", // TODO: Add the HackTheBox profile URL.
  },
  quickFacts: [
    "M.Sc. in progress",
    "B.Sc. Forensic Science",
    "Police cyber crime internship",
    "Top 30 in Code: Breach",
  ],
  experience: [
    {
      role: "Cyber Crime Investigation & Digital Forensics Intern",
      organization: "Cyber Crime Department, Visakhapatnam City Police",
      date: "June - July 2026",
      details: [
        "Identified, collected, preserved, and examined digital evidence while working through simulated cybercrime investigations.",
        "Applied computer forensics, network analysis, and forensic investigation methodologies to structured case scenarios.",
      ],
    },
    {
      role: "Forensic Ballistics Training",
      organization: "Phillaur Police Academy",
      date: "September 2024",
      details: [
        "Examined bullet characteristics, compared ballistic evidence, and studied firearm mechanisms and their investigative significance.",
        "Handled forensic ballistics kits and analysed evidence in firearm injury, burn injury, hanging, strangulation, and drowning cases.",
      ],
    },
  ],
  training: {
    name: "Code: Breach Offensive Security Training Program",
    organization: "Secured Bharat Group",
    recognition: "Super 30 Certificate of Excellence",
    date: "December 2025 - February 2026",
    detail: "Ranked among the Top 30 participants in the program.",
  },
  education: [
    {
      degree: "M.Sc. Cyber Security & Digital Forensics",
      institution: "Aditya University",
      date: "Pursuing",
    },
    {
      degree: "B.Sc. Forensic Science",
      institution: "Lovely Professional University",
      date: "2025",
    },
  ],
  technicalSkills: [
    "Evidence Acquisition & Preservation",
    "Disk Forensics",
    "Memory Forensics",
    "Mobile Forensics",
    "Log Analysis",
    "Network Security",
    "Vulnerability Assessment",
    "Red Team Operations",
    "Kali Linux",
  ],
  tools: [
    {
      category: "Forensics",
      icon: "scan",
      items: ["Autopsy", "FTK", "Volatility", "Cellebrite UFED", "BelkaGPT (Belkasoft)"],
    },
    {
      category: "Network",
      icon: "network",
      items: ["Wireshark", "Nmap", "Splunk"],
    },
    {
      category: "Vulnerability",
      icon: "shield",
      items: ["Burp Suite", "OpenVAS"],
    },
  ],
  softSkills: [
    "Teamwork",
    "Leadership",
    "Effective Communication",
    "Critical Thinking",
    "Time Management",
  ],
  languages: ["English (Fluent)", "Telugu (Native)", "Hindi (Conversational)"],
  certifications: [
    {
      name: "Certified Red Team Operations Management (CRTOM)",
      issuer: "Red Team Leaders",
      date: "December 2025",
      verifyUrl: "", // TODO: Add the certificate verification URL.
    },
    {
      name: "BelkaGPT: Effective Artificial Intelligence in DFIR (6 CPE Credits)",
      issuer: "Belkasoft",
      date: "December 2025",
      verifyUrl: "", // TODO: Add the certificate verification URL.
    },
    {
      name: "Cyber Forensics",
      issuer: "Code Red",
      date: "March 2024",
      verifyUrl: "", // TODO: Add the certificate verification URL.
    },
    {
      name: "Quality Assurance and Quality Management",
      issuer: "Great Learning",
      date: "February 2024",
      verifyUrl: "", // TODO: Add the certificate verification URL.
    },
    {
      name: "Digital Forensics Essential",
      issuer: "Code Red",
      date: "April 2023",
      verifyUrl: "", // TODO: Add the certificate verification URL.
    },
    {
      name: "Crime and Ballistics",
      issuer: "Forensicpedia",
      date: "March 2023",
      verifyUrl: "", // TODO: Add the certificate verification URL.
    },
  ],
  workshops: [
    {
      name: "Cyber Forensics Workshop",
      date: "October 2024",
      description:
        "Studied mobile and wireless security concepts, including vulnerability identification, attack vector assessment, and mobile device security testing techniques.",
    },
    {
      name: "Questioned Document Analysis Workshop",
      date: "April 2023",
      description:
        "Used UV torch and digital microscope techniques to examine documents for alterations, forgery indicators, and authenticity features.",
    },
  ],
  projects: Array.from({ length: 3 }, () => ({
    title: "Add your project",
    description: "Project details coming soon.",
    technologies: ["Add technology"],
    githubUrl: "", // TODO: Add the project GitHub URL.
  })),
  contactPlaceholders: {
    linkedinLabel: "LinkedIn — TODO",
    githubLabel: "GitHub — TODO",
    tryHackMeLabel: "TryHackMe — TODO",
    hackTheBoxLabel: "HackTheBox — TODO",
  },
  ui: {
    heroEyebrow: "Digital evidence · Cyber investigations",
    heroCommand: "$ whoami",
    scrollLabel: "Scroll to explore",
    navigation: [
      ["about", "About"],
      ["experience", "Experience"],
      ["training", "Training"],
      ["education", "Education"],
      ["skills", "Skills"],
      ["certifications", "Certifications"],
      ["workshops", "Workshops"],
      ["projects", "Projects"],
      ["contact", "Contact"],
    ],
    sectionHeadings: {
      about: ["01 / PROFILE", "About"],
      experience: ["02 / FIELD NOTES", "Experience"],
      training: ["03 / INTENSIVE TRAINING", "Training Programs"],
      education: ["04 / ACADEMIC RECORD", "Education"],
      skills: ["05 / CAPABILITIES", "Skills"],
      certifications: ["06 / CREDENTIALS", "Certifications"],
      workshops: ["07 / PRACTICAL SESSIONS", "Workshops"],
      projects: ["08 / SELECTED WORK", "Projects"],
      contact: ["09 / GET IN TOUCH", "Contact"],
    },
    heroTagline: "Focused on digital investigations, incident response, and cyber threat analysis.",
    heroEvidence: {
      fileLabel: "CASE FILE",
      title: "Digital investigations",
      firstKey: "PROFILE",
      firstValue: "PORTFOLIO",
      secondKey: "FOCUS",
      secondValue: "DFIR / CYBER",
      iconLabel: "whoami",
    },
    buttons: {
      resume: "Download Resume",
      contact: "Contact Me",
      send: "Send message",
    },
    accessibility: {
      home: "home",
      primaryNavigation: "Primary navigation",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
      skip: "Skip to content",
      scroll: "Scroll to About",
      email: "Email",
      linkedinPlaceholder: "LinkedIn profile placeholder — add URL in content.ts",
      githubPlaceholder: "GitHub profile placeholder — add URL in content.ts",
      linkedinTodo: "LinkedIn — TODO",
      githubTodo: "GitHub — TODO",
      certificateVerify: "Verify certificate",
      projectGithub: "GitHub",
      backToTop: "Back to top",
    },
    theme: {
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
    },
    trainingFeature: "FEATURED PROGRAM",
    skills: {
      technical: "Technical Skills",
      tools: "Tools",
      soft: "Soft Skills",
      languages: "Languages",
    },
    projects: {
      label: "PROJECT",
      addProject: "Add your project",
      description: "Project details coming soon.",
      technology: "Add technology",
      githubTodo: "GitHub — TODO",
    },
    contact: {
      introduction: "For professional inquiries and conversations, get in touch.",
      name: "Name",
      email: "Email",
      message: "Message",
      phonePrefix: "TEL",
      formNote: "Opens your default email app. No message is stored on this site.",
      emailSubject: "Portfolio contact from {name}",
      emailBody: "From: {name} ({email})\n\n{message}",
    },
    copyright: "© {year} CH Rohit Kumar. All rights reserved.",
  },
} as const;

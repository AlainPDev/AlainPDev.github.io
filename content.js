/* ============================================================
   EDIT THIS FILE ONLY (it must be named content.js).
   Anything set to null is hidden on the page.
   tone options for cert groups: "red", "blue", "green", "gold"
   ============================================================ */
window.SITE = {
  name: "Alain Perez",
  handle: "nomadhacker1",
  role: "Bug bounty hunter · Python · DevSecOps · Cloud",
  status: "Open to work · Remote / Madrid",
  intro:
    "For five years I monitored critical systems around the clock, triaged alerts by severity, escalated on protocol and documented every action for audit. " +
    "That job has another name in tech. Now I hunt vulnerabilities on HackerOne and build the automation that handles the toil.",
  langs: "Spanish and English native · French B2",

  links: {
    github: "https://github.com/AlainPDev",
    hackerone: "https://hackerone.com/nomadhacker1",
    credly: "https://www.credly.com/users/alain-perez/badges",
    htb: null,
    linkedin: null,
    email: null
  },

  h1: { handle: "nomadhacker1", reputation: null, signal: null, impact: null, rank: null },

  /* severity: "Critical" | "High" | "Medium" | "Low" | "None". Only add reports the program lets you disclose. */
  bounties: [
    // { title: "Stored XSS in profile bio", program: "Private program", vuln: "XSS (CWE-79)",
    //   severity: "Medium", status: "Resolved", date: "2026-12", report: null },
  ],

  writeups: [
    // { title: "How I found an IDOR in an invoice API", date: "2026-12-01", tags: ["IDOR", "API"],
    //   summary: "One sentence on what the reader will learn.", url: "https://example.com/post" },
  ],

  projects: [
    { name: "Log triage tool", status: "In progress", tags: ["Python"], repo: null,
      desc: "A Python CLI that parses auth logs, flags brute-force patterns and writes a structured report. It automates the alert triage I used to do by eye." },
    { name: "Containerized app and pipeline", status: "In progress", tags: ["Docker", "GitHub Actions"], repo: null,
      desc: "A small Flask service with a Dockerfile and a GitHub Actions workflow that runs tests and builds the image on every push." },
    { name: "Infrastructure as code", status: "In progress", tags: ["Terraform", "AWS"], repo: null,
      desc: "Terraform config that provisions a locked-down cloud environment: private networking, least-privilege roles, no public buckets." }
  ],

  /* Each item: a string, or { name, date, url } */
  certs: [
    { group: "Project and process", tone: "green", items: [
      { name: "PMP", date: "Nov 2026" }, "ITIL v4 Foundation", "CompTIA Project+" ] },
    { group: "Security", tone: "red", items: [
      { name: "Microsoft SC-900", date: "Dec 2026" }, "CompTIA Security+" ] },
    { group: "Cloud and AI", tone: "blue", items: [
      { name: "Microsoft AI-901", date: "Dec 2026" }, "Azure Fundamentals (AZ-900)" ] },
    { group: "Networking and systems", tone: "blue", items: [
      "CompTIA Network+", "CompTIA Server+", "CompTIA A+" ] },
    { group: "Degrees and training", tone: "gold", items: [
      "MSIT, Florida State (3.98)", "MBA, FIU (3.6)", "Hong Kong PolyU MicroMasters, Hospitality" ] }
  ],
  inProgress: [
    { name: "HTB CDSA", note: "Hack The Box" },
    { name: "HTB CPTS", note: "Hack The Box" },
    { name: "HTB CWES", note: "Hack The Box" },
    { name: "AZ-104", note: "Azure Administrator" },
    { name: "IBM DevOps and Software Engineering", note: "Coursera" },
    { name: "GitHub Actions", note: "Microsoft path" }
  ],

  stack: [
    { group: "Languages", items: ["Python", "Bash", "PowerShell", "SQL"] },
    { group: "Security", items: ["Burp Suite", "Nmap", "Wireshark", "SIEM / QRadar", "TCP/IP"] },
    { group: "Platforms", items: ["Linux", "Windows Server", "AWS", "Azure"] },
    { group: "Build and ship", items: ["Git", "GitHub Actions", "Docker", "Terraform"] },
    { group: "Human languages", items: ["Spanish (native)", "English (native)", "French (B2)"] }
  ],

  footer: "Melbourne, FL · Dual US / Spanish citizen · Remote or Madrid"
};

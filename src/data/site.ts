export const SITE = {
  name: "Rakesh Jadhav",
  shortName: "RJ",
  title: "UI Developer",
  location: "Hyderabad",
  eyebrow: "UI Developer · AI agentic | agentic workflows | full stack · Hyderabad",
  handle: "IamFishR",
  email: "thisisganesh353@gmail.com",
  avatar: "/avatar.jpg",
  tagline:
    "I build payment, lending and reporting interfaces at work, and QA automation and local-first tools on my own time.",
  about: [
    "UI Developer in Hyderabad with 5+ years on payment, lending, billing, and reporting interfaces, in JavaScript and React, from the first layout through production. I'm currently at LQpay / Liquid Payments.",
    "On my own time I build tools I actually use. QA Studio Pro is a Chrome extension that records and replays browser flows and exports them to Playwright, and it's where most of my QA automation work happens. InFlow and MindfulWork are Android apps on Google Play, and Local Dev Environment is a Windows app on the Microsoft Store. There are also Fitbit clock faces and a few smaller experiments. Each product below says where it stands: live, on GitHub, or still in progress.",
  ],
  facts: [
    { label: "Role", value: "UI Developer · AI agentic | agentic workflows | full stack" },
    { label: "Experience", value: "5+ years" },
    { label: "Currently", value: "LQpay / Liquid Payments" },
    { label: "Based", value: "Hyderabad" },
    { label: "Languages", value: "English · Marathi · Hindi" },
    { label: "GitHub", value: "IamFishR" },
  ],
  links: {
    github: "https://github.com/IamFishR",
    linkedin: "https://www.linkedin.com/in/thisisfish",
    x: "https://x.com/after_myth",
    nomads: "https://nomads.com/@thisisfish",
    email: "mailto:thisisganesh353@gmail.com",
    resume:
      "https://drive.google.com/file/d/1dAIQFYL4vGJA_KsSdHaZe8prw9sKQ8KH/view",
  },
  experience: [
    {
      company: "LQpay / Liquid Payments",
      role: "UI Developer",
      period: "Current",
      location: "Hyderabad",
      points: [],
    },
    {
      company: "Liquid Payments (India) Pvt Ltd",
      role: "UI Developer",
      period: "Jan 2020 – Sep 2023",
      location: "Hyderabad",
      points: [
        "Medical payment portal for US healthcare: redesigned the UI with WordPress, PHP/Zend, JavaScript and jQuery, React for the demo-booking calendar, and Heartland and Stripe payment gateways.",
        "Liquid Lending: multi-step lending flow with Plaid verification, DocuSign, and ACH payment forms and validation.",
        "Billing portal: provider and corporate billing dashboard with fee configuration, nested reporting tables, filters, and OTP login.",
        "OneView reporting portal: transaction reporting with Kendo Grid, multi-filter, and Excel/PDF export.",
        "Marketing and product sites, including liquid-payments.com.",
      ],
    },
    {
      company: "Kuncham Software Solutions Pvt Ltd",
      role: "Software Engineer",
      period: "May 2018 – Aug 2019",
      location: "Hyderabad",
      points: [
        "Landing sites and internal web UI with WordPress, HTML, CSS, JavaScript, jQuery and Bootstrap.",
        "Trained 15–20 engineers over about four months on JavaScript and React.",
      ],
    },
  ],
  skills: [
    { group: "Front end", items: ["React", "TypeScript", "JavaScript", "HTML5", "CSS", "Tailwind CSS", "Zustand", "Vite", "esbuild", "jQuery", "Bootstrap", "Kendo UI Grid"] },
    { group: "QA automation (QA Studio Pro and side projects)", items: ["Record and replay of browser flows", "Chrome DevTools Protocol", "Export to Playwright TypeScript", "Vitest", "Roborazzi screenshot tests"] },
    { group: "Extensions", items: ["Chrome (Manifest V3)", "VS Code (Webview)"] },
    { group: "Android", items: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Hilt", "WorkManager", "Coroutines"] },
    { group: "Back end and integrations", items: ["Node.js", "PHP / Zend", "WordPress", "REST APIs", "Stripe", "Heartland", "Plaid", "DocuSign", "ACH"] },
    { group: "Tools", items: ["Git", "SVN", "Agile / Scrum"] },
  ],
} as const;

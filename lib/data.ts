export const personalInfo = {
  name: "Gaurav Singh",
  role: "Frontend Developer",
  tagline: "builds the web.",
  email: "gauravsinghrajput5600@gmail.com",
  phone: "+91 70683 04402",
  location: "Noida, India",
  linkedin: "https://linkedin.com/in/gaurav-singh-a777b3302",
  github: "https://github.com/Gaurav-singh192?tab=repositories",
  resumeUrl: "/Gaurav_Singh_Resume.pdf",
  education: "B.Tech IT · CCSU, Meerut",
  cgpa: "7.4 / 10",
  bio: [
    "I'm a Frontend Developer based in Noida, India with production experience building React.js and Next.js applications at a fintech platform — LegalPay — where my work reached thousands of users daily.",
    "I care deeply about performance, clean architecture, and the details that make a product feel exceptional. I bridge design and engineering, building reusable systems that scale without technical debt.",
    "With full-stack capability in Node.js and MySQL, I can own features end-to-end — from API design to pixel-perfect UI delivery.",
  ],
};

export const stats = [
  { num: "15+", label: "Features Shipped" },
  { num: "30%", label: "Faster Delivery" },
  { num: "25%", label: "Load Speed Gain" },
  { num: "10+", label: "APIs Integrated" },
];

export const highlights = [
  {
    icon: "⚡",
    color: "blue",
    title: "Performance First",
    desc: "25% faster page loads through render optimization and smart API patterns",
  },
  {
    icon: "🧱",
    color: "green",
    title: "Component Architecture",
    desc: "Built a reusable library adopted across 100% of the LegalPay product suite",
  },
  {
    icon: "🎯",
    color: "purple",
    title: "Measurable Impact",
    desc: "Every decision tracked against real metrics — load times, defect rates, delivery speed",
  },
];

export const certifications = [
  "Frontend Developer — LegalPay (Apr 2026)",
  "Full Stack Development Training — CETPA Infotech (2024)",
];

export const experiences = [
  {
    company: "LegalPay",
    location: "Noida, India",
    role: "Frontend Developer",
    period: "Oct 2025 – Apr 2026",
    color: "blue",
    achievements: [
      "Accelerated feature delivery by **30%** by architecting a reusable React component library adopted across 4+ product modules",
      "Improved page load speed by **~25%** through component render optimization and eliminating redundant API calls in Next.js",
      "Integrated **10+ REST APIs** end-to-end, enabling real-time data flows across critical fintech dashboards",
      "Reduced cross-browser UI defects by **40%** by enforcing responsive, accessible design standards",
      "Shipped **15+ production features** through Git-based workflows, code reviews, and agile sprints",
    ],
  },
  {
    company: "CETPA Infotech",
    location: "Remote",
    role: "Full Stack Developer Intern",
    period: "Jul 2024 – Dec 2024",
    color: "purple",
    achievements: [
      "Delivered **5 full-stack features** using React.js, Node.js, Express.js, and MySQL — cutting development cycle time by 20%",
      "Designed and tested **8+ RESTful APIs** with integrated DB operations, achieving 95%+ test coverage on core endpoints",
      "Reduced deployment errors by **35%** by standardising debugging and deployment workflows across the team",
    ],
  },
];

export const projects = [
  {
    id: "hotel-booking",
    icon: "🏨",
    title: "Hotel Booking Platform",
    desc: "Full booking flow with WhatsApp and email integration. Engineered for blazing performance with a 98+ Lighthouse mobile score. Deployed on Vercel with a CI/CD pipeline delivering to production in under 2 minutes.",
    tech: ["React.js", "Tailwind CSS", "Vercel", "CI/CD"],
    badges: ["98+ Lighthouse Score", "WhatsApp Integration", "CI/CD <2 min"],
    badgeColor: "green",
    featured: true,
    accentColor: "blue",
    github: "#",
    live: "https://varanasivibes.com",
    inProgress: false,
  },
  {
    id: "financial-dashboard",
    icon: "📊",
    title: "Financial Dashboard",
    desc: "Interactive analytics dashboard rendering over 50,000 data points in under 2 seconds. Reduced data load time by 40% using lazy loading and memoization strategies for heavy dataset visualizations.",
    tech: ["React.js", "Next.js", "JavaScript"],
    badges: ["50K+ data points", "~2s render", "40% faster loads"],
    badgeColor: "green",
    featured: false,
    accentColor: "green",
    github: "#",
    live: null,
    inProgress: false,
  },
  {
    id: "chat-app",
    icon: "💬",
    title: "Real-Time Chat Application",
    desc: "Bi-directional messaging supporting 100+ concurrent users with sub-100ms latency via Socket.io. JWT-based auth with private room management — zero unauthorized access incidents.",
    tech: ["React.js", "Node.js", "Express.js", "Socket.io", "JWT"],
    badges: ["100+ concurrent users", "<100ms latency"],
    badgeColor: "green",
    featured: false,
    accentColor: "purple",
    github: "#",
    live: null,
    inProgress: false,
  },
  {
    id: "mayn-stays",
    icon: "🏩",
    title: "Mayn Stays",
    desc: "Complete hotel website with responsive design, room listings, and booking flow — plus a React Native mobile app reusing component logic for true cross-platform delivery.",
    tech: ["React.js", "React Native", "Tailwind CSS"],
    badges: ["Web + Mobile", "Cross-platform"],
    badgeColor: "green",
    featured: false,
    accentColor: "gold",
    github: "#",
    live: null,
    inProgress: true,
  },
  {
    id: "tours-travels",
    icon: "🧳",
    title: "Tours & Travels Website",
    desc: "Heritage tourism platform showcasing Varanasi tour packages, guided experiences, and travel booking — built with a responsive, content-first design tailored for a travel & hospitality audience.",
    tech: ["React.js", "Tailwind CSS", "Vercel"],
    badges: ["Heritage Tourism", "Responsive Design"],
    badgeColor: "green",
    featured: false,
    accentColor: "purple",
    github: "#",
    live: "https://varanasiheritagetourandtravels.com",
    inProgress: false,
  },
];

export const skillGroups = [
  {
    icon: "⚛️",
    color: "blue",
    title: "Frontend",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "Tailwind CSS", level: 92 },
      { name: "React Native", level: 70 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    icon: "⚙️",
    color: "green",
    title: "Backend & Database",
    skills: [
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 75 },
      { name: "REST APIs", level: 90 },
      { name: "MySQL", level: 72 },
      { name: "Socket.io", level: 68 },
    ],
  },
  {
    icon: "🛠️",
    color: "purple",
    title: "Tools & Workflow",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Vercel", level: 85 },
      { name: "Agile / Scrum", level: 80 },
      { name: "JavaScript ES6+", level: 93 },
      { name: "VS Code", level: 90 },
    ],
  },
];

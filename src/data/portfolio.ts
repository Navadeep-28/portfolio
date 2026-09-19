// ============================================
// 🔧 REPLACE ALL PLACEHOLDER DATA WITH YOURS
// ============================================

export const personalInfo = {
  name: "Kodam Navadeep",
  firstName: "Kodam",
  lastName: "Navadeep",
  title: "Full-Stack Developer",
  tagline: "I craft digital experiences that live at the intersection of design and technology.",
  description:
    "Passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud architecture, with a keen eye for design and user experience.",
  location: "Hyderabad, Telangana, India",
  email: "navadeep285@gmail.com",
  phone: "+91 9966746465",
  resumeUrl: "/Kodam Navadeep resume Latest.pdf",
  available: true,
};

export const socialLinks = {
  github: "https://github.com/Navadeep-28",
  linkedin: "www.linkedin.com/in/navadeep-kodam-a78641309",
  instagram: "https://www.instagram.com/navadeep_28_/",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Years Experience", value: 5, suffix: "+" },
  { label: "Projects Completed", value: 50, suffix: "+" },
  { label: "Happy Clients", value: 30, suffix: "+" },
  { label: "GitHub Stars", value: 2, suffix: "K+" },
];

export const skills = [
  {
    category: "Frontend",
    icon: "🎨",
    items: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
      { name: "Three.js / WebGL", level: 70 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: [
      { name: "Node.js / Express", level: 90 },
      { name: "Python / FastAPI", level: 80 },
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: "🚀",
    items: [
      { name: "Docker / K8s", level: 80 },
      { name: "AWS / GCP", level: 85 },
      { name: "CI/CD", level: 85 },
      { name: "Git / GitHub", level: 95 },
      { name: "Linux", level: 80 },
    ],
  },
  {
    category: "Design",
    icon: "✨",
    items: [
      { name: "Figma", level: 85 },
      { name: "UI/UX Design", level: 80 },
      { name: "Responsive Design", level: 95 },
      { name: "Design Systems", level: 85 },
      { name: "Prototyping", level: 75 },
    ],
  },
];

export const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "Python",
  "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS",
  "Tailwind", "GraphQL", "Prisma", "Figma", "Git",
];

export const projects = [
  {
    id: 1,
    title: "SaaS Dashboard",
    subtitle: "Analytics Platform",
    description:
      "A comprehensive analytics dashboard with real-time data visualization, user management, and AI-powered insights. Built for scale with microservices architecture.",
    longDescription:
      "Full-featured SaaS platform handling 100K+ daily active users with real-time WebSocket connections, complex data aggregation pipelines, and an intuitive drag-and-drop dashboard builder.",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project1",
    featured: true,
    color: "#8b5cf6",
    year: "2024",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    subtitle: "Full-Stack Store",
    description:
      "Modern e-commerce platform with headless CMS, payment processing, inventory management, and AI-powered product recommendations.",
    longDescription:
      "Headless commerce solution with Stripe integration, real-time inventory tracking, and machine learning-based recommendation engine that increased conversion by 35%.",
    tech: ["React", "Node.js", "Stripe", "MongoDB", "Docker", "GCP"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project2",
    featured: true,
    color: "#06b6d4",
    year: "2024",
  },
  {
    id: 3,
    title: "AI Chat Application",
    subtitle: "Real-time Messaging",
    description:
      "Real-time chat application with AI-powered responses, end-to-end encryption, file sharing, and voice/video calling capabilities.",
    longDescription:
      "Secure messaging platform with WebRTC video calling, AI chatbot integration, and end-to-end encryption. Supports 10K+ concurrent users with sub-100ms latency.",
    tech: ["Next.js", "Socket.io", "OpenAI", "WebRTC", "Redis", "Docker"],
    image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=800&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project3",
    featured: true,
    color: "#ec4899",
    year: "2023",
  },
  {
    id: 4,
    title: "DevOps Toolkit",
    subtitle: "Infrastructure Manager",
    description:
      "Cloud infrastructure management tool with automated deployments, monitoring dashboards, and cost optimization recommendations.",
    longDescription:
      "Infrastructure-as-code platform that reduced deployment time by 80% and cloud costs by 40% through intelligent resource allocation and auto-scaling.",
    tech: ["React", "Go", "Terraform", "AWS", "Prometheus", "Grafana"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project4",
    featured: false,
    color: "#10b981",
    year: "2023",
  },
];

export const experience = [
  {
    id: 1,
    role: "Senior Full-Stack Developer",
    company: "TechCorp Inc.",
    companyUrl: "https://example.com",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description: [
      "Lead a team of 6 developers building a SaaS analytics platform serving 100K+ users",
      "Architected microservices infrastructure reducing response times by 60%",
      "Implemented CI/CD pipelines cutting deployment time from 2 hours to 15 minutes",
      "Mentored junior developers and established coding standards and best practices",
    ],
    tech: ["React", "Node.js", "AWS", "PostgreSQL", "Docker", "Kubernetes"],
  },
  {
    id: 2,
    role: "Full-Stack Developer",
    company: "StartupXYZ",
    companyUrl: "https://example.com",
    location: "Remote",
    period: "2020 - 2022",
    description: [
      "Built and maintained 3 client-facing web applications from scratch",
      "Designed and implemented RESTful APIs handling 1M+ requests daily",
      "Reduced page load times by 70% through performance optimization",
      "Integrated third-party APIs including Stripe, Twilio, and SendGrid",
    ],
    tech: ["Next.js", "Python", "FastAPI", "MongoDB", "Redis", "GCP"],
  },
  {
    id: 3,
    role: "Junior Developer",
    company: "WebAgency Co.",
    companyUrl: "https://example.com",
    location: "New York, NY",
    period: "2019 - 2020",
    description: [
      "Developed responsive websites for 20+ clients across various industries",
      "Collaborated with designers to implement pixel-perfect UI components",
      "Built custom WordPress themes and plugins for enterprise clients",
      "Participated in code reviews and agile sprint planning",
    ],
    tech: ["React", "JavaScript", "PHP", "WordPress", "MySQL", "SASS"],
  },
];

export const education = [
  {
    degree: "B.Tech. Computer Science and Engineering",
    school: "St. Martins Engineering College, Hyderabad",
    year: "2023 - 2027",
    description: "Focus on Software Engineering and Machine Learning. GPA: 7.5/10.0",
  },
];

export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content:
      "Alex delivered our platform ahead of schedule with exceptional quality. Their attention to detail and proactive communication made the entire process smooth.",
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    role: "CTO, DataFlow",
    content:
      "One of the most talented developers I've worked with. Alex has a rare combination of technical expertise and design sensibility.",
    avatar: "MC",
  },
  {
    name: "Emily Davis",
    role: "Product Manager, CloudSync",
    content:
      "Alex transformed our vision into reality. The codebase is clean, well-documented, and performant. Highly recommend!",
    avatar: "ED",
  },
];

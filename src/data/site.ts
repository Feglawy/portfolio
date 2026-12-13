export const me = {
  name: "Abdallah Mohamed",
  role: "Software Engineer · Backend, Cloud & DevOps",
  intro:
    "I build dependable backend systems, design APIs and data models, and turn applications into services that are ready to run in production.",
  about:
    "I'm a Computer Science and Artificial Intelligence graduate from Cairo University, focused on backend engineering and the infrastructure behind reliable products. I've led backend and DevOps work on a six-person graduation project, built APIs and integrations, and worked on SaaS product development. I enjoy breaking complex systems into clear services, making deployments repeatable, and measuring performance instead of guessing.",
  email: "abdallah_mohamed04@hotmail.com",
  github: "https://github.com/feglawy",
  linkedin: "https://www.linkedin.com/in/abdullah-m-zakaria/",
  cv: "/cv.pdf",
  img: "/me.png",
};

export const services = [
  {
    number: "01",
    title: "Backend Engineering",
    text: "API design, authentication, database modeling, integrations, and background processing for maintainable applications.",
    tags: ["TypeScript", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    number: "02",
    title: "Cloud & Infrastructure",
    text: "Deploying and operating applications with practical infrastructure choices, object storage, networking, and cost awareness.",
    tags: ["AWS", "Cloudflare", "Linux", "Networking"],
  },
  {
    number: "03",
    title: "DevOps & Delivery",
    text: "Containerized environments, CI/CD pipelines, service integration, and performance testing that make releases repeatable.",
    tags: ["Docker", "GitHub Actions", "CI/CD", "k6"],
  },
];

export const highlights = [
  {
    period: "Graduation project · FitBite",
    title: "Backend & DevOps team lead",
    text: "Led backend and DevOps work across a six-person team. Owned database design, authentication, testing, deployment setup, and RabbitMQ integration with the AI service.",
  },
  {
    period: "Performance testing · FitBite",
    title: "Measured backend performance under load",
    text: "Recorded a k6 benchmark of 1.36s p95 latency at 1,000 virtual users with a 0% failure rate in the tested run.",
  },
  {
    period: "Product development · Roya Plus",
    title: "Backend and full-stack product delivery",
    text: "Worked on authentication and security, admin dashboard management and statistics, and backend-mediated file uploads to Cloudflare R2.",
  },
];

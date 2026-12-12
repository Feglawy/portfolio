export const me = {
  name: "Abdallah Mohamed",
  role: "I build backend systems that scale",
  intro:
    "Backend engineer working on APIs, cloud infrastructure and multi-tenant B2B products.",
  about:
    "I studied Computer Science and Artificial Intelligence at Cairo University, led a backend team at EgronX, and have built multi-tenant SaaS systems on AWS as a freelancer. I care about clean data models, boring reliable deployments, and code the next person can read. I am looking for a remote backend role.",
  image: "/me.png", // replace with your own image in /public
  github: "https://github.com/feglawy",
  linkedin: "https://www.linkedin.com/in/abdullah-m-zakaria/",
  cv: "/cv.pdf", // put cv.pdf in /public
};

export const skills = [
  {
    title: "Backend & APIs",
    text: "REST services, data models and background jobs that stay fast and easy to maintain.",
    icon: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  },
  {
    title: "Cloud on AWS",
    text: "Deploying and running systems on AWS with sensible networking, permissions and cost.",
    icon: '<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 12 3.5 3.5 0 0 0 6 19z"/>',
  },
  {
    title: "Multi-tenant SaaS",
    text: "Structuring B2B products so many customers share one platform without sharing data.",
    icon: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  },
  {
    title: "Docker & DevOps",
    text: "Packaging multi-service apps with Docker Compose and shipping them with repeatable deploys.",
    icon: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  },
];

// All the words, links and pictures on the site live here.

export const person = {
  name: "Hammad Meer",
  email: "hammad24197@gmail.com",
  resume: "/Hammad_Farooq_Meer.pdf",
  photo: "/hammad-meer",
};

export const socials = [
  { name: "GitHub", href: "https://github.com/hammadmeer-dev" },
  { name: "LinkedIn", href: "https://pk.linkedin.com/in/hammad-meer-dev" },
  { name: "Instagram", href: "https://www.instagram.com/hammadmeer_dev/" },
  { name: "Facebook", href: "https://www.facebook.com/hammad.mir.338?mibextid=ZbWKwL" },
];

export const services = [
  {
    id: "interfaces",
    title: "Interfaces",
    text: "Fast, responsive screens in React and Tailwind CSS, with motion where it helps.",
  },
  {
    id: "apis",
    title: "APIs",
    text: "Node.js, Express and NestJS endpoints that are clear to call and quick to answer.",
  },
  { id: "data", title: "Databases", text: "MongoDB collections shaped around how the app reads and writes." },
  {
    id: "auth",
    title: "Sign-in",
    text: "Accounts protected with JSON Web Tokens, from first login to log out.",
  },
  { id: "payments", title: "Payments", text: "Stripe checkout, built and verified in test mode." },
  {
    id: "wordpress",
    title: "WordPress",
    text: "Plugin screens and block editor tools, rebuilt as React components.",
  },
];

// 29 tools plus the counter tile fill the 6 by 5 grid.
export const tools = [
  { name: "HTML", src: "/tools/html.webp" },
  { name: "CSS", src: "/tools/css.webp" },
  { name: "JavaScript", src: "/tools/js.webp" },
  { name: "TypeScript", src: "/tools/ts.webp" },
  { name: "PHP", src: "/tools/php.svg" },
  { name: "React", src: "/tools/react.webp" },
  { name: "Next.js", src: "/tools/next.webp", dark: true },
  { name: "Redux Toolkit", src: "/tools/redux.webp" },
  { name: "Tailwind CSS", src: "/tools/tailwind.webp" },
  { name: "Material UI", src: "/tools/mui.webp" },
  { name: "Framer Motion", src: "/tools/framer.webp" },
  { name: "Vite", src: "/tools/vite.svg" },
  { name: "Node.js", src: "/tools/node-js.webp" },
  { name: "Express", src: "/tools/express.webp", dark: true },
  { name: "NestJS", src: "/tools/nestjs.svg" },
  { name: "WordPress", src: "/tools/wordpress.svg" },
  { name: "MongoDB", src: "/tools/mongodb.webp" },
  { name: "MySQL", src: "/tools/mysql.webp" },
  { name: "Supabase", src: "/tools/supabase.svg" },
  { name: "Firebase", src: "/tools/firebase.webp" },
  { name: "Git, GitHub", src: "/tools/github.svg" },
  { name: "Docker", src: "/tools/docker.svg" },
  { name: "AWS", src: "/tools/aws.svg" },
  { name: "Netlify", src: "/tools/netlify.svg" },
  { name: "Vercel", src: "/tools/vercel.svg" },
  { name: "Railway", src: "/tools/railway.svg" },
  { name: "Postman", src: "/tools/postman.svg" },
  { name: "Stripe", src: "/tools/stripe.svg" },
  { name: "Cloudinary", src: "/tools/cloudinary.svg" },
];

// Dates are year-month-day. A role without an end date shows as "Present",
// and the site keeps its length up to date by itself.
export const jobs = [
  {
    company: "WPBrigade",
    roles: [
      { title: "Junior Software Engineer", start: "2026-01-09" },
      { title: "Software Engineer Intern", start: "2025-10-01", end: "2026-01-09" },
    ],
    points: [
      "Joined as an intern and moved into a permanent role after three months.",
      "Develop and maintain established WordPress products, including moving older screens to React.",
      "Contribute to new products, with NestJS and MongoDB on the back end and React on the front end.",
      "Work with senior engineers on performance, code quality and maintainable architecture.",
    ],
  },
  {
    company: "WSolutionz",
    roles: [{ title: "WordPress Designer", start: "2021-06-01", end: "2022-03-01" }],
    points: [
      "Designed and built responsive WordPress websites for clients, including exporters selling to international markets.",
      "Tailored layouts, typography and branding directly with each client.",
      "Improved search visibility, page speed and browser compatibility.",
    ],
  },
];

// Thumbnails are placeholder drawings. To use your own, replace the files in
// public/thumbs (1440 x 686 pixels) and update the alt text here.
export const projects = [
  {
    title: "Traveler",
    tone: "blue",
    text: "A social network for people who travel. They share trips, follow each other, and get AI travel suggestions and live updates.",
    stack: "React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB, JWT",
    src: "/thumbs/traveler.webp",
    alt: "Illustration of Traveler: a route over mountains beside a shared trip post",
    href: "https://truetraveler.netlify.app/",
    action: "Visit Traveler",
  },
  {
    title: "Craftkit",
    tone: "orange",
    text: "A free, open-source resume builder. Pick a template, watch the page update as you type, and export a PDF that hiring software can read.",
    stack: "Next.js, full stack",
    src: "/thumbs/craftkit.webp",
    alt: "Illustration of Craftkit: a form on the left filling in a resume on the right",
    href: "https://craftkit.netlify.app/",
    action: "Visit Craftkit",
  },
  {
    title: "Foodie",
    tone: "ink",
    text: "An online store for groceries and fast food, with product filters, a cart, secure sign-in and Stripe checkout in test mode.",
    stack: "React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB, Stripe",
    src: "/thumbs/foodie.webp",
    alt: "Illustration of Foodie: a grid of groceries beside a shopping cart",
    href: "https://github.com/hammadm1r/Foodie-App",
    action: "View the code",
  },
];

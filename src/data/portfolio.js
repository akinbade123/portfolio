// =====================================================================
//  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
//  Everything personal (name, images, links, projects, jobs, skills)
//  lives here. The components read from this file automatically.
//
//  IMAGES: put image files inside the  /public  folder (or /public/projects)
//  and reference them with a path starting with "/", e.g. "/profile.jpg".
// =====================================================================

export const profile = {
  name: "Musa Adelowo",
  shortName: "Adelowo", // shown as the logo in the navbar
  role: "Full Stack Developer",
  tagline:
    "I build web apps that load fast, look right on every screen, and are easy for the next developer to pick up.",
  about:
    "I build websites and web apps from start to finish. Whether it’s designing the screen people click on or setting up the behind-the-scenes logic that makes everything work, I enjoy turning rough ideas into smooth, everyday tools.I care a lot about making things simple and easy for users to navigate, fast to load on any device, and clean enough that the next developer won't pull their hair out reading my code. When I'm not at my keyboard, you can usually find me with a good book, a playlist on repeat, and a notebook full of my next app idea.",

  // TODO: add your photo as  public/profile.jpg  (square or portrait, ~800px)
  profileImage: "/portimg.jpg",
  // TODO: add a second photo as  public/about.jpg  (used in the About section)
  aboutImage: "/portimg.jpg",

  // TODO: replace with YOUR CV file in /public (current file is "Kolawole CS.pdf")
  cv: "musa.pdf",

  yearsOfExperience: "4 Years",
  projectsCount: "20+",

  email: "musaakinbade5@gmail.com",
  whatsapp: "+234 905 676 9671",

  // TODO: put your real profile links here (leave "" to hide an icon)
  github: "https://github.com/akinbade123",
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-username",
};

// ---------------------------------------------------------------------
//  PROJECTS — add/remove items freely.
//  image: put screenshots in  public/projects/  e.g. public/projects/project1.png
//  live / code: links to the live site and GitHub repo ("" hides the button)
// ---------------------------------------------------------------------
export const projects = [
  {
    title: "Nova-Ecommerce",
    description:
      "An online store I designed and built from scratch. I wanted it to feel like a real shop, not a template, so most of my time went into the details: a clean product grid, quick browsing between items, and a layout that works just as well on a phone as on a laptop.",
    image: "/nova img.png",
    tech: ["React", "Tailwind CSS"],
    live: "https://nova-store-eta-ruby.vercel.app/",
  },
  {
    title: "Larva Coding Academy",
    description:
      "A website for a coding school that teaches beginners. The goal was simple: help someone who's curious about tech understand what the academy offers and feel confident enough to sign up. I built it with Next.js so pages load quickly and show up well in search.",
    image: "/lavar img.png",
    tech: ["Next.js", "Node.js"],
    live: "https://larva-coding-academy.vercel.app",
    code: "http://",
  },
  {
    title: "Movie-rental app",
    description:
      "A full-stack streaming platform where users browse movies, watch trailers, save titles to a list and subscribe for 30 days of access. A separate admin dashboard manages movies, genres, users and uploads.",
    image: "/movie ap.png",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudflare R2",
      "PayStack",
      "Cloudflare Workers",
      "Render",
    ],
    live: "https://movie-client.logmanjoy.workers.dev/",
    code: "https://github.com/akinbade123/movie-rentals",
  },
  // {
  //   title: "Project four",
  //   description: "Short description of what the project does and your role.",
  //   image: "/projects/project4.png",
  //   tech: ["React", "MongoDB"],
  //   live: "",
  //   code: "",
  // },
  // {
  //   title: "Project five",
  //   description: "Short description of what the project does and your role.",
  //   image: "/projects/project4.png",
  //   tech: ["React", "MongoDB"],
  //   live: "",
  //   code: "",
  // },
];

// ---------------------------------------------------------------------
//  WORK EXPERIENCE — newest first
//  company: "Name — Location" (the part after "—" shows as a location pill)
//  period:  "August 2024 – December 2024" or "2024 – Present"
//  Optional, shown on the card when present:
//    description: "One or two lines about the role.",
//    highlights: ["Something you shipped", "Something you improved"],
//    tech: ["React", "Next.js"],
// ---------------------------------------------------------------------
export const experience = [
  {
    role: "Back-End-Developer",
    company: "Lavar Coding Tech — Remote, Oyo State",
    period: "2024 – Present",
  },
  {
    role: "Front-end Developer",
    company: "LAVAR CODING TECH",
    period: "August 2022 – December 2023",
  },
  // {
  //   role: "Frontend Developer Intern",
  //   company: "LOCAMALL — Remote, New York",
  //   period: "January 2024 – August 2024",
  // },
  // {
  //   role: "Freelance Web Developer",
  //   company: "Self-employed",
  //   period: "August 2023 – December 2024",
  // },
];

// ---------------------------------------------------------------------
//  SKILLS — each skill gets its logo automatically from its name
//  (via simpleicons.org). If the logo is wrong or missing, add  icon: "slug"
//  using the slug from https://simpleicons.org, e.g.
//    { name: "VS Code", level: "Advanced", icon: "vscodium" }
//  If no logo exists, a generic icon is shown instead.
// ---------------------------------------------------------------------
export const skills = [
  {
    title: "Frontend Development",
    items: [
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "HTML5", level: "Advanced" },
      { name: "JavaScript", level: "Advanced" },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "Express js", level: "Advanced", icon: "express" },
      { name: "Node.js", level: "Advanced" },
      { name: "MongoDB", level: "Advanced" },
      { name: "Postman", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
    ],
  },
];

/** The person, as the site introduces them. Facts only; nothing here is invented. */
export const PROFILE = {
  name: "Binit Kumar Nayak",
  first: "Binit",
  last: "Kumar Nayak",
  title: "Software Engineer & AI Developer",
  email: "binitkumarnayak1235@gmail.com",
  /** Under public/, relative to BASE_URL */
  resume: "binit-kumar-nayak-resume.pdf",
  resumeDownloadName: "binit-kumar-nayak-resume.pdf",
  city: "Odisha, India",
  timeZone: "Asia/Kolkata",
  careerStart: new Date("2024-08-01T00:00:00+05:30"),
  /** The headline in two lines, as the "Ask AI" assistant knows it */
  headline: ["Full-stack systems.", "Practical AI."],
  /** One line on the career so far, for the assistant */
  tagline:
    "Computer Science undergraduate specializing in full-stack web development, Python backend engineering, and AI-driven solutions.",
  /** The About section's introduction */
  intro:
    "I'm a Computer Science (Data Science) undergraduate at GIET University building scalable, data-driven web applications with Python, Django, React, Next.js, and machine learning. My work spans precision agriculture modeling, real-time weather intelligence, minimalist e-commerce platforms, and generative AI tools.",
  /** Where the site is published; page URLs for search engines and link previews start here */
  site: "https://bn-portfolio-n.vercel.app/",
  links: {
    github: "https://github.com/binit-js",
    linkedin: "https://www.linkedin.com/in/binit-kumar-nayak",
    medium: "https://github.com/binit-js",
    instagram: "https://github.com/binit-js",
  },
  /** How I think: who I am and how I work */
  principles: [
    {
      title: "Curious first, certain later.",
      note: "I'd rather ask the obvious question than defend a wrong assumption. Most hard problems are misunderstandings in disguise.",
    },
    {
      title: "Ship with craftsmanship.",
      note: "Clean APIs, responsive interfaces, and smooth micro-interactions matter just as much as the logic underneath.",
    },
    {
      title: "Build for real impact.",
      note: "From precision agriculture to AI interview coaching, I focus on applying software and AI to solve practical problems.",
    },
  ],
  /** Closes the Experience list */
  education: {
    year: "2024 – 2028",
    title: "B.Tech in Computer Science — Data Science",
    org: "Gandhi Institute of Engineering and Technology University",
  },
  /** Prior schooling history */
  schooling: [
    {
      year: "2024",
      title: "Higher Secondary School",
      org: "Sriram Science Residential College",
    },
    {
      year: "2022",
      title: "Schooling",
      org: "S.N High School",
    },
  ],
} as const;

/** The public profiles, in the order the site lists them */
export const SOCIALS = [
  { label: "LinkedIn", href: PROFILE.links.linkedin },
  { label: "GitHub", href: PROFILE.links.github },
] as const;

/** What I do: services with the real stack behind each */
export const SERVICES: { title: string; blurb: string; stack: string[]; proof: { label: string; href: string }[] }[] = [
  {
    title: "Full-stack web development",
    blurb:
      "End-to-end web applications combining clean RESTful backends with responsive, animated front-end interfaces.",
    stack: ["Python", "Django", "React", "Next.js", "JavaScript", "HTML/CSS", "Bootstrap", "jQuery"],
    proof: [
      { label: "EduSkills Python Full Stack Intern", href: "#experience" },
      { label: "B&S Furniture E-Commerce Platform", href: "#projects" },
    ],
  },
  {
    title: "Backend & API engineering",
    blurb: "SQL-backed data models, REST API layers, and production-grade Python services built for reliability.",
    stack: ["Python", "Django ORM", "REST API Design", "SQL", "MySQL", "Git & GitHub"],
    proof: [
      { label: "Asirudh Software Backend Intern", href: "#experience" },
      { label: "Atmos Weather Intelligence", href: "#projects" },
    ],
  },
  {
    title: "AI & machine learning",
    blurb:
      "Supervised ML models, generative AI pipelines, and prompt-engineered workflows applied to real-world problems.",
    stack: ["Machine Learning", "Generative AI", "LLMs", "Prompt Engineering", "Scikit-learn", "NLP"],
    proof: [
      { label: "Crop Prediction Model", href: "#projects" },
      { label: "AI Interviewer Simulation System", href: "#projects" },
    ],
  },
  {
    title: "Data science & visualization",
    blurb: "Feature extraction pipelines and interactive dashboards that turn raw parameters into clear insights.",
    stack: ["Pandas", "NumPy", "Matplotlib", "Jupyter Notebook", "Google Colab"],
    proof: [{ label: "Crop Prediction Model", href: "#projects" }],
  },
];

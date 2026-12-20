export interface Experience {
  company: string;
  role: string;
  period: string;
  /** The employer's mark, under public/images, for the ID badge */
  logo?: { src: string; dark?: string; width: number; height: number };
  /** Roles sharing a platform form one unbroken lane on the rail, across employers */
  platform?: string;
  /** Shows the award card in this role */
  award?: boolean;
  achievements: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: "EduSkills",
    role: "Python Full Stack Intern (Remote)",
    period: "Mar 2026",
    achievements: [
      "Completed end-to-end full-stack training encompassing HTML, CSS, Bootstrap, JavaScript, jQuery, Python, and Django; built and deployed multiple database-driven web applications.",
      "Designed and implemented SQL-backed data models, integrating RESTful backend logic with dynamic front-end interfaces.",
      "Applied structured Git workflows including branching, merging, and pull request review to manage version control across collaborative codebases.",
    ],
    technologies: ["Python", "Django", "HTML", "CSS", "Bootstrap", "JavaScript", "jQuery", "SQL", "Git"],
  },
  {
    company: "Adobe × UNICEF",
    role: "Design Fundamentals with AI Program (Remote)",
    period: "Feb 2026",
    achievements: [
      "Earned 82.5% in Adobe’s AI-powered design certification, mastering core design principles including typography, color theory, layout, and visual hierarchy.",
      "Leveraged AI-assisted creative workflows in Adobe tools to prototype design solutions aligned with UNICEF’s human-centered design standards.",
    ],
    technologies: ["Adobe", "AI Design Workflows", "Typography", "Visual Hierarchy", "Prototyping"],
  },
  {
    company: "IBM",
    role: "GenAI Certification Program (Remote)",
    period: "Dec 2025",
    achievements: [
      "Trained in large language model (LLM) architectures, advanced prompt engineering techniques, and generative AI pipeline design.",
      "Applied GenAI workflows to real-world problem statements, demonstrating practical understanding of AI-assisted content generation and model integration.",
    ],
    technologies: ["Generative AI", "LLMs", "Prompt Engineering", "AI Pipelines"],
  },
  {
    company: "Asirudh Software Pvt. Ltd.",
    role: "Backend Development Intern (On-site)",
    period: "Summer 2025",
    achievements: [
      "Executed a 45-day backend-focused internship with hands-on Python development, delivering two production-grade projects within deadline under professional supervision.",
      "Engineered a fully featured Portfolio Website with dynamic content rendering and a clean REST API layer, demonstrating end-to-end ownership from design to deployment.",
      "Co-developed a Furniture E-Commerce web platform featuring smooth micro-interaction animations, a custom interactive product category explorer, and immersive responsive product galleries.",
    ],
    technologies: ["Python", "REST API", "Backend Development", "Web Development", "Git"],
  },
];

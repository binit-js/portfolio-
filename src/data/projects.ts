import {
  FileText,
  Sprout,
  CloudSun,
  Armchair,
  Bot,
  Code2,
  ShoppingBag,
  Wallet,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

export type ProjectCategory = "Backend" | "Infrastructure" | "Full-stack" | "DevOps" | "AI";

export interface Project {
  slug: string; // URL friendly identifier
  title: string;
  cardTitle?: string; // The shorter title the Work card shows; falls back to title
  description: string;
  category?: ProjectCategory;
  /** Problem, approach and outcome: left out where there is nothing specific and true to say */
  problem?: string;
  solution?: string;
  outcome?: string;
  tags: string[];
  featured?: boolean;
  icon: LucideIcon;
  /** Own-time, open-source work: its repository */
  repo?: string;
  /** A line under the headline for own-time work */
  origin?: string;
}

export const projects: Project[] = [
  {
    slug: "prescription-reader",
    title: "Prescription Reader (AI Medical OCR)",
    cardTitle: "Prescription Reader",
    description:
      "AI-powered handwritten prescription reader with OCR extraction, medicine lookup, dosage scheduling, drug-interaction warnings, and multi-language translation.",
    category: "AI",
    problem:
      "Handwritten doctor prescriptions are often hard to decipher, leading to missed doses, confusion over medicine names, and accidental drug interactions.",
    solution:
      "Built an AI prescription reader featuring 5 core upgrades: (1) Handwriting OCR & structured parsing, (2) Generic & brand medicine lookup with purpose info, (3) Automated dosage & reminder scheduling, (4) Real-time drug-interaction & allergy safety alerts, and (5) Multi-language patient-friendly summaries with voice read-aloud.",
    outcome:
      "Turns complex handwritten prescriptions into clear, actionable, multilingual medication plans in seconds.",
    tags: ["Python", "OCR", "Generative AI", "NLP", "React", "REST API"],
    featured: true,
    icon: FileText,
    origin: "Current project · 2026",
  },
  {
    slug: "crop-prediction",
    title: "Crop Prediction Model",
    cardTitle: "Crop Prediction",
    description:
      "AI-powered precision agriculture crop recommendation engine using supervised machine learning to predict optimal crops from soil and climate parameters.",
    category: "AI",
    problem:
      "Farmers need data-driven recommendations to pick the best crop for their specific soil nutrients and local weather conditions.",
    solution:
      "Engineered a feature extraction pipeline processing 7 agronomic inputs (N, P, K, temperature, humidity, soil pH, rainfall) with Scikit-learn multi-class classification and Matplotlib visualization dashboards.",
    outcome:
      "High-accuracy crop recommendations surfaced through clear, interpretable performance metrics and agronomic insight charts.",
    tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Machine Learning"],
    featured: true,
    icon: Sprout,
    repo: "https://github.com/binit-js/Crop-Prediction",
    origin: "Open source · 2025",
  },
  {
    slug: "weather-intelligence",
    title: "Atmos Weather Intelligence",
    cardTitle: "Atmos Weather",
    description:
      "Real-time meteorological intelligence dashboard with multi-city concurrent search, live REST API weather feeds, and interactive Leaflet.js map visualization.",
    category: "Full-stack",
    problem:
      "Standard weather apps lack multi-city comparison, clean localized indices, and interactive geographic context in one view.",
    solution:
      "Built a responsive dashboard with concurrent multi-city search, RESTful API integration for live feeds, geolocation-based Leaflet.js mapping, and smooth widget state transitions.",
    outcome:
      "Fast, intuitive real-time weather tracking across multiple cities and device breakpoints.",
    tags: ["JavaScript", "REST API", "Leaflet.js", "HTML/CSS"],
    featured: true,
    icon: CloudSun,
    repo: "https://github.com/binit-js/Wheather-Intelligence",
    origin: "Open source · 2025",
  },
  {
    slug: "furniture-ecommerce",
    title: "B&S Furniture E-Commerce Platform",
    cardTitle: "B&S Furniture",
    description:
      "Minimalist, responsive furniture e-commerce platform featuring smooth micro-interaction animations, a custom interactive product category explorer, and immersive galleries.",
    category: "Full-stack",
    problem:
      "Online furniture shopping often feels cluttered and slow, making it hard to browse collections cleanly on mobile and desktop.",
    solution:
      "Designed and built a modern React & Next.js storefront with custom category exploration, CSS micro-interactions, and component-level lazy loading.",
    outcome:
      "Fast, production-ready UI with smooth transitions across desktop and mobile breakpoints.",
    tags: ["React", "Next.js", "JavaScript", "CSS Animations"],
    featured: true,
    icon: Armchair,
    repo: "https://github.com/binit-js/furniture",
    origin: "Asirudh Software Internship · 2025",
  },
  {
    slug: "ai-interviewer-simulation",
    title: "AI Interviewer Simulation System",
    cardTitle: "AI Interviewer",
    description:
      "AI-powered mock interview simulation platform that generates domain-specific questions, evaluates candidate responses in natural language, and delivers structured feedback.",
    category: "AI",
    problem:
      "Students preparing for technical interviews often lack realistic, adaptive practice with immediate, structured evaluation.",
    solution:
      "Integrated generative AI models and NLP pipelines to generate contextual interview questions, score natural-language answers, and return actionable feedback.",
    outcome:
      "Adaptive mock interview sessions tailored to specific technical domains, built during a hackathon.",
    tags: ["Python", "NLP", "Generative AI", "LLMs"],
    featured: true,
    icon: Bot,
    origin: "Hackathon · 2025",
  },
  {
    slug: "code-to-visuals",
    title: "Code to Visuals",
    description:
      "TypeScript tool for transforming code concepts into clean, interactive visual representations.",
    category: "Full-stack",
    tags: ["TypeScript", "Frontend"],
    featured: false,
    icon: Code2,
    repo: "https://github.com/binit-js/code-to-visuals",
    origin: "Open source",
  },
  {
    slug: "ecommerce-react",
    title: "React E-Commerce Store",
    description:
      "Modern React-based e-commerce web application with product browsing, responsive layout, and interactive cart flows.",
    category: "Full-stack",
    tags: ["React", "JavaScript", "CSS"],
    featured: false,
    icon: ShoppingBag,
    repo: "https://github.com/binit-js/ecommerce-react",
    origin: "Open source",
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    description:
      "Lightweight JavaScript web app for logging, categorizing, and tracking personal income and expenses.",
    category: "Full-stack",
    tags: ["JavaScript", "HTML/CSS"],
    featured: false,
    icon: Wallet,
    repo: "https://github.com/binit-js/exepence_tracker",
    origin: "Open source",
  },
  {
    slug: "library-management",
    title: "Library Web App",
    description:
      "Interactive JavaScript library management application for organizing and browsing book collections.",
    category: "Full-stack",
    tags: ["JavaScript", "HTML/CSS"],
    featured: false,
    icon: BookOpen,
    repo: "https://github.com/binit-js/library",
    origin: "Open source",
  },
];

export const projectBySlug = (slug: string): Project => {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown project slug: ${slug}`);
  return found;
};

export const WORK = {
  banking: ["prescription-reader", "crop-prediction", "weather-intelligence"],
  ai: ["furniture-ecommerce", "ai-interviewer-simulation", "code-to-visuals", "ecommerce-react"],
  spotlight: "expense-tracker",
} as const;

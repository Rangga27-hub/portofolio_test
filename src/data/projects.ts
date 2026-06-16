import type { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    id: "tymiy",
    title: "TymiY / restomenu",
    role: "Founder & Fullstack Engineer",
    problem:
      "Indonesian F&B MSMEs lack affordable digital ordering systems. TymiY provides QR-based restaurant ordering as a SaaS — replacing manual order-taking and paper menus.",
    stack: ["React", "Vite", "Node.js", "Supabase", "TypeScript"],
    outcome:
      "Multi-role platform (admin / owner / cashier) with billing system (flat monthly + pay-per-order). Deployed and serving real restaurants.",
    repoUrl: "https://github.com/Rangga27-hub",
    featured: true,
    images: [
      "/projects/tymiy/1.png",
      "/projects/tymiy/2.png",
      "/projects/tymiy/3.png",
      "/projects/tymiy/4.png",
      "/projects/tymiy/5.png",
      "/projects/tymiy/6.png",
      "/projects/tymiy/7.png",
      "/projects/tymiy/8.png",
      "/projects/tymiy/9.png",
      "/projects/tymiy/10.png",
      "/projects/tymiy/11.png",
      "/projects/tymiy/12.png",
      "/projects/tymiy/13.png",
      "/projects/tymiy/14.png",
    ],
  },
  {
    id: "fake-job-detection",
    title: "Fake Job Posting Detection",
    role: "Deployment & Integration Lead",
    problem:
      "Job seekers are targeted by fraudulent listings. This ML system classifies job postings as real or fake using NLP and ensemble methods.",
    stack: ["React", "FastAPI", "Python", "Scikit-learn", "Hugging Face"],
    outcome:
      "Frontend deployed on Netlify; ML backend on Hugging Face Spaces. Group project — led deployment pipeline and frontend–backend integration.",
    repoUrl: "https://github.com/Rangga27-hub",
    featured: true,
    images: [
      "/projects/fake-job/1.png",
      "/projects/fake-job/2.png",
      "/projects/fake-job/3.png",
    ],
  },
  {
    id: "lastbite",
    title: "LastBite",
    role: "Frontend Developer — Figma to Code",
    problem:
      "Restaurants discard surplus food daily — LastBite connects users with discounted end-of-day meals before they go to waste, reducing food waste while giving users affordable options.",
    stack: ["React Native", "Expo", "TypeScript", "Figma", "Expo Router"],
    outcome:
      "Translated team Figma designs into pixel-accurate React Native screens, implementing the full UI and green design system. Group project — frontend contribution.",
    repoUrl: "https://github.com/Rangga27-hub",
    featured: true,
    imageMode: "contain",
    images: [
      "/projects/LastBite/1.png",
      "/projects/LastBite/2.png",
      "/projects/LastBite/3.png",
      "/projects/LastBite/4.png",
    ],
  },
  {
    id: "stock-forecasting",
    title: "Stock Forecasting Engine",
    role: "ML Engineer",
    problem:
      "Single-model stock forecasts are brittle. An ensemble approach captures both linear trends and non-linear patterns for more robust predictions.",
    stack: ["Python", "SARIMA", "XGBoost", "GRU", "Pandas"],
    outcome:
      "Stacking ensemble (SARIMA + XGBoost + GRU) outperforms individual baselines on held-out test sets. End-to-end Colab pipeline.",
    repoUrl: "https://github.com/Rangga27-hub",
    featured: true,
    images: [],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo?: string; // GitHub URL (public repos only)
  live?: string; // add when the project goes online
};

export const projects: Project[] = [
  {
    title: "Bellissimo App",
    description:
      "A mobile app for iOS and Android built end to end as a solo engineer.",
    tags: ["Nest.js", "PostgreSQL", "AWS", "Typescript"],
    repo: "https://github.com/Henry-Edet/belissimo-website.git",
  },
  {
    title: "Flask WebScrapping Tool",
    description:
      "A web scraping tool built with Flask to extract data from various websites.",
    tags: ["Python", "Flask", "BeautifulSoup"],
    repo: "https://github.com/Henry-Edet/Flask-webscrapping-app.git",
  },
  {
    title: "AI-enabled-meeting-scheduler-with-NL-Assistant",
    description:
      "An AI-powered meeting scheduler with natural language processing capabilities.",
    tags: ["Nest.js", "PostgreSQL"],
    repo: "https://github.com/Henry-Edet/AI-enabled-meeting-scheduler-with-NL-Assistant.git",
  },
  {
    title: "Sign-to-Speech",
    description:
      "A computer-vision model that translates sign language into spoken and written text in real time.",
    tags: ["Python", "TensorFlow", "YOLO"],
    repo: "https://github.com/Henry-Edet/sign-to-text-speech-AI-model.git",
  },
  {
    title: "Library Management System",
    description:
      "An internal system built at Near East University's Robotics Lab to manage circulation and inventory, backed by PostgreSQL.",
    tags: ["Django", "FastAPI", "PostgreSQL"],
    // no repo yet: card shows "Details coming soon"
  },
];

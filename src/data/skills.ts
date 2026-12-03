import { SkillGroup } from "@/types/skill";

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Languages",
    description: "Firmware, mobile, simulation, and web.",
    skills: [
      { name: "C", category: "backend", level: "Avanzato", highlight: true },
      { name: "C++", category: "backend", level: "Avanzato", highlight: true },
      { name: "Kotlin", category: "backend", level: "Avanzato", highlight: true },
      { name: "C#", category: "backend", level: "Avanzato", highlight: true },
      { name: "Python", category: "backend", level: "Avanzato", highlight: true },
      { name: "Java", category: "backend", level: "Intermedio" },
      { name: "JavaScript", category: "backend", level: "Avanzato", highlight: true },
      { name: "HTML / CSS", category: "backend", level: "Avanzato" },
      { name: "SQL", category: "backend", level: "Intermedio" },
    ],
  },
  {
    id: "devops-cloud",
    title: "Systems & Embedded",
    description: "MCUs, Android, Linux, and Edge-AI.",
    skills: [
      { name: "Android & Compose", category: "devops-cloud", level: "Avanzato", highlight: true },
      { name: "ML Kit Vision", category: "devops-cloud", level: "Avanzato", highlight: true },
      { name: "STM32", category: "devops-cloud", level: "Intermedio", highlight: true },
      { name: "Arduino UNO Q", category: "devops-cloud", level: "Avanzato", highlight: true },
      { name: "Linux (Debian)", category: "devops-cloud", level: "Avanzato", highlight: true },
      { name: "YOLOX-nano", category: "devops-cloud", level: "Avanzato", highlight: true },
      { name: "Docker", category: "devops-cloud", level: "Intermedio" },
      { name: "I2C / SPI", category: "devops-cloud", level: "Avanzato" },
      { name: "PWM & DC Motors", category: "devops-cloud", level: "Avanzato" },
    ],
  },
  {
    id: "tools-methodologies",
    title: "Tools & Architecture",
    description: "AI workflows, 3D engines, and cloud deploy.",
    skills: [
      { name: "Agentic AI Workflows", category: "tools-methodologies", level: "Avanzato", highlight: true },
      { name: "Unity 3D Physics", category: "tools-methodologies", level: "Avanzato", highlight: true },
      { name: "Node.js", category: "tools-methodologies", level: "Avanzato", highlight: true },
      { name: "Git & GitHub Actions", category: "tools-methodologies", level: "Avanzato", highlight: true },
      { name: "Vercel", category: "tools-methodologies", level: "Avanzato" },
      { name: "SQLite / Postgres", category: "tools-methodologies", level: "Intermedio" },
      { name: "RPC & IPC", category: "tools-methodologies", level: "Intermedio" },
    ],
  },
];

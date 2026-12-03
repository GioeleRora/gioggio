import { CvData } from "@/types/cv";

export const cvData: CvData = {
  pdfDownloadUrl: "/cv-gioele.pdf",
  summary:
    "B.Sc. Computer Engineering @ Politecnico di Torino (English track), IEEE-HKN member, Team Astra firmware engineer, and HackTurin 1st place winner.",
  workExperiences: [
    {
      role: "Embedded Firmware Engineer — IT Division",
      company: "Team Astra (PoliTo)",
      location: "Turin, Italy",
      period: "Sept. 2024 — Sept. 2026",
      current: false,
      description:
        "Bare-metal C firmware on STM32 for an autonomous spherical lunar rover (PWM motor control & I2C sensors).",
      achievements: [
        "Built real-time MCU-to-frontend telemetry pipelines.",
        "Brought motor actuation from prototype to repeatable live demos.",
      ],
      technologies: ["C", "C++", "STM32", "PWM", "I2C"],
    },
    {
      role: "STEM Private Tutor",
      company: "Independent",
      location: "Turin, Italy",
      period: "2021 — Present",
      current: true,
      description:
        "1-on-1 tutoring in calculus, linear algebra, physics, and programming for high-school and university students.",
      achievements: [
        "Helped dozens of students build structured problem-solving methods.",
      ],
      technologies: ["Math", "Physics", "Algorithms"],
    },
    {
      role: "Scout Unit Leader (Capo Reparto)",
      company: "AGESCI",
      location: "Alba, Italy",
      period: "Sept. 2025 — Present",
      current: true,
      description:
        "Leading a 30+ youth unit: yearly planning, safety protocols, and national route logistics.",
      achievements: [
        "Coordinated multi-day routes and risk management across Italy.",
      ],
      technologies: ["Leadership", "Logistics", "Mentoring"],
    },
    {
      role: "STEM Exchange Participant",
      company: "Erasmus+",
      location: "Opava, Czech Republic",
      period: "Feb. 2023",
      current: false,
      description:
        "International STEM workshops and team problem-solving with European peers.",
      achievements: [
        "Completed applied engineering challenges in mixed international teams.",
      ],
      technologies: ["STEM", "Teamwork"],
    },
    {
      role: "Alpine Shelter Volunteer",
      company: "Operazione Mato Grosso",
      location: "Rifugio delle Marmotte, Italy",
      period: "2015 — Present",
      current: true,
      description:
        "Construction and maintenance of high-altitude mountain shelters in volunteer crews.",
      achievements: [
        "Hands-on structural upkeep in demanding alpine environments.",
      ],
      technologies: ["Teamwork", "Resilience"],
    },
  ],
  education: [
    {
      degree: "B.Sc. in Computer Engineering",
      institution: "Politecnico di Torino (English Track)",
      location: "Turin, Italy",
      period: "Sept. 2024 — Present",
      description:
        "IEEE-HKN Honor Society (Mu Nu Chapter) · Top marks: Computer Science (30L/30), Digital Electronics (30/30).",
    },
    {
      degree: "High School Diploma (Applied Sciences)",
      institution: "Liceo Scientifico",
      location: "Alba, Italy",
      period: "Sept. 2019 — July 2024",
      grade: "80/100",
      description:
        "Math, Physics, and Informatics Olympiad competitor.",
    },
    {
      degree: "Biotech & Electronics Summer Academy",
      institution: "Fondazione Golinelli",
      location: "Italy",
      period: "July 2022",
      description:
        "Built an Arduino-based automated thermocycler.",
    },
  ],
  certifications: [
    {
      name: "IEEE-Eta Kappa Nu (Mu Nu Chapter)",
      issuer: "IEEE Honor Society",
      date: "2024",
    },
    {
      name: "1st Place @ HackTurin (EGG)",
      issuer: "HackTurin",
      date: "Oct. 2026",
    },
    {
      name: "Computer Science (30L/30) & Digital Electronics (30/30)",
      issuer: "Politecnico di Torino",
      date: "2025",
    },
    {
      name: "English B2",
      issuer: "Cambridge Assessment",
      date: "2024",
    },
  ],
  languages: [
    { language: "Italian", level: "Native" },
    { language: "English", level: "B2 Certified (Cambridge)" },
  ],
};

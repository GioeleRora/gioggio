import { ProfileData } from "@/types/profile";

export const profileData: ProfileData = {
  name: "Gioele",
  surname: "Rora",
  role: "Computer Engineering Student @ Politecnico di Torino",
  headline:
    "Computer Engineering at Politecnico di Torino. From bare-metal lunar rover firmware to 3D-printed NFC hardware and Edge-AI, I turn ideas into systems people can actually use.",
  statusBadge: {
    text: "Open to internships & projects",
    available: true,
  },
  shortBio:
    "Embedded systems, Edge-AI, native Android, and 3D physics.",
  fullBio: [
    "B.Sc. Computer Engineering student at Politecnico di Torino (English track).",
    "IT Division firmware developer at Team Astra, writing bare-metal C for an autonomous spherical lunar rover.",
  ],
  location: "Turin, Italy",
  email: "gioelerora05@gmail.com",
  studentEmail: "gioele.rora@studenti.polito.it",
  // Phone number omitted for privacy and web-scraping prevention
  github: "https://github.com/GioeleRora",
  linkedin: "https://www.linkedin.com/in/gioelerora",
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/GioeleRora",
      iconName: "Github",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/gioelerora",
      iconName: "Linkedin",
    },
    {
      label: "Email",
      url: "mailto:gioelerora05@gmail.com",
      iconName: "Mail",
    },
  ],
  avatarUrl: "/gioele.jpg",
  highlights: [
    {
      number: "PoliTo",
      label: "B.Sc. Computer Engineering",
      description: "English track",
    },
    {
      number: "IEEE-HKN",
      label: "Honor Society",
      description: "Mu Nu Chapter",
    },
    {
      number: "1st Place",
      label: "@ HackTurin",
      description: "EGG Edge-AI",
    },
  ],
};

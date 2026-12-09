export type TimelineItem = {
  period: string;
  role: string;
  description: string;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const educationItems: TimelineItem[] = [
  {
    period: "2026 - Present",
    role: "Bachelor's Degree in Cyber Security",
    description:
      "Institute of Accountancy Arusha (IAA).",
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: "2024 - 2026",
    role: "Diploma in Computer Science",
    description:
      "Institute of Accountancy Arusha (IAA).",
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: "2026",
    role: "Certified Agents and Google's Agent Ecosystem",
    description:
      "Google credential. TODO: VERIFY the exact official certification title before publishing.",
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
];

export const experienceItems: TimelineItem[] = [
  {
    period: "2026 - Present",
    role: "Director of Steward Companion",
    description:
      "Leading a fintech innovation initiative focused on financial literacy, financial inclusion, and intelligent financial decision-making—empowering individuals to better understand, manage, and improve their financial lives while building a community where young people can learn, collaborate, and innovate.",
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: "2026 - Present",
    role: "AI and Coding Facilitator at SMART FUTURE",
    description:
      "Facilitating STEM-based education and innovation to equip young people with future-ready skills in artificial intelligence, coding, and computational thinking, with an approach emphasizing hands-on learning, creativity, critical thinking, and problem-solving.",
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
  {
    period: "2026 - Present",
    role: "Volunteer at Chanya Change",
    description:
      "Through the EDIC Clubs program, helping young learners develop practical skills in computer literacy, programming, artificial intelligence, cybersecurity, and logical thinking, with a teaching approach focused on interactive learning, real-world examples, creativity, and problem-solving.",
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: "2025 - 2025",
    role: "IT Support at TTCL",
    description:
      "Provided technical support, hardware and software troubleshooting, network assistance, and day-to-day IT maintenance to support smooth operations.",
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
  {
    period: "2023 - 2025",
    role: "CTO at shamba direct",
    description:
      "Led the technology vision, oversaw technical product development, drove innovation, and aligned the technical strategy with business goals.",
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: "2024 - 2025",
    role: "Software developer at sotech company",
    description:
      "Developed and maintained scalable software solutions, collaborating with cross-functional teams to build practical technology applications.",
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
];

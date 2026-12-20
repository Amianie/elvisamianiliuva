import {
  Award,
  Cloud,
  Database,
  Globe,
  GraduationCap,
  HeartPulse,
  Server,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Experience = {
  org: string;
  role: string;
  period?: string; // e.g. "2023 – Present"; leave out to hide
  location?: string;
  kind: "Teaching" | "Engineering";
  points: string[];
};

export const experience: Experience[] = [
  {
    org: "Moi Forces Academy, Mombasa",
    role: "Teacher, Computer Studies & Mathematics · Head of Studies, Computer Studies",
    period: "Mar 2026 – Present",
    location: "Mombasa, Kenya",
    kind: "Teaching",
    points: [
      "Teach Computer Studies and Mathematics, using hands-on, project-based lessons that connect theory to real software.",
      "Keep Computer Studies on the current syllabus set by KICD and KNEC regulations, and prepare course outlines, schemes of work, lesson plans and lesson notes on schedule.",
      "Organise the setting, moderation, marking and analysis of examinations, and coordinate School Based Assessments (SBA) for the subject.",
      "Run regular quality-assurance and standards exercises with the Head of Department, and maintain learner assessment records.",
      "Advise on the purchase of textbooks and equipment for the subject.",
      "Mentor students on programming projects and help them build problem-solving and computational-thinking skills.",
    ],
  },
  {
    org: "Bravo Technical College",
    role: "ICT Trainer: Diploma & Certificate in ICT",
    period: "Aug 2025 – Feb 2026",
    kind: "Teaching",
    points: [
      "Taught Diploma and Certificate in ICT students across programming, web development and core ICT units.",
      "Kept units on the current syllabus set by KICD and KNEC regulations, and prepared course outlines, schemes of work, lesson plans and notes on time.",
      "Supported the setting, moderation, marking and analysis of examinations, and maintained learner assessment records.",
      "Guided learners through practical labs, projects and assessments with an emphasis on job-ready skills.",
    ],
  },
  {
    org: "Sodetso Group Limited",
    role: "Mobile App Developer",
    period: "Mar 2025 – Aug 2025",
    kind: "Engineering",
    points: [
      "Translated product requirements and design mockups into responsive interfaces and user flows for the company's applications.",
      "Built and maintained cross-platform mobile applications with Flutter and Dart.",
      "Integrated the company's applications with REST APIs and backend services, and shipped features through Git-based team workflows.",
      "Wrote unit and UI tests, fixed crashes and reviewed teammates' code.",
    ],
  },
  {
    org: "USAID HealthIT · MMUST CPU",
    role: "Software Developer Intern",
    period: "Feb 2024 – Feb 2025",
    kind: "Engineering",
    points: [
      "Deployed KenyaEMR and KenyaEMR 3.x to health facilities across 4 counties, and troubleshot them on site.",
      "Developed and tested eCHIS, the electronic Community Health Information System.",
      "Trained users on Digimall during the net distribution programme in Kakamega, Vihiga and Bungoma.",
      "Trained students at the HealthIT Academy, Masinde Muliro University.",
    ],
  },
];

export type Highlight = {
  title: string;
  org: string;
  period?: string;
  description: string;
  icon: LucideIcon;
};

export const leadership: Highlight[] = [
  {
    title: "Kamilimu Cohort 7 Alumni",
    org: "Kamilimu",
    description:
      "Kamilimu is a non-profit organization that complements classroom learning for Kenyan tertiary-level tech students with a structured mentorship model.",
    icon: Award,
  },
  {
    title: "Future Africa Scholar",
    org: "Future Africa",
    description:
      "Future Africa Scholars is a six-month program that focuses on Research, writing, and communication for impact paired with mentorship and skills-building webinars.",
    icon: Sparkles,
  },
  {
    title: "HealthIT Academy Lead",
    org: "Masinde Muliro University CPU",
    period: "2021 – 2024 · 3 terms",
    description:
      "HealthIT Academy focuses on educating and supporting students in the field of health information technology, equipping them with skills to contribute to healthcare innovation.",
    icon: HeartPulse,
  },
  {
    title: "Core Team Member, GDSC",
    org: "Masinde Muliro University",
    period: "2022 – 2023",
    description:
      "Google Developer Students Club is a community of Tertiary students learning google tools and implementing them in their projects.",
    icon: Users,
  },
  {
    title: "Core Team Member, GDSC",
    org: "University of Mauritius",
    description:
      "Google Developer Students Club is a community of Tertiary students learning google tools and implementing them in their projects.",
    icon: Globe,
  },
];

export type AwardItem = { title: string; org: string; year?: string };

export const awards: AwardItem[] = [
  {
    title: "International Innovation Academy Champion: 1st place, Digital Transfer in Paramedicine, St. Petersburg, Russia.",
    org: "Intercontinental High Technology Championship in St. Petersburg, Russia",
    year: "2024",
  },
  {
    title: "Kamilimu Certificate of Excellence for demonstrating outstanding commitment to attending the sessions of the mentorship program.",
    org: "Kamilimu Limited",
    year: "2023",
  },
  {
    // Edit with the exact name of your Kamilimu completion award
    title: "Kamilimu Award Certificate of Completion.",
    org: "Kamilimu Limited",
  },
];

export const education = {
  school: "Masinde Muliro University of Science and Technology",
  degree: "Bachelor of Technology Education (Computer Studies)", // e.g. "B.Ed. Science (Mathematics & Computer Science)"
  period: "2020-2024", // e.g. "2018 – 2022"
  icon: GraduationCap,
};

export type SkillGroup = { title: string; icon: LucideIcon; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    icon: Globe,
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML & CSS",
      "Responsive UI",
    ],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    items: ["Flutter", "Dart", "Java (Android)", "Firebase", "REST APIs"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "C#", ".NET Core", "GraphQL", "Python", "Java", "API design"],
  },
  {
    title: "Databases & Testing",
    icon: Database,
    items: [
      "SQL Server",
      "PostgreSQL",
      "xUnit",
      "Unit & integration testing",
      "UI testing",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: [
      "AWS",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "Render",
      "DigitalOcean",
      "Git & GitHub",
    ],
  },
  {
    title: "Teaching & Leadership",
    icon: GraduationCap,
    items: [
      "Leadership",
      "Teamwork & collaboration",
      "Effective communication",
      "Problem solving",
      "Mentorship",
      "Curriculum planning",
      "Exam setting & moderation",
      "Computer Studies",
      "Mathematics",
      "Community building",
    ],
  },
];

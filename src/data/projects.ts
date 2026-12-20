// ─────────────────────────────────────────────────────────────
//  Project case studies. Each entry generates a page at /projects/<slug>.
//  Update tech stacks, years, links and outcomes with your real details.
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: "Mobile App" | "Web Platform" | "Website";
  year?: string;
  role: string;
  stack: string[];
  summary: string;
  problem: string;
  solution: string;
  features: { title: string; description: string }[];
  process: { title: string; description: string }[];
  challenges: string[];
  outcomes: string[];
  links?: { live?: string; repo?: string };
  // Tailwind gradient classes used for the project cover
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "ekonnect",
    title: "Ekonnect",
    tagline: "Emergency response app that connects people in distress to help, fast.",
    category: "Mobile App",
    role: "Full-stack / Mobile Developer",
    stack: ["Flutter", "Dart", "Firebase", "Google Maps API"],
    summary:
      "Ekonnect is a mobile emergency response application that lets users raise an alert, share their live location and reach responders and trusted contacts in seconds.",
    problem:
      "In an emergency, every second counts, but many people don't know who to call, can't describe exactly where they are, or lose time trying to contact several people one at a time. Responders often get incomplete information, which slows them down.",
    solution:
      "I designed and built a cross-platform mobile app that reduces raising an alert to a single action. Ekonnect captures the user's location automatically, notifies emergency contacts and responders together, and gives responders the context they need to act quickly.",
    features: [
      {
        title: "One-tap SOS",
        description: "A large, easy-to-reach panic button that sends an alert immediately, even under stress.",
      },
      {
        title: "Live location sharing",
        description: "Automatically attaches GPS coordinates and a map link so responders know exactly where to go.",
      },
      {
        title: "Emergency contacts",
        description: "Users add trusted contacts who are notified together the moment an alert is raised.",
      },
      {
        title: "Emergency categories",
        description: "Medical, fire, security and accident categories route the alert to the right kind of help.",
      },
      {
        title: "Nearby services",
        description: "Shows nearby hospitals, police stations and other emergency services on a map.",
      },
      {
        title: "Alert history",
        description: "Keeps a log of alerts and their status so follow-ups are simple.",
      },
    ],
    process: [
      {
        title: "Research",
        description: "Mapped out how people currently seek help in emergencies and where delays happen.",
      },
      {
        title: "Design",
        description: "Designed a high-contrast, low-friction UI with as few steps as possible between opening the app and raising an alert.",
      },
      {
        title: "Build",
        description: "Built the app in Flutter for Android and iOS, with real-time data sync and location services.",
      },
      {
        title: "Test & iterate",
        description: "Tested the alert flow repeatedly with users and improved speed, clarity and reliability.",
      },
    ],
    challenges: [
      "Getting a reliable location quickly, including when GPS signal is weak.",
      "Designing a UI that stays usable when someone is panicking.",
      "Delivering notifications reliably and in real time to several recipients at once.",
    ],
    outcomes: [
      "A working cross-platform emergency app that sends an alert with a single tap.",
      "A deeper understanding of real-time systems, location services and designing for users under stress.",
    ],
    gradient: "from-rose-500 via-orange-500 to-amber-400",
  },
  {
    slug: "online-project-proposal",
    title: "Online Project Proposal",
    tagline: "A platform for submitting, reviewing and approving project proposals.",
    category: "Web Platform",
    role: "Full-stack Developer",
    stack: ["React", "Python", "REST API", "SQL Database"],
    summary:
      "Online Project Proposal is a web platform that moves the whole proposal process online, from submission and reviewer assignment to feedback, scoring and approval.",
    problem:
      "Submitting proposals on paper or by email is slow and hard to track. Documents get lost, reviewers struggle to keep up, feedback is scattered and applicants can't tell where their proposal stands.",
    solution:
      "I built a role-based web platform where applicants submit proposals, administrators assign reviewers and reviewers score and comment in one place. Everyone can see the status of a proposal at any time.",
    features: [
      {
        title: "Role-based access",
        description: "Separate dashboards for applicants, reviewers and administrators.",
      },
      {
        title: "Proposal submission",
        description: "Structured forms and document uploads keep submissions complete and consistent.",
      },
      {
        title: "Reviewer assignment",
        description: "Administrators assign proposals to reviewers and track their workload.",
      },
      {
        title: "Scoring & feedback",
        description: "Reviewers score proposals against criteria and leave comments for applicants.",
      },
      {
        title: "Status tracking",
        description: "Clear stages (submitted, under review, revisions requested, approved) for every proposal.",
      },
      {
        title: "Notifications",
        description: "Applicants and reviewers are told when a proposal's status changes.",
      },
    ],
    process: [
      {
        title: "Requirements",
        description: "Worked out the workflow and permissions with the people who submit and review proposals.",
      },
      {
        title: "Data modelling",
        description: "Designed the database for users, roles, proposals, reviews and statuses.",
      },
      {
        title: "Build",
        description: "Built a React frontend backed by a Python REST API.",
      },
      {
        title: "Test & deploy",
        description: "Tested each role's workflow from start to finish and refined the UX before launch.",
      },
    ],
    challenges: [
      "Modelling permissions so each role sees and does only what it should.",
      "Handling document uploads securely and reliably.",
      "Keeping the review workflow simple while still supporting revisions.",
    ],
    outcomes: [
      "Proposal handling moved from paper and email to a single trackable system.",
      "Applicants get transparent status updates and reviewers have a clear, organised queue.",
    ],
    gradient: "from-indigo-500 via-violet-500 to-fuchsia-500",
  },
  {
    slug: "mundika-high-school",
    title: "Mundika High School Website",
    tagline: "A modern, informative website for Mundika High School.",
    category: "Website",
    role: "Web Developer",
    stack: ["React", "JavaScript", "HTML & CSS", "Responsive Design"],
    summary:
      "A responsive website for Mundika High School that gives parents, students, alumni and the community one place to learn about the school.",
    problem:
      "The school had no good online presence. Parents and prospective students struggled to find basic information such as admissions, news, academics and contact details.",
    solution:
      "I designed and developed a clean, mobile-first website that presents the school's identity, academics, admissions information and news in an organised, accessible way.",
    features: [
      {
        title: "School profile",
        description: "History, mission, vision, values and leadership.",
      },
      {
        title: "Academics & admissions",
        description: "Clear information about departments, curriculum and how to join the school.",
      },
      {
        title: "News & events",
        description: "Keeps the community up to date with school activities and announcements.",
      },
      {
        title: "Gallery",
        description: "Photos of school life, sports, clubs and events.",
      },
      {
        title: "Contact & location",
        description: "Easy-to-find contact details and a map.",
      },
      {
        title: "Mobile-first",
        description: "Works well on the low-cost smartphones most parents use.",
      },
    ],
    process: [
      {
        title: "Discovery",
        description: "Met with the school to understand its audience and what it wanted to communicate.",
      },
      {
        title: "Information architecture",
        description: "Organised the content so key information is never more than a click away.",
      },
      {
        title: "Design & build",
        description: "Built a responsive, fast-loading site using the school's identity and colours.",
      },
      {
        title: "Launch",
        description: "Deployed the site and handed it over with guidance on keeping content up to date.",
      },
    ],
    challenges: [
      "Collecting and organising content from many different school stakeholders.",
      "Keeping the site fast on slow mobile connections.",
    ],
    outcomes: [
      "The school now has a professional online presence that reflects its identity.",
      "Parents and prospective students can find key information easily.",
    ],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  },
  {
    slug: "tovutisha",
    title: "Tovutisha Project Website",
    tagline: "Affordable websites for public schools: a Masinde Muliro University × Konza Technopolis partnership.",
    category: "Website",
    role: "Web Developer",
    stack: ["React", "JavaScript", "HTML & CSS", "Responsive Design"],
    summary:
      "Tovutisha is a project run jointly by Masinde Muliro University of Science and Technology and Konza Technopolis to give public schools affordable websites. I built the website that presents the project, its goals and its activities.",
    problem:
      "A partnership between a university and a national technology hub needs a credible public home where stakeholders, partners and beneficiaries can learn what the project does and follow its progress.",
    solution:
      "I developed a modern, responsive website that tells the Tovutisha story, presents its goals and partners, and shares updates and opportunities with the public.",
    features: [
      {
        title: "Project story",
        description: "Explains the project's mission, objectives and the MMUST–Konza partnership.",
      },
      {
        title: "Partners",
        description: "Shows the partner institutions and the role each one plays.",
      },
      {
        title: "Programmes & activities",
        description: "Highlights the project's initiatives and milestones.",
      },
      {
        title: "News & updates",
        description: "Keeps stakeholders informed about progress and events.",
      },
      {
        title: "Contact & engagement",
        description: "Lets partners, beneficiaries and the public get in touch.",
      },
      {
        title: "Responsive & accessible",
        description: "Works well on any device and screen size.",
      },
    ],
    process: [
      {
        title: "Stakeholder alignment",
        description: "Agreed on messaging and goals with the project teams at both institutions.",
      },
      {
        title: "Content structure",
        description: "Structured the site around the project's story, partners and activities.",
      },
      {
        title: "Design & build",
        description: "Built a clean, professional site in keeping with both partners' brands.",
      },
      {
        title: "Delivery",
        description: "Launched the site and supported content updates.",
      },
    ],
    challenges: [
      "Balancing the brand and communication needs of two institutions.",
      "Presenting technical project information in a way the general public can follow.",
    ],
    outcomes: [
      "Tovutisha has a professional public website that strengthens its visibility and credibility.",
      "Partners and the public have one clear place for project information.",
    ],
    gradient: "from-sky-500 via-blue-600 to-indigo-600",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

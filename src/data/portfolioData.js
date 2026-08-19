export const personalInfo = {
  name: "Vaibhav Jaiswal",
  title: "Full Stack Developer (MERN Stack)",
  subtitle: "B.Tech CSE Graduate | UIET Kanpur",
  tagline: "Specialized in building scalable web applications with React.js, Node.js, Express.js, MongoDB & modern JavaScript.",
  email: "vaibhavjaiswal2782002@gmail.com",
  phone: "+91-8528567338",
  location: "Kanpur, Uttar Pradesh, India",
  github: "https://github.com/Vaibhav-1227",
  linkedin: "https://linkedin.com/in/vaibhav-jaiswal-627316150/",
  twitter: null,
  resumeLink: "#",
  status: "Available for Roles",
  stats: [
    { label: "Projects Built", value: "7+" },
    { label: "DSA Solved", value: "500+" },
    { label: "B.Tech CGPA", value: "8.3" },
    { label: "College Track", value: "UIET Kanpur" }
  ]
};

export const aboutMe = {
  bio: `I am a B.Tech graduate in Computer Science & Engineering with a specialization in Artificial Intelligence from UIET Kanpur. I have strong expertise in MERN Stack Development (MongoDB, Express.js, React.js, Node.js) and experience building responsive, user-centric web applications, RESTful APIs, and scalable database solutions. I also have a strong foundation in Data Structures and Algorithms through competitive programming and hands-on project development.`,

  highlights: [
    "🎓 B.Tech CSE Graduate — UIET Kanpur (CGPA: 8.3)",
    "💻 Full Stack Developer: React.js, Node.js, Express.js & MongoDB",
    "💡 500+ DSA Problems Solved on LeetCode, HackerRank & CodeChef",
    "⭐ 2-Star CodeChef & 4-Star HackerRank",
    "🏆 Qualified Level 1 — Flipkart GRiD 6.0",
    "📜 Research Author — ICSCIS 2026 Conference"
  ]
};

export const skills = [
  // Languages
  { name: "JavaScript (ES6+)", level: 92, category: "Languages", icon: "⚡" },
  { name: "C++", level: 82, category: "Languages", icon: "⚙️" },
  { name: "HTML5 & CSS3", level: 95, category: "Languages", icon: "🎨" },
  { name: "SQL", level: 84, category: "Languages", icon: "🗄️" },

  // Frameworks & Web Dev
  { name: "React.js", level: 90, category: "Frameworks & Web Dev", icon: "⚛️" },
  { name: "Node.js", level: 86, category: "Frameworks & Web Dev", icon: "🟢" },
  { name: "Express.js", level: 85, category: "Frameworks & Web Dev", icon: "🚀" },
  { name: "REST APIs & JWT", level: 90, category: "Frameworks & Web Dev", icon: "🔒" },

  // Developer Tools & Version Control
  { name: "Git & GitHub", level: 88, category: "Developer Tools", icon: "📦" },
  { name: "VS Code", level: 90, category: "Developer Tools", icon: "💻" },
  { name: "Postman API", level: 85, category: "Developer Tools", icon: "📬" },

  // Databases & Storage
  { name: "MongoDB", level: 88, category: "Databases", icon: "🍃" },
  { name: "MySQL", level: 82, category: "Databases", icon: "🐬" },
  { name: "SQLite", level: 80, category: "Databases", icon: "💾" }
];

export const projects = [
  {
    id: "resume-pro",
    title: "RESUME-PRO — AI Interview & Resume Platform",
    description: "An AI-powered full-stack interview platform that analyzes resumes and job descriptions to generate personalized interview reports, candidate scores, technical/behavioral questions, and skill-gap insights.",
    category: "Full Stack MERN",
    tags: ["React.js", "Node.js", "Express", "JavaScript", "Tailwind/CSS", "REST API"],
    github: "https://github.com/Vaibhav-1227/RESUME-PRO",
    live: "https://resume-pro-ten.vercel.app",
    featured: true,
    emoji: "📄",
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker System",
    description: "Full-stack MERN financial application for managing personal income & expenditures. Features JWT secure authentication, full CRUD transaction histories, real-time balance analytics, and responsive dashboards.",
    category: "Full Stack MERN",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth", "REST API", "JavaScript"],
    github: "https://github.com/Vaibhav-1227/expense-tracker-system",
    live: "https://expense-tracker-system-one.vercel.app/",
    featured: true,
    emoji: "💰",
    color: "from-emerald-500 to-teal-600"
  },
  {
    id: "taskflow",
    title: "TaskFlow — Smart Workflow Manager",
    description: "A modern task management and workflow organization app designed for seamless task tracking, progress filtering, priority management, and clean user experience.",
    category: "Full Stack MERN",
    tags: ["React.js", "Node.js", "JavaScript", "Workflow UI", "REST API", "CSS3"],
    github: "https://github.com/Vaibhav-1227/taskflow",
    live: "https://taskflow-murex-alpha.vercel.app",
    featured: true,
    emoji: "📋",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: "cinematch",
    title: "CineMatch — Major Recommendation Project",
    description: "College Major Project: A movie recommendation platform featuring user watchlists, mood selection, OTP authentication, and interactive recommendation dashboard.",
    category: "College Major Project",
    tags: ["Group Major Project", "Movie Recommender", "User Management", "SQLite", "Interactive Dashboard"],
    github: "https://github.com/Vaibhav-1227/Movie-Reccomendation-System",
    live: "https://movie-reccomendation-system-vpuodd7u8rthgkrvmwnt9t.streamlit.app/",
    featured: true,
    emoji: "🎬",
    color: "from-purple-500 to-pink-600"
  },
  {
    id: "echowave",
    title: "EchoWave — Wood Products Brand Landing Page",
    description: "High-conversion, sleek brand showcase featuring interactive product sliders, category navigation, responsive layout grids, and modern visual UI aesthetics.",
    category: "Frontend",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI/UX"],
    github: "https://github.com/Vaibhav-1227/echowave",
    live: "https://stirring-malasada-8ed3f5.netlify.app/",
    featured: false,
    emoji: "🪵",
    color: "from-amber-500 to-orange-600"
  },
  {
    id: "tic-tac-app",
    title: "Tic-Tac App — Interactive Game",
    description: "Interactive single/multi-player Tic-Tac-Toe web app with smooth winning state animations, score tracking, dynamic game resets, and mobile responsive design.",
    category: "Frontend",
    tags: ["JavaScript", "HTML5", "CSS3", "DOM Manipulation", "Game Logic"],
    github: "https://github.com/Vaibhav-1227/TIC-TAC-APP",
    live: "https://6a01d47c2fe90b1e8fd05968--tictooo.netlify.app/",
    featured: false,
    emoji: "🎮",
    color: "from-pink-500 to-rose-600"
  },
  {
    id: "spotify",
    title: "Spotify Pocket Songs — Music Web App",
    description: "Web audio player interface inspired by Spotify, featuring music playback controls, playlist selection, track navigation, and custom CSS audio styling.",
    category: "Frontend",
    tags: ["JavaScript", "HTML5", "CSS3", "Web Audio", "Frontend UI"],
    github: "https://github.com/Vaibhav-1227/spotify",
    live: null,
    featured: false,
    emoji: "🎵",
    color: "from-green-500 to-emerald-600"
  }
];

export const experience = [
  {
    company: "ICSCIS 2026 — International Conference",
    role: "Research Paper Author & Presenter",
    duration: "2026",
    location: "Hybrid Mode",
    type: "Publication & Presentation",
    description: [
      "Co-authored research paper on movie recommendation architectures.",
      "Presented research findings at International Conference on Sustainable Computing & Intelligent Systems (ICSCIS 2026)."
    ]
  },
  {
    company: "Flipkart GRiD 6.0",
    role: "Qualified Level 1 — Software Track",
    duration: "2024",
    location: "National Challenge",
    type: "Hackathon / Competition",
    description: [
      "Qualified Level 1 of Flipkart GRiD 6.0 Software Development challenge among thousands of participating engineering teams.",
      "Solved complex data structures, algorithmic challenges, and system architecture problems."
    ]
  },
  {
    company: "Self-Directed Developer & Competitive Programmer",
    role: "Full Stack MERN Developer",
    duration: "2022 – Present",
    location: "Kanpur, UP",
    type: "Projects & DSA",
    description: [
      "Solved 500+ Data Structures & Algorithms problems across LeetCode, CodeChef, and HackerRank.",
      "Engineered multiple full-stack React/MERN applications end-to-end.",
      "Proficient in writing clean JavaScript code, REST API integration, and MongoDB database design."
    ]
  }
];

export const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "UIET Kanpur (University Institute of Engineering and Technology)",
    duration: "2022 – 2026",
    grade: "CGPA: 8.34 / 10",
    highlights: ["Focus: Full Stack Web Development, DSA, DBMS, Operating Systems, Networking"]
  }
];

export const certifications = [
  "Research Paper Presented — ICSCIS 2026",
  "Flipkart GRiD 6.0 Level 1 Qualified — Software Track",
  "500+ Solved DSA Badges — LeetCode & HackerRank",
  "Full Stack Web Development (MERN Stack) Specialization"
];

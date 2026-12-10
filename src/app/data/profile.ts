// Content for the landing page. Keep in sync with the chatbot answers in src/app/api/chat/route.ts.

export const links = {
  email: "vivekc.mec@gmail.com",
  github: "https://github.com/Vivekc815",
  linkedin: "https://www.linkedin.com/in/vivek-c-465473185/",
  resume: "/Vivek_Chenganassery_Resume.pdf",
  independentStudyRepo: "https://github.com/Vivekc815/independent-study",
};

export const hero = {
  name: "Vivek Chenganassery",
  title: "Software Engineer · MS Computer Science, University of Florida",
  summary:
    "I build distributed systems, backend services, and AI tooling. Former Software Developer at Bosch (3 years), now a Graduate Research Assistant in UF's SCAN Lab and doing an Independent Study with Dr. Kang.",
  availability: "Open to Summer 2027 internships & full-time roles (graduating May 2027)",
  highlights: [
    { value: "3 yrs", label: "Software Developer at Bosch" },
    { value: "180K", label: "req/sec from my C++ load balancer" },
    { value: "100%", label: "agreement with human reference in my AI dataset pipeline" },
  ],
};

export type Role = {
  title: string;
  org: string;
  place: string;
  dates: string;
  tags: string[];
  bullets: string[];
  badge?: string;
};

export const experience: Role[] = [
  {
    title: "Graduate Research Assistant",
    org: "SCAN Lab, University of Florida",
    place: "Gainesville, FL",
    dates: "Fall 2026",
    tags: ["Figma", "Instructional Design", "Video Production"],
    bullets: [
      "Designed an interactive training website and video for the lab's Sigray X-ray machine in Figma, with four modules: Machine Tour, X-ray Capabilities (CT vs CL), Software & Automation, and Imaging Setup",
      "Iterated on the prototype with faculty feedback; approved to be built as a static site for internal lab training",
      "Helped run and organize the Sigray training recording sessions and produced demo videos",
    ],
  },
  {
    title: "Software Developer",
    org: "Bosch",
    place: "Coimbatore, India",
    dates: "Aug 2022 – May 2025",
    tags: ["C++", "Python", "FastAPI", "LLM Agents", "CI/CD"],
    bullets: [
      "Designed and deployed a FastAPI microservice that resolves conflicts across concurrent multi-version configurations, cutting manual merge work by 80%",
      "Engineered a DAG-based execution scheduler in C++ for 30+ concurrent modules using topological sorting, reducing scheduling failures to 0%",
      "Built an LLM-driven triage agent that analyzes CI failure clusters and creates tickets through internal APIs with function calling, cutting escalation time by 20%",
      "Modernized legacy C++ modules with model-based code generation and more unit tests, reducing deployment effort by 25%",
      "Led incident response for cloud-hosted VW integrations, maintaining 99.9% uptime and reducing recurring outages by 25%",
    ],
  },
];

export const independentStudy = {
  title: "Independent Study with Dr. Kang",
  org: "University of Florida",
  dates: "Fall 2026",
  items: [
    {
      name: "Human-in-the-Loop Training Dataset Pipeline",
      tags: ["Whisper", "Speaker Diarization", "LLM Verification"],
      text: "Turned multi-device audio of hands-on training sessions into a structured dataset for VLM/VLA research. Benchmarked 4 speech-to-text models (Whisper large-v3 best, WER 0.112) and routed low-confidence segments to human review, reaching 100% agreement with a manual reference.",
    },
    {
      name: "Tobii Pro Eye-Tracking",
      tags: ["Tobii Pro Lab", "Glasses 3", "AOI Metrics"],
      text: "Completed the full Pro Lab workflow: fixation filtering, gaze mapping, heatmaps, gaze plots and AOI metrics. Proposed using SAM 3 on each frame to label what a person is looking at.",
    },
    {
      name: "Computer Vision & VLM Exploration",
      tags: ["SAM 3", "Qwen2.5-VL", "Molmo", "Florence-2"],
      text: "Studied Meta's SAM 3 for text-prompted segmentation and tracking, and shortlisted VLMs for scene understanding with a common test plan.",
    },
    {
      name: "Lab Data-Collection Support",
      tags: ["Eye-tracking glasses", "DSLR", "GoPro", "Audio"],
      text: "Learned the multi-device recording setup for humanoid-robot datasets and trained other students to run sessions on their own.",
    },
  ],
};

export const volunteerResearch: Role = {
  title: "Physical AI Project (Robotics)",
  org: "AIIRI Lab, University of Florida",
  place: "Gainesville, FL",
  dates: "2026",
  badge: "Volunteer",
  tags: ["C++", "ZMQ", "Unix Sockets", "Real Hardware"],
  bullets: [
    "Built and fully tested Module 3 (Local Storage) in C++: ZMQ session control, dual-trigger fsync durability, and 1Hz telemetry",
    "Merged Module 1's integration branch and tested it on real lab hardware, debugging a Unix-socket permissions issue",
  ],
};

export type Project = {
  name: string;
  tags: string[];
  text: string;
  metric?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "TCP Load Balancer (L4)",
    tags: ["C++", "epoll", "Linux Networking"],
    metric: "180K req/sec · p99 4.2ms at 50K connections",
    text: "Async L4 load balancer with round-robin, least-connections and consistent hashing across 5 backends, benchmarked with wrk.",
  },
  {
    name: "Dynamic Pricing Engine",
    tags: ["FastAPI", "Kafka", "Redis", "XGBoost", "Kubernetes"],
    metric: "414 req/sec · 3ms median latency",
    text: "Real-time pricing with XGBoost surge predictions; reads and writes decoupled with Redis and Kafka, autoscaled on EKS with sub-5ms latency at 2x traffic.",
  },
  {
    name: "Log Intelligence Framework",
    tags: ["Sentence Transformers", "K-Means", "MCP"],
    metric: "2x root-cause accuracy · ~7x fewer tokens vs RAG",
    text: "Narrows a 6.8M-row log corpus to ~40 high-signal candidates per query with embeddings, clustering and an MCP orchestrator, reducing LLM hallucination.",
  },
  {
    name: "Talk2DB",
    tags: ["Next.js", "TypeScript", "OpenAI"],
    text: "Converts natural-language questions into SQL queries instantly, with a responsive animated UI.",
    demo: "https://talk2-db-vivek-s-projects-944930d9.vercel.app/",
  },
  {
    name: "Tweet Sentiment Analyzer",
    tags: ["Next.js", "FastAPI", "scikit-learn"],
    text: "Full-stack ML web app with a custom sentiment model; Python backend on Railway, React frontend on Vercel.",
    demo: "https://twitter-sentimental-beta.vercel.app/",
  },
  {
    name: "AI Portfolio (this site)",
    tags: ["Next.js", "OpenAI", "Tailwind"],
    text: "Portfolio with an AI assistant that answers questions about my work, grounded in my profile.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C++", "Java", "TypeScript", "JavaScript", "C", "SQL"] },
  { group: "Backend & Systems", items: ["FastAPI", "Node.js", "Spring Boot", "Kafka", "Redis", "Elasticsearch", "React", "Next.js"] },
  { group: "Infrastructure", items: ["Linux", "Docker", "Kubernetes", "AWS", "Jenkins", "CI/CD", "PostgreSQL", "MongoDB"] },
  { group: "AI / ML", items: ["LLM Agents", "MCP", "RAG", "Whisper", "SAM 3", "VLMs", "XGBoost", "scikit-learn"] },
];

export const education = [
  {
    school: "University of Florida",
    degree: "MS in Computer Science",
    dates: "Aug 2025 – May 2027",
    detail: "Machine Learning, Distributed Systems, Data Engineering, Advanced Data Structures",
  },
  {
    school: "Government Model Engineering College (APJ Abdul Kalam Kerala Technological University)",
    degree: "B.Tech in Electronics and Communication Engineering",
    dates: "2018 – 2022",
    detail: "",
  },
];

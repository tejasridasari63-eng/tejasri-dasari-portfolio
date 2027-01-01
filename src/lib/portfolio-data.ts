

import agroloop from "@/assets/agroloop.jpg";
import insightflow from "@/assets/insightflow.jpg";
import village from "@/assets/village.jpg";
import profilePhoto from "@/assets/profile-photo.webp.jpeg";

export const profile = {
  name: "Dasari Teja Sri",
  initials: "TS",
  title: "Aspiring Software Engineer | AI & ML Enthusiast",
  tagline: "Turning Ideas Into Intelligent Solutions Through Code.",
  intro:
    "I'm a Computer Science Engineering student passionate about software development, artificial intelligence and solving real-world problems. I enjoy learning new technologies and building meaningful applications.",
  interests: [
    "Software Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
  ],
  email: "tejasridasari63@gmail.com",
  phone: "+91 8688151662",
  phoneHref: "tel:+918688151662",
  location: "Tanuku, Andhra Pradesh, India",
  linkedin: "https://www.linkedin.com/in/tejasri-dasari-a653a1321",
  github: "https://github.com/tejasridasari63-eng",
  resumeUrl: "/resume.pdf",
  photoUrl: profilePhoto,
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutParagraphs = [
  "I'm Dasari Teja Sri, a Computer Science and Engineering student at Swarnandhra College of Engineering and Technology. I have a strong academic background and a growing interest in software engineering, artificial intelligence, machine learning and data science.",
  "I enjoy exploring new technologies, developing practical applications and understanding how technology can solve real-world problems.",
  "Through academic projects, internships and technical workshops, I have gained practical exposure to programming, web development, NLP and machine learning.",
  "I'm always eager to learn, improve my technical abilities and explore opportunities to contribute to innovative software solutions.",
];

export const education = [
  {
    kind: "degree" as const,
    title: "B.Tech – Computer Science and Engineering",
    institution: "Swarnandhra College of Engineering and Technology, Narsapur",
    period: "2023 – 2027",
    scoreLabel: "CGPA",
    score: "9.28/10",
  },
  {
    kind: "college" as const,
    title: "Intermediate – MPC",
    institution: "Narayana Junior College",
    period: "2021 – 2023",
    scoreLabel: "Percentage",
    score: "95.8%",
  },
  {
    kind: "school" as const,
    title: "SSC",
    institution: "Adarsha High School",
    period: "2021",
    scoreLabel: "Percentage",
    score: "100%",
  },
];

export type Project = {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "insightflow",
    number: "01",
    name: "InsightFlow",
    subtitle: "Intelligent Customer Feedback & Complaint Analysis System",
    description:
      "Developed an NLP-based application to analyze customer feedback through sentiment analysis, banking intent classification and automated topic discovery.",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "NLP",
      "TF-IDF",
      "LSTM",
      "NMF",
      "Streamlit",
    ],
    features: [
      "Sentiment analysis using Logistic Regression and LSTM models.",
      "Banking intent classification with 77 classes.",
      "Automated topic discovery using NMF.",
      "Interactive Streamlit dashboard.",
      "Displays sentiment predictions, intent classification, confidence scores and discovered feedback topics.",
    ],
    metrics: [
      { label: "Banking intent classification accuracy", value: "85.94%" },
      { label: "Logistic Regression sentiment accuracy", value: "78.78%" },
      { label: "LSTM sentiment accuracy", value: "74.61%" },
    ],
    image: insightflow,
    imageAlt:
      "Illustration of a feedback analysis dashboard with sentiment charts and topic clusters",
    featured: true,
  },
  {
    id: "agroloop",
    number: "02",
    name: "AgroLoop",
    subtitle: "Agricultural Waste Management Platform",
    description:
      "Developed a web platform to support agricultural waste management and promote the reuse of agricultural resources.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "REST APIs",
      "Mongoose",
    ],
    features: [
      "Web-based platform for agricultural waste management.",
      "React-based frontend.",
      "Node.js and Express.js backend.",
      "REST API integration.",
      "MongoDB Atlas database operations using Mongoose.",
    ],
    image: agroloop,
    imageAlt: "Illustration of crops forming a recycling loop above a glowing field",
  },
  {
    id: "village-directory",
    number: "03",
    name: "The Village Directory",
    subtitle: "Rural Village Web Application",
    description:
      "Developed a web application to present village-related information in an organized and accessible way.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Organized presentation of village-related information.",
      "Simple and accessible user interface.",
      "Frontend development using HTML, CSS and JavaScript.",
    ],
    image: village,
    imageAlt: "Illustration of a web application window showing a village map and listings",
  },
];

export const internships = [
  {
    role: "Short-Term Internship – Data Science",
    organization: "APP Genesis Soft Solutions Private Limited",
    period: "May – July 2026" as string | null,
    kind: "data" as const,
    points: [
      "Gained practical exposure to Data Science concepts.",
      "Learned data analysis techniques.",
      "Gained exposure to basic Machine Learning techniques.",
    ],
    tags: ["Data Science", "Data Analysis", "Machine Learning"],
  },
  {
    role: "Short-Term Internship – AWS with AI",
    organization: "APP Genesis Soft Solutions Private Limited",
    period: null as string | null,
    kind: "cloud" as const,
    points: [
      "Gained practical exposure to AWS Cloud services.",
      "Explored Artificial Intelligence concepts through learning.",
    ],
    tags: ["AWS Cloud", "Artificial Intelligence"],
  },
];

export const certification = {
  name: "ServiceNow Certified Implementation Specialist – Data Foundations (CMDB and CSDM)",
  issuer: "ServiceNow",
  date: "August 2026",
  url: null as string | null,
};

export const achievements = [
  {
    kind: "hackathon" as const,
    title: "Agnite-2.0 Hackathon",
    text: "Participated in Agnite-2.0, a 24-hour hackathon, and developed a solution using Streamlit.",
  },
  {
    kind: "academic" as const,
    title: "Academic Excellence",
    text: "Maintained an academic CGPA of 9.28/10.",
  },
  {
    kind: "workshop" as const,
    title: "Technical Workshops",
    text: "Participated in Generative AI and Deep Learning workshops.",
  },
];

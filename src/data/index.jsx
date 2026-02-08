import { Github, Linkedin, Mail, Phone, ExternalLink, Code2, Database, Layout, Server, Terminal, Figma } from "lucide-react";

export const personalDetails = {
    name: "Sangeetha Lakshmi",
    role: "Full Stack Developer",
    tagline: "Building scalable web applications with modern technologies.",
    email: "sangeethalachu0@gmail.com",
    phone: "8590717657",
    location: "Kerala, India",
    social: [
        {
            name: "GitHub",
            url: "https://github.com/sangeetha-lakshmi",
            icon: Github,
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/sangeetha-lakshmi",
            icon: Linkedin,
        },
    ],
};

export const aboutMe = {
    summary: `Aspiring web developer with a strong interest in building responsive and scalable web applications using frontend and backend technologies. Experienced in working with databases, APIs, and basic deployment. Familiar with UI/UX principles, collaborative projects, and problem-solving approaches. Motivated to learn modern web technologies and contribute effectively to real-world development teams.`,
    education: [
        {
            degree: "B.Tech Computer Science & Engineering",
            institution: "Achariya College of Engineering Technology",
            year: "2022 - Present",
            grade: "CGPA: 8.0 / 10",
        },
        {
            degree: "Higher Secondary Certificate (XII)",
            institution: "Basel Evangelical Mission Parsi Higher Secondary School",
            year: "2021 - 2022",
            grade: "81%",
        },
        {
            degree: "SSLC (X)",
            institution: "Sacred Heart GHSS, Thalassery",
            year: "2020",
            grade: "96%",
        },
    ],
};

export const skills = [
    {
        category: "Languages",
        items: ["JavaScript", "Java", "Python", "SQL"],
        icon: Code2, // Using Lucide icon component reference
    },
    {
        category: "Frontend",
        items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
        icon: Layout,
    },
    {
        category: "Backend",
        items: ["Node.js", "Express.js"],
        icon: Server,
    },
    {
        category: "Databases",
        items: ["PostgreSQL", "MongoDB", "NeonDB"],
        icon: Database,
    },
    {
        category: "Tools",
        items: ["Git", "VS Code", "Postman", "Figma", "Vercel", "Netlify"],
        icon: Terminal,
    },
];

export const projects = [
    {
        title: "Smart Diet Planner",
        description: "React-based web application to generate personalized weekly diet plans based on user metrics. Features calorie calculations, meal planning, and grocery lists.",
        tech: ["React 19", "Vite", "Tailwind CSS"],
        github: "https://github.com/sangeetha-lakshmi", // Placeholder if specific link not provided
        link: "https://portfolio-sangeethalakshmi.netlify.app/", // Using portfolio link as placeholder or main link
    },
    {
        title: "CareNest",
        description: "Hospital management system frontend featuring workflow-based UI screens for patient management and appointments.",
        tech: ["React", "CSS"],
        github: "https://github.com/sangeetha-lakshmi",
    },
    {
        title: "Bookitas",
        description: "Online book rental platform frontend with booking flows and form handling.",
        tech: ["React", "UI/UX"],
        github: "https://github.com/sangeetha-lakshmi",
    },
    {
        title: "Spotify Clone",
        description: "Frontend replica of Spotify's core features, focusing on component architecture and responsive design.",
        tech: ["React", "Tailwind CSS"],
        github: "https://github.com/sangeetha-lakshmi",
    },
    {
        title: "Calculator Web App",
        description: "Responsive calculator with arithmetic operations and clean UI.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/sangeetha-lakshmi",
    },
];

export const services = [
    {
        title: "Frontend Development",
        description: "Building responsive and interactive user interfaces using React and modern CSS frameworks.",
        icon: Layout,
    },
    {
        title: "Backend Integration",
        description: "Connecting frontends to backend services, APIs, and databases.",
        icon: Server,
    },
    {
        title: "UI/UX Design",
        description: "Designing intuitive and aesthetic interfaces using Figma.",
        icon: Figma,
    },
];

export const contact = {
    email: "sangeethalachu0@gmail.com",
    phone: "8590717657",
    address: "Kerala, India"
}

import { Github, Linkedin, Mail, Phone, ExternalLink, Code2, Database, Layout, Server, Terminal, Figma, Music, Heart, BookOpen, ClipboardList } from "lucide-react";

export const personalDetails = {
    name: "Sangeetha Lakshmi",
    role: "Full Stack Developer | Backend Specialist",
    tagline: "Building scalable backend architectures and robust full-stack systems with a focus on performance and reliability.",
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
    summary: `Dedicated Full-Stack Developer specializing in backend architecture and scalable web systems. With a strong foundation in Node.js, PostgreSQL, and system design, I focus on building efficient APIs, optimizing database performance, and creating seamless end-to-end user experiences. I thrive on solving complex logic puzzles and engineering robust solutions that scale.`,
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
        category: "Backend & Systems",
        items: ["Node.js", "Express.js", "Python", "Java", "System Design"],
        icon: Server,
    },
    {
        category: "Databases & Storage",
        items: ["PostgreSQL", "MongoDB", "NeonDB", "SQL Optimization", "Relational Mapping"],
        icon: Database,
    },
    {
        category: "Frontend Development",
        items: ["React.js", "Vite", "Tailwind CSS", "State Management"],
        icon: Layout,
    },
    {
        category: "Languages",
        items: ["JavaScript (ES6+)", "SQL", "Java Core", "HTML5/CSS3"],
        icon: Code2,
    },
    {
        category: "Tools & DevOps",
        items: ["Git", "Postman", "Vercel", "Netlify", "REST APIs", "VS Code"],
        icon: Terminal,
    },
];

export const projects = [
    {
        title: "Smart Diet Planner Architecture",
        description: {
            problem: "Designing a dynamic meal generator required complex logic for nutritional mapping and grocery aggregation.",
            solution: "Engineered a logic-driven engine that processes user metrics to generate optimized weekly plans and automated grocery lists.",
            result: "A fully functional system that balances performance with complex data handling."
        },
        tech: ["React 19", "Vite", "Tailwind CSS"],
        github: "https://github.com/sangeetha-lakshmi",
        icon: Layout,
    },
    {
        title: "CareNest: Hospital Systems",
        description: {
            problem: "Complex hospital workflows require highly organized data structures and intuitive administration paths.",
            solution: "Developed a management interface focusing on modular component architecture and efficient data flow between patient records and scheduling.",
            result: "Reduced UI complexity and streamlined appointment management for administrators."
        },
        tech: ["React", "CSS Modules", "Context API"],
        github: "https://github.com/sangeetha-lakshmi",
        icon: Heart,
    },
    {
        title: "Bookitas Rental Logic",
        description: {
            problem: "Managing rental states and availability across a digital library requires precise form validation and state tracking.",
            solution: "Implemented robust form handling and rental workflows to manage availability and user interactions seamlessly.",
            result: "A reliable frontend system that ensures data integrity during the booking process."
        },
        tech: ["React", "Formik/Yup", "State Persistence"],
        github: "https://github.com/sangeetha-lakshmi",
        icon: BookOpen,
    },
    {
        title: "Scalable Spotify Replica",
        description: {
            problem: "Replicating a high-performance audio interface requires deep understanding of component hierarchy and asset optimization.",
            solution: "Focused on a modular component architecture and responsive design patterns to mirror high-traffic streaming services.",
            result: "A pixel-perfect, responsive UI that effectively handles nested routing and component reuse."
        },
        tech: ["React", "Tailwind CSS", "Framer Motion"],
        github: "https://github.com/sangeetha-lakshmi",
        icon: Music,
    },
];

export const services = [
    {
        title: "Backend Architecture",
        description: "Designing robust server-side systems, RESTful APIs, and efficient database schemas.",
        icon: Server,
    },
    {
        title: "Full-Stack Development",
        description: "End-to-end application development with a focus on seamless frontend-backend integration.",
        icon: Code2,
    },
    {
        title: "Database Management",
        description: "Expertise in SQL and NoSQL databases, focusing on performance and data integrity.",
        icon: Database,
    },
];

export const contact = {
    email: "sangeethalachu0@gmail.com",
    phone: "8590717657",
    address: "Kerala, India"
}

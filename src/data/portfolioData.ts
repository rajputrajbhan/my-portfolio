import profileImage from "@/assets/profile.png";
import aboutImage from "@/assets/about.jpg";
import project1Image from "@/assets/project1.jpg";
import project2Image from "@/assets/project2.jpg";
import project3Image from "@/assets/project3.jpg";
import { link } from "fs";

export const portfolioData = {
  name: "Rajbhan Singh",
  role: "Full Stack Developer | React, node.js | Building user-friendly web experiences",
  tagline: "Turning ideas into interactive web experiences.",
  profilePhoto: profileImage,
  aboutPhoto: aboutImage,
  bio: [
    "I’m a passionate Full Stack Developer with a focus on creating intuitive and responsive web applications. Skilled in React and Next.js, I enjoy building user-friendly experiences that solve real-world problems",
    "In my free time, I explore new technologies, work on personal projects, and contribute to open-source initiatives. I’m always eager to learn, adapt, and collaborate on innovative ideas.",
    "My goal is to turn complex concepts into seamless, interactive web experiences that delight users."
  ],
  skills: {
    technical: ["JavaScript", "TypeScript", "C++", "React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS", "Shadcn/UI", "Git", "GitHub", "VS Code", "Postman"],
    soft: ["Communication", "Problem-Solving", "Teamwork"]
  },
  projects: [
    {
      title: "AI Website Generator",
      description: "An AI-powered tool to generate websites automatically based on user inputs.",
      tech: ["React", "Next.js", "AI APIs"],
      live: "https://example.com",
      github: "https://github.com/example",
      image: project1Image
    },
    {
      title: "E-commerce Website",
      description: "A full-featured online store with cart, payments, and user authentication.",
      tech: ["React", "Node.js", "MongoDB"],
      live: "https://example.com",
      github: "https://github.com/example",
      image: project2Image
    },
    {
      title: "PDF Tools Website",
      description: "Web app for editing, merging, and converting PDF files.",
      tech: ["React", "PDF.js", "Tailwind CSS"],
      live: "https://example.com",
      github: "https://github.com/example",
      image: project3Image
    }
  ],
  education: "BCA in Web Development Technology",
  experience: [
    "Developed responsive UIs using React and Next.js for personal and academic projects.",
    "Built full-stack applications integrating Node.js and MongoDB.",
    "Focused on creating scalable and maintainable code with best practices."
  ],
  achievements: [
    "web development bootcamp",
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/rajbhansingh/",
    github: "https://github.com/rajputrajbhan",
    twitter: "https://x.com/RajbhanSmart94",

  },
  email: "rajbhansingh044@gmail.com",
  resume: "/src/assets/resumeRB.pdf"
};
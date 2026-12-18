
const mongoose = require("mongoose");
require("dotenv").config();

const Project = require("./models/Project");

const projects = [
    {
        title: "AI Dementia Care & Monitoring System",
        description: "A hackathon project focused on AI-based dementia care and monitoring with routine tracking, mind games and voice assistant features.",
        technologies: ["React", "Node.js", "Express", "MongoDB", "Machine Learning"],
        image: "",
        link: "project-dementia.html"
    },
    {
        title: "AI Image Detection",
        description: "An AI-based image detection project.",
        technologies: ["AI", "Machine Learning"],
        image: "",
        link: "project-image-detection.html"
    },
    {
        title: "UI/UX Design Projects",
        description: "Website redesign, mobile app interface, wireframing and landing page design tasks.",
        technologies: ["Figma", "UI/UX Design", "Prototyping"],
        image: "",
        link: "project-uiux.html"
    }
];

async function addProjects() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Project.deleteMany({});
        await Project.insertMany(projects);

        console.log("Projects added successfully!");

    } catch (error) {
        console.log(error);
    } finally {
        await mongoose.disconnect();
    }
}

addProjects();

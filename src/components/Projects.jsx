<<<<<<< HEAD
import React from "react";
import proj1 from "../assets/proj1.png";
import proj2 from "../assets/proj2.png";
import proj3 from "../assets/proj3.png";
import proj4 from "../assets/proj4.png";
import proj5 from "../assets/proj5.png";
import proj6 from "../assets/proj6.png";

const Projects = () => {
    const projects = [
        {
            id: 1,
            image: proj1,
            title: "E-Commerce Website",
            desc: "A responsive online shopping platform with product listings, shopping cart, and checkout interface built using React and Tailwind CSS.",
            tech: ["React.js", "Tailwind CSS", "JavaScript"],
        },
        {
            id: 2,
            image: proj2,
            title: "Personal Portfolio",
            desc: "A modern portfolio website showcasing my skills, projects, certifications, and experience with smooth animations and responsive design.",
            tech: ["React.js", "Tailwind CSS", "AOS"],
        },
        {
            id: 3,
            image: proj3,
            title: "Student Management System",
            desc: "A web-based application for managing student information, courses, and records with a clean and user-friendly interface.",
            tech: ["React.js", "Node.js", "MongoDB"],
        },
        {
            id: 4,
            image: proj4,
            title: "Task Management App",
            desc: "A productivity application that allows users to create, update, and organize daily tasks with a responsive dashboard.",
            tech: ["React.js", "Firebase", "Tailwind CSS"],
        },
        {
            id: 5,
            image: proj5,
            title: "Weather Forecast App",
            desc: "A weather application that fetches real-time weather information using a public API and displays it in a clean UI.",
            tech: ["React.js", "REST API", "CSS"],
        },
        {
            id: 6,
            image: proj6,
            title: "Movie Search App",
            desc: "A movie discovery application that lets users search for films, view ratings, descriptions, and posters using the TMDB API.",
            tech: ["React.js", "TMDB API", "Tailwind CSS"],
        },
    ];

    return (
        <section className="py-20 bg-[#050816]" id="projects">
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                {/* Heading */}
                <div className="text-center mb-14">
                    <p className="text-primary uppercase tracking-widest text-sm font-semibold">
                        My Recent Work
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
                        Projects
                    </h2>

                    <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Project Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            data-aos="zoom-in"
                            className="group bg-[#111a3e] rounded-2xl overflow-hidden border border-[#1f1641] transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 text-sm mt-3 leading-6">
                                    {project.desc}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-5">
                                    {project.tech.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 text-xs rounded-full bg-[#1f1641] text-primary border border-primary/30"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

=======
import React from "react";
import proj1 from "../assets/proj1.png";
import proj2 from "../assets/proj2.png";
import proj3 from "../assets/proj3.png";
import proj4 from "../assets/proj4.png";
import proj5 from "../assets/proj5.png";
import proj6 from "../assets/proj6.png";

const Projects = () => {
    const projects = [
        {
            id: 1,
            image: proj1,
            title: "E-Commerce Website",
            desc: "A responsive online shopping platform with product listings, shopping cart, and checkout interface built using React and Tailwind CSS.",
            tech: ["React.js", "Tailwind CSS", "JavaScript"],
        },
        {
            id: 2,
            image: proj2,
            title: "Personal Portfolio",
            desc: "A modern portfolio website showcasing my skills, projects, certifications, and experience with smooth animations and responsive design.",
            tech: ["React.js", "Tailwind CSS", "AOS"],
        },
        {
            id: 3,
            image: proj3,
            title: "Student Management System",
            desc: "A web-based application for managing student information, courses, and records with a clean and user-friendly interface.",
            tech: ["React.js", "Node.js", "MongoDB"],
        },
        {
            id: 4,
            image: proj4,
            title: "Task Management App",
            desc: "A productivity application that allows users to create, update, and organize daily tasks with a responsive dashboard.",
            tech: ["React.js", "Firebase", "Tailwind CSS"],
        },
        {
            id: 5,
            image: proj5,
            title: "Weather Forecast App",
            desc: "A weather application that fetches real-time weather information using a public API and displays it in a clean UI.",
            tech: ["React.js", "REST API", "CSS"],
        },
        {
            id: 6,
            image: proj6,
            title: "Movie Search App",
            desc: "A movie discovery application that lets users search for films, view ratings, descriptions, and posters using the TMDB API.",
            tech: ["React.js", "TMDB API", "Tailwind CSS"],
        },
    ];

    return (
        <section className="py-20 bg-[#050816]" id="projects">
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                {/* Heading */}
                <div className="text-center mb-14">
                    <p className="text-primary uppercase tracking-widest text-sm font-semibold">
                        My Recent Work
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
                        Projects
                    </h2>

                    <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Project Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            data-aos="zoom-in"
                            className="group bg-[#111a3e] rounded-2xl overflow-hidden border border-[#1f1641] transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 text-sm mt-3 leading-6">
                                    {project.desc}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-5">
                                    {project.tech.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 text-xs rounded-full bg-[#1f1641] text-primary border border-primary/30"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

>>>>>>> 250e0ee6ac5c83bbf2a70e0a04aa6e73e3addea8
export default Projects;
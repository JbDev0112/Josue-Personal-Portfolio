<<<<<<< HEAD
import React from "react";
import {
    Briefcase,
    Building,
    Calendar,
    Cpu,
    Layers,
    Layout,
    Terminal,
} from "lucide-react";

const Experience = () => {
    // Skill icons mapping
    const iconMap = {
        Layout,
        Terminal,
        Layers,
        Cpu,
    };

    const skills = [
        {
            id: 1,
            name: "HTML & CSS",
            width: "95%",
            icon: "Layout",
        },
        {
            id: 2,
            name: "React.js",
            width: "70%",
            icon: "Layout",
        },
        {
            id: 3,
            name: "JavaScript",
            width: "80%",
            icon: "Terminal",
        },
        {
            id: 4,
            name: "Figma",
            width: "85%",
            icon: "Layers",
        },
        {
            id: 5,
            name: "Tailwind CSS",
            width: "70%",
            icon: "Layout",
        },
        {
            id: 6,
            name: "Problem Solving",
            width: "75%",
            icon: "Cpu",
        },
    ];

    const experience = [
        {
            id: 1,
            role: "Frontend Developer",
            company: "Personal & Academic Projects",
            date: "2024 - Present",
            description:
                "Designed and developed responsive websites using HTML, CSS, JavaScript, React.js, and Tailwind CSS. Built reusable components, improved user experience, and optimized performance for modern web applications.",
        },
        {
            id: 2,
            role: "IT Support Engineer",
            company: "Freelance",
            date: "2025 - Present",
            description:
                "Provided technical support by troubleshooting computer hardware, software, and network issues. Installed operating systems, configured applications, and maintained computer systems for reliable performance.",
        },
        {
            id: 3,
            role: "Media & Camera Operator",
            company: "Freelance",
            date: "2023 - Present",
            description:
                "Operated cameras and multimedia equipment during events, assisted with video production and editing, and ensured high-quality visual content delivery.",
        },
    ];

    return (
        <section
            id="skills"
            className="py-20 text-white bg-[#050816] overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* ================= Skills ================= */}
                    <div data-aos="fade-right">
                        <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-2">
                            Professional Skills
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold mb-10">
                            Technical{" "}
                            <span className="text-primary">Skills</span>
                        </h2>

                        <div className="space-y-8">
                            {skills.map((skill) => {
                                const SkillIcon = iconMap[skill.icon];

                                return (
                                    <div key={skill.id}>
                                        <div className="flex justify-between items-center mb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-[#111a3e] border border-primary/20">
                                                    <SkillIcon
                                                        size={20}
                                                        className="text-primary"
                                                    />
                                                </div>

                                                <span className="font-semibold">
                                                    {skill.name}
                                                </span>
                                            </div>

                                            <span className="text-primary font-bold">
                                                {skill.width}
                                            </span>
                                        </div>

                                        <div className="w-full h-3 rounded-full bg-[#111a3e] overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400 transition-all duration-1000"
                                                style={{
                                                    width: skill.width,
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ================= Experience ================= */}
                    <div data-aos="fade-left">
                        <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-2">
                            Career Journey
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold mb-10">
                            Work{" "}
                            <span className="text-primary">Experience</span>
                        </h2>

                        <div className="space-y-6">
                            {experience.map((exp) => (
                                <div
                                    key={exp.id}
                                    className="group bg-[#111a3e] border border-[#1f1641] rounded-2xl p-6 transition-all duration-300 hover:border-primary hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="p-3 rounded-xl bg-[#050816] border border-primary/20 group-hover:border-primary">
                                                <Briefcase
                                                    className="text-primary"
                                                    size={24}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                                {exp.role}
                                            </h3>

                                            <div className="flex flex-col sm:flex-row gap-3 mt-2 text-sm text-gray-400">
                                                <span className="flex items-center gap-2">
                                                    <Building
                                                        size={15}
                                                        className="text-primary"
                                                    />
                                                    {exp.company}
                                                </span>

                                                <span className="flex items-center gap-2">
                                                    <Calendar
                                                        size={15}
                                                        className="text-primary"
                                                    />
                                                    {exp.date}
                                                </span>
                                            </div>

                                            <p className="mt-4 text-gray-300 leading-7">
                                                {exp.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

=======
import React from "react";
import {
    Briefcase,
    Building,
    Calendar,
    Cpu,
    Layers,
    Layout,
    Terminal,
} from "lucide-react";

const Experience = () => {
    // Skill icons mapping
    const iconMap = {
        Layout,
        Terminal,
        Layers,
        Cpu,
    };

    const skills = [
        {
            id: 1,
            name: "HTML & CSS",
            width: "95%",
            icon: "Layout",
        },
        {
            id: 2,
            name: "React.js",
            width: "70%",
            icon: "Layout",
        },
        {
            id: 3,
            name: "JavaScript",
            width: "80%",
            icon: "Terminal",
        },
        {
            id: 4,
            name: "Figma",
            width: "85%",
            icon: "Layers",
        },
        {
            id: 5,
            name: "Tailwind CSS",
            width: "70%",
            icon: "Layout",
        },
        {
            id: 6,
            name: "Problem Solving",
            width: "75%",
            icon: "Cpu",
        },
    ];

    const experience = [
        {
            id: 1,
            role: "Frontend Developer",
            company: "Personal & Academic Projects",
            date: "2024 - Present",
            description:
                "Designed and developed responsive websites using HTML, CSS, JavaScript, React.js, and Tailwind CSS. Built reusable components, improved user experience, and optimized performance for modern web applications.",
        },
        {
            id: 2,
            role: "IT Support Engineer",
            company: "Freelance",
            date: "2025 - Present",
            description:
                "Provided technical support by troubleshooting computer hardware, software, and network issues. Installed operating systems, configured applications, and maintained computer systems for reliable performance.",
        },
        {
            id: 3,
            role: "Media & Camera Operator",
            company: "Freelance",
            date: "2023 - Present",
            description:
                "Operated cameras and multimedia equipment during events, assisted with video production and editing, and ensured high-quality visual content delivery.",
        },
    ];

    return (
        <section
            id="skills"
            className="py-20 text-white bg-[#050816] overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* ================= Skills ================= */}
                    <div data-aos="fade-right">
                        <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-2">
                            Professional Skills
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold mb-10">
                            Technical{" "}
                            <span className="text-primary">Skills</span>
                        </h2>

                        <div className="space-y-8">
                            {skills.map((skill) => {
                                const SkillIcon = iconMap[skill.icon];

                                return (
                                    <div key={skill.id}>
                                        <div className="flex justify-between items-center mb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-[#111a3e] border border-primary/20">
                                                    <SkillIcon
                                                        size={20}
                                                        className="text-primary"
                                                    />
                                                </div>

                                                <span className="font-semibold">
                                                    {skill.name}
                                                </span>
                                            </div>

                                            <span className="text-primary font-bold">
                                                {skill.width}
                                            </span>
                                        </div>

                                        <div className="w-full h-3 rounded-full bg-[#111a3e] overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400 transition-all duration-1000"
                                                style={{
                                                    width: skill.width,
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ================= Experience ================= */}
                    <div data-aos="fade-left">
                        <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-2">
                            Career Journey
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold mb-10">
                            Work{" "}
                            <span className="text-primary">Experience</span>
                        </h2>

                        <div className="space-y-6">
                            {experience.map((exp) => (
                                <div
                                    key={exp.id}
                                    className="group bg-[#111a3e] border border-[#1f1641] rounded-2xl p-6 transition-all duration-300 hover:border-primary hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="p-3 rounded-xl bg-[#050816] border border-primary/20 group-hover:border-primary">
                                                <Briefcase
                                                    className="text-primary"
                                                    size={24}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                                {exp.role}
                                            </h3>

                                            <div className="flex flex-col sm:flex-row gap-3 mt-2 text-sm text-gray-400">
                                                <span className="flex items-center gap-2">
                                                    <Building
                                                        size={15}
                                                        className="text-primary"
                                                    />
                                                    {exp.company}
                                                </span>

                                                <span className="flex items-center gap-2">
                                                    <Calendar
                                                        size={15}
                                                        className="text-primary"
                                                    />
                                                    {exp.date}
                                                </span>
                                            </div>

                                            <p className="mt-4 text-gray-300 leading-7">
                                                {exp.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

>>>>>>> 250e0ee6ac5c83bbf2a70e0a04aa6e73e3addea8
export default Experience;
<<<<<<< HEAD
import React from "react";
import educ from "../assets/educ.png";
import { GiGraduateCap } from "react-icons/gi";
import { CheckCircle } from "lucide-react";

const Education = () => {
    const educationData = [
        {
            id: 1,
            degree: "Bachelor of Science in Information Technology",
            institution: "Global Reciprocal Colleges",
            duration: "2024 - Present",
            details:
                "I am a 3rd Year BSIT student at Global Reciprocal Colleges (GRC) with a strong interest in Frontend Development and UI/UX Design. I enjoy building responsive, interactive, and visually appealing web applications using modern web technologies while continuously improving my software development skills.",
        },
        {
            id: 2,
            degree: "Advanced Web Development",
            institution: "Global Reciprocal Colleges",
            duration: "2025 - 2026",
            details:
                "Completed coursework in Advanced Web Development, focusing on React, HTML, CSS, JavaScript, responsive design, and modern web application development.",
        },
    ];

    return (
        <section className="text-white py-20 overflow-hidden" id="education">
            <div className="max-w-7xl mx-auto px-6 lg:px-16">

                {/* Heading */}
                <div className="mb-16">
                    <p className="text-primary text-sm uppercase tracking-widest mb-2 font-semibold">
                        Learning Path
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Education
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Left Image */}
                    <div
                        className="w-full lg:w-5/12 flex justify-center lg:justify-start"
                        data-aos="fade-right"
                    >
                        <div className="relative">

                            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-cyan-500 opacity-30"></div>

                            <div className="relative z-10 bg-[#111a3e] rounded-2xl overflow-hidden border border-[#1f1641]">
                                <img
                                    src={educ}
                                    alt="Education"
                                    className="w-72 md:w-96 h-auto object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>

                            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-2xl"></div>

                        </div>
                    </div>

                    {/* Right Content */}
                    <div
                        className="w-full lg:w-7/12 space-y-6"
                        data-aos="fade-left"
                    >
                        {educationData.map((edu) => (
                            <div
                                key={edu.id}
                                className="group p-6 rounded-2xl bg-[#111a3e] border border-[#1f1641] hover:border-primary/50 transition-all duration-300"
                            >
                                <div className="flex items-center gap-4 mb-4">

                                    <div className="p-3 rounded-lg bg-[#050816] border border-primary/20 group-hover:border-primary transition-colors">
                                        <GiGraduateCap
                                            className="text-primary"
                                            size={28}
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                            {edu.degree}
                                        </h3>

                                        <p className="text-gray-400 text-sm">
                                            {edu.institution}
                                        </p>

                                        <p className="text-primary text-sm mt-1">
                                            {edu.duration}
                                        </p>
                                    </div>
                                </div>

                                <p className="text-gray-300 leading-7">
                                    {edu.details}
                                </p>
                                <div className="flex items-center gap-2 text-[10px]
                                uppercase-wider text-primary font-bold">
                                    <CheckCircle size={12} />
                                    Academic Excellence
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

=======
import React from "react";
import educ from "../assets/educ.png";
import { GiGraduateCap } from "react-icons/gi";
import { CheckCircle } from "lucide-react";

const Education = () => {
    const educationData = [
        {
            id: 1,
            degree: "Bachelor of Science in Information Technology",
            institution: "Global Reciprocal Colleges",
            duration: "2024 - Present",
            details:
                "I am a 3rd Year BSIT student at Global Reciprocal Colleges (GRC) with a strong interest in Frontend Development and UI/UX Design. I enjoy building responsive, interactive, and visually appealing web applications using modern web technologies while continuously improving my software development skills.",
        },
        {
            id: 2,
            degree: "Advanced Web Development",
            institution: "Global Reciprocal Colleges",
            duration: "2025 - 2026",
            details:
                "Completed coursework in Advanced Web Development, focusing on React, HTML, CSS, JavaScript, responsive design, and modern web application development.",
        },
    ];

    return (
        <section className="text-white py-20 overflow-hidden" id="education">
            <div className="max-w-7xl mx-auto px-6 lg:px-16">

                {/* Heading */}
                <div className="mb-16">
                    <p className="text-primary text-sm uppercase tracking-widest mb-2 font-semibold">
                        Learning Path
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Education
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Left Image */}
                    <div
                        className="w-full lg:w-5/12 flex justify-center lg:justify-start"
                        data-aos="fade-right"
                    >
                        <div className="relative">

                            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-cyan-500 opacity-30"></div>

                            <div className="relative z-10 bg-[#111a3e] rounded-2xl overflow-hidden border border-[#1f1641]">
                                <img
                                    src={educ}
                                    alt="Education"
                                    className="w-72 md:w-96 h-auto object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>

                            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-2xl"></div>

                        </div>
                    </div>

                    {/* Right Content */}
                    <div
                        className="w-full lg:w-7/12 space-y-6"
                        data-aos="fade-left"
                    >
                        {educationData.map((edu) => (
                            <div
                                key={edu.id}
                                className="group p-6 rounded-2xl bg-[#111a3e] border border-[#1f1641] hover:border-primary/50 transition-all duration-300"
                            >
                                <div className="flex items-center gap-4 mb-4">

                                    <div className="p-3 rounded-lg bg-[#050816] border border-primary/20 group-hover:border-primary transition-colors">
                                        <GiGraduateCap
                                            className="text-primary"
                                            size={28}
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                            {edu.degree}
                                        </h3>

                                        <p className="text-gray-400 text-sm">
                                            {edu.institution}
                                        </p>

                                        <p className="text-primary text-sm mt-1">
                                            {edu.duration}
                                        </p>
                                    </div>
                                </div>

                                <p className="text-gray-300 leading-7">
                                    {edu.details}
                                </p>
                                <div className="flex items-center gap-2 text-[10px]
                                uppercase-wider text-primary font-bold">
                                    <CheckCircle size={12} />
                                    Academic Excellence
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

>>>>>>> 250e0ee6ac5c83bbf2a70e0a04aa6e73e3addea8
export default Education;
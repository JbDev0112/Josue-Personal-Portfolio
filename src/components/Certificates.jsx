<<<<<<< HEAD
import React from "react";
import {
    ShieldCheck,
    Calendar,
    Award,
    ExternalLink,
} from "lucide-react";

const Certificates = () => {
    const certificates = [
        {
            id: 1,
            title: "Python Essentials 1",
            issuer: "Cisco Networking Academy & Python Institute",
            date: "Nov 10, 2025",
            link: "https://www.netacad.com/profile?tab=badges/",
            desc: "Successfully completed the Python Essentials 1 course, gaining a solid foundation in Python programming, including variables, data types, control structures, functions, loops, and problem-solving techniques. Developed the ability to write, debug, and understand basic Python applications.",
        },
        {
            id: 2,
            title: "Python Essentials 2",
            issuer: "Cisco Networking Academy & Python Institute",
            date: "Nov 12, 2025",
            link: "https://www.netacad.com/profile?tab=badges/",
            desc: "Successfully completed the Python Essentials 2 course, covering object-oriented programming, modules, file handling, exception handling, and advanced Python concepts for building efficient and maintainable applications.",
        },
        {
            id: 3,
            title: "Advanced Web Development",
            issuer: "Global Reciprocal Colleges",
            date: "Feb 15, 2026",
            link: "https://www.netacad.com/profile?tab=badges",
            desc: "Completed Advanced Web Development training focused on React, JavaScript, Tailwind CSS, responsive web design, API integration, and building modern, user-friendly web applications.",
        },
    ];

    return (
        <section
            id="certificates"
            className="py-20 text-white bg-[#050816]"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                {/* Section Header */}
                <div className="mb-16 text-center lg:text-left">
                    <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-2">
                        Achievements
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Certifications
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {certificates.map((cert) => (
                        <div
                            key={cert.id}
                            data-aos="zoom-in"
                            className="group relative bg-[#111a3e] border border-[#1f1641] rounded-2xl p-6 transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-xl"
                        >
                            {/* Award Icon */}
                            <div className="absolute -top-5 left-6 bg-primary p-3 rounded-xl shadow-lg transition-transform duration-300 group-hover:rotate-12">
                                <Award size={24} className="text-white" />
                            </div>

                            {/* Top Info */}
                            <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-400">
                                <div className="flex items-center gap-1">
                                    <ShieldCheck
                                        size={14}
                                        className="text-primary"
                                    />
                                    <span>{cert.issuer}</span>
                                </div>

                                <div className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    <span>{cert.date}</span>
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="mt-5 text-xl font-bold group-hover:text-primary transition-colors">
                                {cert.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-4 text-gray-400 leading-7 text-sm">
                                {cert.desc}
                            </p>

                            {/* Button */}
                            <a
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 mt-6 text-primary font-medium hover:text-white transition-colors"
                            >
                                View Certificate
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

=======
import React from "react";
import {
    ShieldCheck,
    Calendar,
    Award,
    ExternalLink,
} from "lucide-react";

const Certificates = () => {
    const certificates = [
        {
            id: 1,
            title: "Python Essentials 1",
            issuer: "Cisco Networking Academy & Python Institute",
            date: "Nov 10, 2025",
            link: "https://www.netacad.com/profile?tab=badges/",
            desc: "Successfully completed the Python Essentials 1 course, gaining a solid foundation in Python programming, including variables, data types, control structures, functions, loops, and problem-solving techniques. Developed the ability to write, debug, and understand basic Python applications.",
        },
        {
            id: 2,
            title: "Python Essentials 2",
            issuer: "Cisco Networking Academy & Python Institute",
            date: "Nov 12, 2025",
            link: "https://www.netacad.com/profile?tab=badges/",
            desc: "Successfully completed the Python Essentials 2 course, covering object-oriented programming, modules, file handling, exception handling, and advanced Python concepts for building efficient and maintainable applications.",
        },
        {
            id: 3,
            title: "Advanced Web Development",
            issuer: "Global Reciprocal Colleges",
            date: "Feb 15, 2026",
            link: "https://www.netacad.com/profile?tab=badges",
            desc: "Completed Advanced Web Development training focused on React, JavaScript, Tailwind CSS, responsive web design, API integration, and building modern, user-friendly web applications.",
        },
    ];

    return (
        <section
            id="certificates"
            className="py-20 text-white bg-[#050816]"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                {/* Section Header */}
                <div className="mb-16 text-center lg:text-left">
                    <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-2">
                        Achievements
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Certifications
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {certificates.map((cert) => (
                        <div
                            key={cert.id}
                            data-aos="zoom-in"
                            className="group relative bg-[#111a3e] border border-[#1f1641] rounded-2xl p-6 transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-xl"
                        >
                            {/* Award Icon */}
                            <div className="absolute -top-5 left-6 bg-primary p-3 rounded-xl shadow-lg transition-transform duration-300 group-hover:rotate-12">
                                <Award size={24} className="text-white" />
                            </div>

                            {/* Top Info */}
                            <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-400">
                                <div className="flex items-center gap-1">
                                    <ShieldCheck
                                        size={14}
                                        className="text-primary"
                                    />
                                    <span>{cert.issuer}</span>
                                </div>

                                <div className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    <span>{cert.date}</span>
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="mt-5 text-xl font-bold group-hover:text-primary transition-colors">
                                {cert.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-4 text-gray-400 leading-7 text-sm">
                                {cert.desc}
                            </p>

                            {/* Button */}
                            <a
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 mt-6 text-primary font-medium hover:text-white transition-colors"
                            >
                                View Certificate
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

>>>>>>> 250e0ee6ac5c83bbf2a70e0a04aa6e73e3addea8
export default Certificates;
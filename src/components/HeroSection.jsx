<<<<<<< HEAD
import React from "react";
import { Download } from "lucide-react";
import hero from "../assets/hero.png";

const HeroSection = () => {
    return (
        <section
            className="relative w-full min-h-screen overflow-hidden"
            data-aos="zoom-in-up"
        >
            {/* Background Blur */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 h-40 w-2/3 bg-gradient-to-br from-[#0c7fac] to-transparent blur-3xl opacity-40"></div>
                <div className="absolute top-10 right-0 h-40 w-2/3 bg-gradient-to-l from-[#289eff] to-transparent blur-3xl opacity-40"></div>
            </div>

            {/* Hero Content */}
            <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20">
                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">

                    {/* Left Side */}
                    <div className="flex-1 text-center lg:text-left">
                        <h1 className="text-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
                            Hi, I'm{" "}
                            <span className="bg-gradient-to-r from-primary to-cyan-300 bg-clip-text text-transparent">
                                Joshua
                            </span>{" "}
                            <span className="animate-wave">👋</span>
                        </h1>

                        <p className="text-gray-300 mt-8 text-lg leading-8 max-w-2xl mx-auto lg:mx-0">
                            I'm a 3rd Year BSIT student passionate about Frontend
                            Development. I enjoy creating responsive, modern,
                            and user-friendly web applications using HTML,
                            CSS, JavaScript, React, Tailwind CSS, and other
                            web technologies while continuously improving my
                            skills.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-10">
                            <button className="bg-primary hover:bg-primary/90 text-white px-7 py-3 rounded-full font-semibold transition duration-300 hover:scale-105">
                                Hire Me
                            </button>

                            <a
                                href="/resume.jpg"
                                download="Joshua_Baltao_Resume.jpg"
                                className="border border-primary text-primary hover:bg-primary hover:text-white px-7 py-3 rounded-full flex items-center justify-center gap-2 transition duration-300 hover:scale-105"
                            >
                                <Download size={18} />
                                Download Resume
                            </a>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex-1 flex justify-center relative">

                        {/* Glow */}
                        <div className="absolute w-80 h-80 bg-gradient-to-r from-primary to-cyan-400 opacity-30 blur-3xl rounded-full"></div>

                        {/* Image */}
                        <div className="relative z-10 p-2 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] border-2 border-cyan-500 shadow-2xl">
                            <img
                                src={hero}
                                alt="Joshua"
                                loading="lazy"
                                className="w-[280px] md:w-[360px] lg:w-[450px] object-cover rounded-[30%_70%_70%_30%/30%_30%_70%_70%]"
                            />
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

=======
import React from "react";
import { Download } from "lucide-react";
import hero from "../assets/hero.png";

const HeroSection = () => {
    return (
        <section
            className="relative w-full min-h-screen overflow-hidden"
            data-aos="zoom-in-up"
        >
            {/* Background Blur */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 h-40 w-2/3 bg-gradient-to-br from-[#0c7fac] to-transparent blur-3xl opacity-40"></div>
                <div className="absolute top-10 right-0 h-40 w-2/3 bg-gradient-to-l from-[#289eff] to-transparent blur-3xl opacity-40"></div>
            </div>

            {/* Hero Content */}
            <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20">
                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">

                    {/* Left Side */}
                    <div className="flex-1 text-center lg:text-left">
                        <h1 className="text-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
                            Hi, I'm{" "}
                            <span className="bg-gradient-to-r from-primary to-cyan-300 bg-clip-text text-transparent">
                                Joshua
                            </span>{" "}
                            <span className="animate-wave">👋</span>
                        </h1>

                        <p className="text-gray-300 mt-8 text-lg leading-8 max-w-2xl mx-auto lg:mx-0">
                            I'm a 3rd Year BSIT student passionate about Frontend
                            Development. I enjoy creating responsive, modern,
                            and user-friendly web applications using HTML,
                            CSS, JavaScript, React, Tailwind CSS, and other
                            web technologies while continuously improving my
                            skills.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-10">
                            <button className="bg-primary hover:bg-primary/90 text-white px-7 py-3 rounded-full font-semibold transition duration-300 hover:scale-105">
                                Hire Me
                            </button>

                            <a
                                href="/resume.jpg"
                                download="Joshua_Baltao_Resume.jpg"
                                className="border border-primary text-primary hover:bg-primary hover:text-white px-7 py-3 rounded-full flex items-center justify-center gap-2 transition duration-300 hover:scale-105"
                            >
                                <Download size={18} />
                                Download Resume
                            </a>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex-1 flex justify-center relative">

                        {/* Glow */}
                        <div className="absolute w-80 h-80 bg-gradient-to-r from-primary to-cyan-400 opacity-30 blur-3xl rounded-full"></div>

                        {/* Image */}
                        <div className="relative z-10 p-2 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] border-2 border-cyan-500 shadow-2xl">
                            <img
                                src={hero}
                                alt="Joshua"
                                loading="lazy"
                                className="w-[280px] md:w-[360px] lg:w-[450px] object-cover rounded-[30%_70%_70%_30%/30%_30%_70%_70%]"
                            />
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

>>>>>>> 250e0ee6ac5c83bbf2a70e0a04aa6e73e3addea8
export default HeroSection;
<<<<<<< HEAD
import React from "react";
import {
    FaEnvelope,
    FaPhone,
    FaLinkedin,
    FaFacebook,
    FaMapMarkedAlt,
} from "react-icons/fa";

const ContactSection = () => {
    const contactInfo = [
        {
            id: 1,
            icon: FaEnvelope,
            title: "Email",
            value: "baltaoj5@gmail.com",
            link: "mailto:baltaoj5@gmail.com",
        },
        {
            id: 2,
            icon: FaPhone,
            title: "Phone",
            value: "09565690238",
            link: "tel:09565690238",
        },
        {
            id: 3,
            icon: FaLinkedin,
            title: "LinkedIn",
            value: "Joshua S. Baltao",
            link: "https://www.linkedin.com/in/baltao-joshua-s-baltao-b805792b9/",
        },
        {
            id: 4,
            icon: FaMapMarkedAlt,
            title: "Location",
            value: "Arkong Bato, Valenzuela City, Metro Manila",
            link: "https://maps.app.goo.gl/DfzEHL7YfSib6HEr8",
        },
        {
            id: 5,
            icon: FaFacebook,
            title: "Facebook",
            value: "Joshua Baltao",
            link: "https://www.facebook.com/joshua.baltao.2025",
        },
    ];

    return (
        <section
            id="contact"
            className="py-20 bg-[#050816] text-white"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-16">

                {/* Section Header */}
                <div className="text-center mb-14">
                    <p className="text-primary uppercase tracking-widest text-sm font-semibold">
                        Contact
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-2">
                        Let's Connect
                    </h2>

                    <div className="w-24 h-1 bg-primary rounded-full mx-auto mt-4"></div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Left Side */}
                    <div data-aos="fade-right">

                        <h3 className="text-2xl font-bold mb-4">
                            Contact Information
                        </h3>

                        <p className="text-gray-400 leading-8 mb-8">
                            I'm always open to discussing new opportunities,
                            collaborating on exciting projects, or simply
                            connecting with fellow developers. Feel free to
                            reach out anytime!
                        </p>

                        <div className="space-y-5">
                            {contactInfo.map((info) => {
                                const Icon = info.icon;

                                return (
                                    <a
                                        key={info.id}
                                        href={info.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 rounded-xl bg-[#111a3e] border border-[#1f1641] hover:border-primary transition-all duration-300 hover:-translate-y-1"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Icon
                                                size={20}
                                                className="text-primary"
                                            />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">
                                                {info.title}
                                            </h4>

                                            <p className="text-gray-400 text-sm">
                                                {info.value}
                                            </p>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Side */}
                    <div
                        className="bg-[#111a3e] border border-[#1f1641] rounded-2xl p-8"
                        data-aos="fade-left"
                    >
                        <h3 className="text-2xl font-bold mb-6">
                            Send Me a Message
                        </h3>

                        <form className="space-y-5">

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 outline-none focus:border-primary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 outline-none focus:border-primary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter subject"
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 outline-none focus:border-primary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Message
                                </label>

                                <textarea
                                    rows="6"
                                    placeholder="Write your message..."
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 resize-none outline-none focus:border-primary transition"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-cyan-500 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105"
                            >
                                Send Message
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

=======
import React from "react";
import {
    FaEnvelope,
    FaPhone,
    FaLinkedin,
    FaFacebook,
    FaMapMarkedAlt,
} from "react-icons/fa";

const ContactSection = () => {
    const contactInfo = [
        {
            id: 1,
            icon: FaEnvelope,
            title: "Email",
            value: "baltaoj5@gmail.com",
            link: "mailto:baltaoj5@gmail.com",
        },
        {
            id: 2,
            icon: FaPhone,
            title: "Phone",
            value: "09565690238",
            link: "tel:09565690238",
        },
        {
            id: 3,
            icon: FaLinkedin,
            title: "LinkedIn",
            value: "Joshua S. Baltao",
            link: "https://www.linkedin.com/in/baltao-joshua-s-baltao-b805792b9/",
        },
        {
            id: 4,
            icon: FaMapMarkedAlt,
            title: "Location",
            value: "Arkong Bato, Valenzuela City, Metro Manila",
            link: "https://maps.app.goo.gl/DfzEHL7YfSib6HEr8",
        },
        {
            id: 5,
            icon: FaFacebook,
            title: "Facebook",
            value: "Joshua Baltao",
            link: "https://www.facebook.com/joshua.baltao.2025",
        },
    ];

    return (
        <section
            id="contact"
            className="py-20 bg-[#050816] text-white"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-16">

                {/* Section Header */}
                <div className="text-center mb-14">
                    <p className="text-primary uppercase tracking-widest text-sm font-semibold">
                        Contact
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-2">
                        Let's Connect
                    </h2>

                    <div className="w-24 h-1 bg-primary rounded-full mx-auto mt-4"></div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Left Side */}
                    <div data-aos="fade-right">

                        <h3 className="text-2xl font-bold mb-4">
                            Contact Information
                        </h3>

                        <p className="text-gray-400 leading-8 mb-8">
                            I'm always open to discussing new opportunities,
                            collaborating on exciting projects, or simply
                            connecting with fellow developers. Feel free to
                            reach out anytime!
                        </p>

                        <div className="space-y-5">
                            {contactInfo.map((info) => {
                                const Icon = info.icon;

                                return (
                                    <a
                                        key={info.id}
                                        href={info.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 rounded-xl bg-[#111a3e] border border-[#1f1641] hover:border-primary transition-all duration-300 hover:-translate-y-1"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Icon
                                                size={20}
                                                className="text-primary"
                                            />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">
                                                {info.title}
                                            </h4>

                                            <p className="text-gray-400 text-sm">
                                                {info.value}
                                            </p>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Side */}
                    <div
                        className="bg-[#111a3e] border border-[#1f1641] rounded-2xl p-8"
                        data-aos="fade-left"
                    >
                        <h3 className="text-2xl font-bold mb-6">
                            Send Me a Message
                        </h3>

                        <form className="space-y-5">

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 outline-none focus:border-primary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 outline-none focus:border-primary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter subject"
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 outline-none focus:border-primary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Message
                                </label>

                                <textarea
                                    rows="6"
                                    placeholder="Write your message..."
                                    className="w-full bg-[#050816] border border-[#1f1641] rounded-lg px-4 py-3 resize-none outline-none focus:border-primary transition"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-cyan-500 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105"
                            >
                                Send Message
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

>>>>>>> 250e0ee6ac5c83bbf2a70e0a04aa6e73e3addea8
export default ContactSection;
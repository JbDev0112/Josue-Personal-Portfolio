<<<<<<< HEAD
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuItems = [
        { name: "Education", href: "#education" },
        { name: "Certificates", href: "#certificates" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
    ];

    const scrollToSection = (href) => {
        setIsMenuOpen(false);

        document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <header className="relative z-50 px-6 py-7">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <div className="text-white text-3xl font-black cursor-pointer">
                    JOSHUA B<span className="text-primary">.</span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    <ul className="flex items-center gap-8">
                        {menuItems.map((item) => (
                            <li key={item.name}>
                                <button
                                    onClick={() => scrollToSection(item.href)}
                                    className="text-gray-300 hover:text-white transition-colors duration-300"
                                >
                                    {item.name}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={() => scrollToSection("#contact")}
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300"
                    >
                        Contact Me
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <>
                    {/* Overlay */}
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
                        onClick={() => setIsMenuOpen(false)}
                    />

                    {/* Mobile Navigation */}
                    <div className="absolute top-full left-0 w-full bg-[#111827] md:hidden shadow-lg">
                        <ul className="flex flex-col p-6 gap-5">
                            {menuItems.map((item) => (
                                <li key={item.name}>
                                    <button
                                        onClick={() => scrollToSection(item.href)}
                                        className="text-gray-300 hover:text-white transition-colors"
                                    >
                                        {item.name}
                                    </button>
                                </li>
                            ))}

                            <button
                                onClick={() => scrollToSection("#contact")}
                                className="bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-semibold"
                            >
                                Contact Me
                            </button>
                        </ul>
                    </div>
                </>
            )}
        </header>
    );
};

=======
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuItems = [
        { name: "Education", href: "#education" },
        { name: "Certificates", href: "#certificates" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
    ];

    const scrollToSection = (href) => {
        setIsMenuOpen(false);

        document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <header className="relative z-50 px-6 py-7">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <div className="text-white text-3xl font-black cursor-pointer">
                    JOSHUA B<span className="text-primary">.</span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    <ul className="flex items-center gap-8">
                        {menuItems.map((item) => (
                            <li key={item.name}>
                                <button
                                    onClick={() => scrollToSection(item.href)}
                                    className="text-gray-300 hover:text-white transition-colors duration-300"
                                >
                                    {item.name}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={() => scrollToSection("#contact")}
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300"
                    >
                        Contact Me
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <>
                    {/* Overlay */}
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
                        onClick={() => setIsMenuOpen(false)}
                    />

                    {/* Mobile Navigation */}
                    <div className="absolute top-full left-0 w-full bg-[#111827] md:hidden shadow-lg">
                        <ul className="flex flex-col p-6 gap-5">
                            {menuItems.map((item) => (
                                <li key={item.name}>
                                    <button
                                        onClick={() => scrollToSection(item.href)}
                                        className="text-gray-300 hover:text-white transition-colors"
                                    >
                                        {item.name}
                                    </button>
                                </li>
                            ))}

                            <button
                                onClick={() => scrollToSection("#contact")}
                                className="bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-semibold"
                            >
                                Contact Me
                            </button>
                        </ul>
                    </div>
                </>
            )}
        </header>
    );
};

>>>>>>> 250e0ee6ac5c83bbf2a70e0a04aa6e73e3addea8
export default Header;
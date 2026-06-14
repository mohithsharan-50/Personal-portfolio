import React, { useState, useEffect } from "react";
import { Terminal, Menu, X, Github, Linkedin, MessageSquareCode } from "lucide-react";
import { PORTFOLIO_OWNER } from "../data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      id="navbar-root"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0b0f19]/90 backdrop-blur-md border-b border-gray-800/80 shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo / Console Label */}
          <div className="flex items-center space-x-2">
            <a href="#" className="flex items-center space-x-2 text-white font-mono font-bold tracking-tight">
              <div className="p-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white">
                <Terminal size={18} />
              </div>
              <span className="hidden sm:inline bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                {PORTFOLIO_OWNER.name}
              </span>
              <span className="sm:hidden text-white">{PORTFOLIO_OWNER.name.split(" ")[0]}</span>
              <span className="text-xs text-blue-400 font-mono animate-pulse">_</span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={PORTFOLIO_OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Profile"
              className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-800/60 transition-colors duration-200"
            >
              <Github size={18} />
            </a>
            <a
              href={PORTFOLIO_OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn Profile"
              className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-800/60 transition-colors duration-200"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#ai-assistant"
              className="inline-flex items-center px-4 py-2 text-xs font-mono font-bold tracking-wider text-blue-400 bg-blue-950/40 hover:bg-blue-900/40 border border-blue-800/60 hover:border-blue-500/80 rounded-lg transition-all duration-200"
            >
              <MessageSquareCode size={13} className="mr-1.5" />
              ASK MY AI
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-gray-400 hover:text-white p-2 rounded-md hover:bg-gray-800/60 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-screen opacity-100 bg-[#0d1222]/95 backdrop-blur-lg border-b border-gray-800" : "max-h-0 opacity-0 pointer-events-none"
        }`}
        id="mobile-menu"
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-400 hover:text-white hover:bg-gray-800/40 rounded-lg transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center space-x-4 pt-4 border-t border-gray-800/80 px-3">
            <a
              href={PORTFOLIO_OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              <Github size={20} />
            </a>
            <a
              href={PORTFOLIO_OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#ai-assistant"
              onClick={() => setIsOpen(false)}
              className="flex-1 text-center inline-flex items-center justify-center px-4 py-2 text-xs font-mono font-bold tracking-wider text-blue-400 bg-blue-950/40 border border-blue-800/60 rounded-lg active:bg-blue-900/40"
            >
              <MessageSquareCode size={13} className="mr-1.5" />
              ASK MY AI
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

import React from "react";
import { Github, Linkedin, Mail, Terminal, ExternalLink } from "lucide-react";
import { PORTFOLIO_OWNER } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-root" className="bg-[#07090e] border-t border-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Split */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-900">
          
          {/* Logo element */}
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white">
              <Terminal size={14} />
            </div>
            <span className="text-white font-mono font-bold tracking-tight text-sm">
              {PORTFOLIO_OWNER.name}
            </span>
            <span className="text-xs text-blue-500 font-mono">_v1.5</span>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            <a
              href={PORTFOLIO_OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white p-2 hover:bg-gray-900 rounded-lg transition"
              title="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href={PORTFOLIO_OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white p-2 hover:bg-gray-900 rounded-lg transition"
              title="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${PORTFOLIO_OWNER.email}`}
              className="text-gray-500 hover:text-white p-2 hover:bg-gray-900 rounded-lg transition"
              title="Send Direct Email"
            >
              <Mail size={18} />
            </a>
          </div>

        </div>

        {/* Info footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] font-mono text-gray-500 gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p>© {currentYear} Mohithsharan M. All Rights Reserved.</p>
            <p className="text-gray-600">Karunya Institute of Technology &amp; Sciences • Coimbatore, TN</p>
          </div>

          <div className="flex items-center space-x-6">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#testimonials" className="hover:text-white transition">Vouches</a>
            <a href="#ai-assistant" className="text-blue-500 hover:text-blue-400 transition flex items-center">
              AI Interviewer <ExternalLink size={10} className="ml-1" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

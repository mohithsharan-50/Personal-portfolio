import React from "react";
import { User, Sparkles, Phone, Mail, MapPin, Terminal, Download, FileSpreadsheet } from "lucide-react";
import { PORTFOLIO_OWNER, RELEVANT_COURSEWORK } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#080b11] relative overflow-hidden">
      {/* Visual glowing effects */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Head header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/40 border border-blue-900/50 rounded-full text-blue-400 text-xs font-mono tracking-wider">
            <User size={12} />
            <span>WHO I AM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Content split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Main profile brief */}
          <div className="lg:col-span-7 bg-[#0b0f19]/70 backdrop-blur-sm border border-gray-800 rounded-3xl p-8 hover:border-gray-700 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="h-3 w-3 bg-green-500 rounded-full animate-ping"></div>
                <span className="text-xs uppercase font-mono tracking-widest text-green-400 font-bold">
                  Open for software internship opportunities
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white">
                Computer Science Undergraduate pursuing B.Tech CSE (2024–28)
              </h3>
              
              <p className="text-gray-300 leading-relaxed text-base">
                I am a dedicated, fast-learning engineer specializing in structured backend software and concurrent system design. Holding a <span className="text-blue-400 font-semibold font-mono">7.7 CGPA</span> at the prestigious Karunya Institute of Technology &amp; Sciences, I have focused my academic studies on tackling complex algorithmic tasks.
              </p>

              <p className="text-gray-400 leading-relaxed text-sm">
                Ultimately eager to assist team projects on Artificial Intelligence, Web Messaging APIs, decentralized credential systems, computer vision models, and refactoring efforts. I enjoy converting legacy code structures into decoupled clean modules that reduce overall complexity.
              </p>

              {/* Coursework pill lists */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-semibold uppercase text-gray-400 font-mono tracking-widest">
                  Completed &amp; Underway Coursework:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {RELEVANT_COURSEWORK.map((course, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-900 border border-gray-800 text-xs text-gray-300 rounded-lg hover:border-gray-700 transition"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Resume button triggers */}
            <div className="pt-8 border-t border-gray-800/60 mt-8 flex flex-wrap gap-4">
              <span className="text-xs text-gray-500 font-mono self-center">
                Karunya Institute of Technology &amp; Sciences, Coimbatore, TN
              </span>
            </div>
          </div>

          {/* Quick contact / Bio metadata */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Metadata container card */}
            <div className="flex-1 bg-gradient-to-br from-[#101426] to-[#0c0f1d] border border-gray-800 rounded-3xl p-8 space-y-6">
              <h4 className="text-lg font-bold text-white font-mono flex items-center">
                <Terminal size={18} className="text-blue-400 mr-2" />
                sys_info.log
              </h4>

              <div className="space-y-4">
                
                {/* Email */}
                <div className="flex items-center space-x-4 p-3 bg-gray-950/40 rounded-xl border border-gray-905 md:border-transparent hover:border-gray-800 transition">
                  <div className="p-2.5 bg-blue-950/40 border border-blue-900/40 text-blue-400 rounded-lg">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 font-mono">E-MAIL ADDRESS</p>
                    <a href={`mailto:${PORTFOLIO_OWNER.email}`} className="text-sm font-semibold text-gray-200 hover:text-white truncate block">
                      {PORTFOLIO_OWNER.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-4 p-3 bg-gray-950/40 rounded-xl border border-gray-905 md:border-transparent hover:border-gray-800 transition">
                  <div className="p-2.5 bg-purple-950/40 border border-purple-900/40 text-purple-400 rounded-lg">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-mono font-bold">WHATSAPP / MOBILE</p>
                    <a href={`tel:+91${PORTFOLIO_OWNER.phone}`} className="text-sm font-semibold text-gray-200 hover:text-white">
                      +91 {PORTFOLIO_OWNER.phone}
                    </a>
                  </div>
                </div>

                {/* Campus Location */}
                <div className="flex items-center space-x-4 p-3 bg-gray-950/40 rounded-xl border border-gray-905 md:border-transparent hover:border-gray-800 transition">
                  <div className="p-2.5 bg-green-950/40 border border-green-900/40 text-green-400 rounded-lg">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-mono">OFFICE / CAMPUS</p>
                    <p className="text-sm font-semibold text-gray-200">
                      Coimbatore, Tamil Nadu, India
                    </p>
                  </div>
                </div>

              </div>

              {/* Code stats lookalike to fit dark theme */}
              <div className="bg-gray-950/60 p-4 rounded-2xl border border-gray-800 font-mono text-xs text-blue-400 space-y-1">
                <p><span className="text-purple-400">status</span>: "Ready for Mentors"</p>
                <p><span className="text-purple-400">preferred_role</span>: "Software Dev Intern"</p>
                <p><span className="text-purple-400">framework_mindset</span>: "Algorithmic (Big-O optimized)"</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

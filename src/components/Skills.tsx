import React from "react";
import { Code2, Binary, Database, Wrench, Cpu, Award } from "lucide-react";
import { SKILL_CATEGORIES } from "../data";

// Helper helper to get the corresponding icon component dynamically
const getIconComp = (iconName: string) => {
  switch (iconName) {
    case "Code2":
      return <Code2 className="text-blue-400 group-hover:scale-110 transition-transform" size={24} />;
    case "Binary":
      return <Binary className="text-purple-400 group-hover:scale-110 transition-transform" size={24} />;
    case "Database":
      return <Database className="text-green-400 group-hover:scale-110 transition-transform" size={24} />;
    case "Wrench":
      return <Wrench className="text-amber-400 group-hover:scale-110 transition-transform" size={24} />;
    case "Cpu":
      return <Cpu className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />;
    default:
      return <Award className="text-blue-400" size={24} />;
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0b0f19] relative overflow-hidden">
      {/* Visual glowing indicators */}
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Head header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-950/40 border border-purple-800/50 rounded-full text-purple-400 text-xs font-mono tracking-wider">
            <Cpu size={12} className="animate-pulse" />
            <span>MAPPED CORE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Technical Stack &amp; Skills
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 text-base sm:text-lg">
            A comprehensive set of computer science methodologies, programming environments, database constraints, and developer tooling.
          </p>
        </div>

        {/* Skills grid container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, index) => (
            <div
              key={index}
              className="group relative p-6 bg-gradient-to-b from-[#0f1424] to-[#0c101d] border border-gray-800/80 hover:border-blue-500/40 rounded-2xl flex flex-col justify-between hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300"
            >
              {/* Outer Glow Block on group hover */}
              <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/{0.02} rounded-2xl transition-colors pointer-events-none"></div>
              
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 bg-gray-950/70 border border-gray-800 rounded-xl">
                    {getIconComp(cat.iconName)}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {cat.title}
                  </h3>
                </div>

                {/* skill list elements */}
                <ul className="space-y-2.5">
                  {cat.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start space-x-2.5 text-gray-350">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                      <span className="text-gray-300 text-sm font-sans tracking-wide">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Status footer inside card */}
              <div className="pt-4 mt-6 border-t border-gray-800/50 flex justify-between items-center text-[10px] font-mono text-gray-500">
                <span>VERIFICATION: LOGGED</span>
                <span className="text-blue-500/50">LEVEL: ACTIVE</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

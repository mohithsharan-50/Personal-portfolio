import React, { useState } from "react";
import { Quote, Sparkles, Award, ExternalLink, Code2, Network, ShieldCheck, Eye, Database, CodeSquare } from "lucide-react";
import { TESTIMONIALS } from "../data";

// Helper map to associate project names to respective visual icons
const getProjectIcon = (projectName: string) => {
  const norm = projectName.toLowerCase();
  if (norm.includes("study assistant") || norm.includes("ai-based")) {
    return <CodeSquare className="text-purple-400 group-hover:scale-110 transition-transform" size={20} />;
  }
  if (norm.includes("chat application")) {
    return <Network className="text-blue-400 group-hover:scale-110 transition-transform" size={20} />;
  }
  if (norm.includes("blockchain")) {
    return <ShieldCheck className="text-green-400 group-hover:scale-110 transition-transform" size={20} />;
  }
  if (norm.includes("focus finder") || norm.includes("tracking")) {
    return <Eye className="text-amber-400 group-hover:scale-110 transition-transform" size={20} />;
  }
  if (norm.includes("hospital")) {
    return <Database className="text-red-400 group-hover:scale-110 transition-transform" size={20} />;
  }
  return <Code2 className="text-cyan-400 group-hover:scale-110 transition-transform" size={20} />;
};

export default function Testimonials() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("all");

  const projectsList = [
    { id: "all", name: "All Feedback" },
    { id: "test-ai-assistant", name: "AI Study" },
    { id: "test-chat-app", name: "Socket Chat" },
    { id: "test-blockchain", name: "Blockchain" },
    { id: "test-focus-finder", name: "Focus Eye" },
    { id: "test-hospital-mgmt", name: "Hospital DB" },
    { id: "test-code-modernizer", name: "Modernizer" },
  ];

  const filteredTestimonials =
    selectedProjectId === "all"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.id === selectedProjectId);

  return (
    <section id="testimonials" className="py-24 bg-[#080b11] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-950/40 border border-purple-800/50 rounded-full text-purple-400 text-xs font-mono tracking-wider">
            <Sparkles size={12} />
            <span>EXPERT ENDORSEMENTS & VOUCHES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Vouched by Academic &amp; Tech Mentors
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 text-base sm:text-lg">
            Read direct recommendation quotes from laboratory supervisors, engineering faculty, hackathon mentors, and supervisors who have evaluated the code architecture.
          </p>
        </div>

        {/* Filter Navigation buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {projectsList.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setSelectedProjectId(proj.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium tracking-wide transition-all duration-200 ${
                selectedProjectId === proj.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-lg shadow-blue-500/10"
                  : "bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800/80 hover:border-gray-700 hover:bg-gray-800/40"
              }`}
            >
              {proj.name}
            </button>
          ))}
        </div>

        {/* Testimonials Grid Card Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="group relative p-6 bg-gradient-to-b from-[#0f1424] to-[#0c101d] border border-gray-800/80 rounded-2xl flex flex-col justify-between hover:border-blue-500/40 hover:shadow-2xl transition-all duration-300"
            >
              {/* Quote icon & accents */}
              <div className="absolute top-6 right-6 text-gray-800/40 group-hover:text-blue-500/10 transition-colors pointer-events-none">
                <Quote size={40} />
              </div>

              <div className="space-y-4">
                {/* Associated Project Banner */}
                <div className="space-y-1.5 pb-4 border-b border-gray-800/60">
                  <div className="flex items-center space-x-2">
                    {getProjectIcon(t.projectName)}
                    <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">
                      PROJECT VOUCH
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    {t.projectName}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed italic">
                    {t.projectDescription}
                  </p>
                </div>

                {/* Rec Quote */}
                <p className="text-gray-300 text-sm leading-relaxed font-sans pt-1">
                  "{t.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Info Box for prospective recruiters */}
        <div className="mt-12 p-6 bg-blue-950/25 border border-blue-900/40 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <h4 className="text-white font-bold text-base">Would you like reference details or formal letters of recommendation?</h4>
            <p className="text-gray-400 text-sm">You can request certified contact information or direct vouch referrals directly.</p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-5 py-2.5 text-xs font-mono font-semibold tracking-wider text-blue-400 bg-blue-950/40 border border-blue-800/60 hover:border-blue-500/80 rounded-xl transition-all"
          >
            REQUEST REFERRAL DATA
          </a>
        </div>

      </div>
    </section>
  );
}

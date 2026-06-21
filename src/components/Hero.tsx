import React from "react";
import { ArrowRight, Sparkles, Award, GraduationCap, CodeXml, FolderCheck, FileDown } from "lucide-react";
import { PORTFOLIO_OWNER } from "../data";
import { generateResumePDF } from "../utils/pdfGenerator";
import ParticleBackground from "./ParticleBackground";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-radial from-[#0e162d] via-[#090b11] to-[#07090e]"
    >
      {/* Subtle interactive particle canvas background */}
      <ParticleBackground />

      {/* Visual background atmospheric glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: "2s" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/40 border border-blue-800/50 rounded-full text-blue-400 text-xs font-mono tracking-wider">
              <Sparkles size={13} className="animate-spin" />
              <span>ACTIVE CS APPLICANT • FOR 2026 INTERNSHIPS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-none">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent">
                {PORTFOLIO_OWNER.name}
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-gray-300 font-mono">
              B.Tech Computer Science Student @ Karunya
            </p>

            <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed">
              {PORTFOLIO_OWNER.tagline} {PORTFOLIO_OWNER.bio}
            </p>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4">
              <button
                onClick={generateResumePDF}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 border border-blue-550 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 active:translate-y-0.5 transition-all duration-150 cursor-pointer group"
                id="hero-download-resume-btn"
              >
                <FileDown size={16} className="mr-2 group-hover:translate-y-[1px] transition-transform text-blue-100" />
                Download Resume
              </button>
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-700/80 to-purple-700/80 hover:from-blue-600 hover:to-purple-650 rounded-xl border border-blue-900/40 shadow-md active:translate-y-0.5 transition-all duration-150 group"
                id="hero-explore-projects-btn"
              >
                Explore Projects
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#ai-assistant"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-gray-300 bg-gray-950/80 hover:bg-gray-900 border border-gray-850 hover:border-gray-750 rounded-xl active:translate-y-0.5 transition-all duration-150"
                id="hero-ai-agent-btn"
              >
                Interview AI Agent
              </a>
            </div>
          </div>

          {/* Core Resume highlight blocks (Bento-style representation) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            
            {/* Metric 1: CGPA */}
            <div className="p-6 bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-2xl flex flex-col justify-between hover:border-blue-500/30 transition-all duration-300 hover:translate-y-[-4px] glow-blue">
              <div className="p-3 bg-blue-950/50 border border-blue-900/45 rounded-xl text-blue-400 w-fit">
                <GraduationCap size={20} />
              </div>
              <div className="mt-8">
                <p className="text-3xl font-bold text-white tracking-tight">{PORTFOLIO_OWNER.gpa}</p>
                <p className="text-xs text-gray-400 mt-1 font-mono">CSE Undergraduate</p>
              </div>
            </div>

            {/* Metric 2: Hackathon */}
            <div className="p-6 bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-2xl flex flex-col justify-between hover:border-purple-500/30 transition-all duration-300 hover:translate-y-[-4px] glow-purple">
              <div className="p-3 bg-purple-950/50 border border-purple-900/40 rounded-xl text-purple-400 w-fit">
                <Award size={20} />
              </div>
              <div className="mt-8">
                <p className="text-3xl font-bold text-white tracking-tight">Top 10</p>
                <p className="text-xs text-gray-400 mt-1 font-mono">Google Hackathon Rank</p>
              </div>
            </div>

            {/* Metric 3: Projects Count */}
            <div className="p-6 bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-2xl flex flex-col justify-between hover:border-green-500/30 transition-all duration-300 hover:translate-y-[-4px] glow-green">
              <div className="p-3 bg-green-950/50 border border-green-900/40 rounded-xl text-green-400 w-fit">
                <FolderCheck size={20} />
              </div>
              <div className="mt-8">
                <p className="text-3xl font-bold text-white tracking-tight">6+ Core</p>
                <p className="text-xs text-gray-400 mt-1 font-mono">Tech Focus Projects</p>
              </div>
            </div>

            {/* Metric 4: Academic Span */}
            <div className="p-6 bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-2xl flex flex-col justify-between hover:border-amber-500/30 transition-all duration-300 hover:translate-y-[-4px]">
              <div className="p-3 bg-amber-950/50 border border-amber-900/40 rounded-xl text-amber-400 w-fit">
                <CodeXml size={20} />
              </div>
              <div className="mt-8">
                <p className="text-3xl font-bold text-white tracking-tight">2024–28</p>
                <p className="text-xs text-gray-400 mt-1 font-mono">B.Tech Active Term</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

import React from "react";
import { GraduationCap, Award, Calendar, Bookmark, Flame, Sparkles } from "lucide-react";
import { EDUCATION_DATA, ACHIEVEMENTS } from "../data";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#0b0f19] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Head header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/40 border border-blue-900/50 rounded-full text-blue-400 text-xs font-mono tracking-wider">
            <GraduationCap size={12} />
            <span>ALMA MATER &amp; MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education &amp; Achievements
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Binary Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Education column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2 font-mono">
              <GraduationCap className="text-blue-500" size={20} />
              <span>Academic Pathway</span>
            </h3>

            {EDUCATION_DATA.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 bg-gradient-to-br from-[#0f1424] to-[#0c101d] border border-gray-800 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-all"
              >
                {/* Accent glow corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none"></div>

                <div className="space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                        {edu.degree}
                      </h4>
                      <span className="px-2.5 py-1 bg-blue-950/45 border border-blue-900 text-blue-400 text-[10px] font-mono rounded-lg">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm font-medium mt-1">
                      {edu.institution}
                    </p>
                  </div>

                  {/* GPA and focus key values */}
                  <div className="flex items-center space-x-4 p-3 bg-gray-950/60 rounded-xl border border-gray-900">
                    <div>
                      <p className="text-[10px] text-gray-500 font-mono">ACADEMIC STANDING</p>
                      <p className="text-lg font-bold text-white font-mono">{edu.gpa}</p>
                    </div>
                    <div className="h-8 w-[1px] bg-gray-800"></div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-mono">CAMPUS TERM</p>
                      <p className="text-xs text-gray-300">Coimbatore Campus, TN</p>
                    </div>
                  </div>

                  {/* Skills acquired loop */}
                  <div className="space-y-2">
                    <p className="text-xs text-gray-400 font-mono font-medium">Core Direct Focus Areas:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.skillsAcquired.map((sk, skIdx) => (
                        <span
                          key={skIdx}
                          className="px-2.5 py-1 bg-[#07090e]/80 border border-gray-800/80 rounded-lg text-xs text-gray-350"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2 font-mono">
              <Award className="text-purple-500" size={20} />
              <span>National Accomplishments</span>
            </h3>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-gradient-to-br from-[#0f1424] to-[#0c101d] border border-gray-800 rounded-2xl relative overflow-hidden group hover:border-purple-500/30 transition-all"
                >
                  <div className="flex items-start space-x-4">
                    {/* Visual icon representation */}
                    <div className="p-3 bg-gray-950/80 rounded-xl border border-gray-900 text-purple-400">
                      {idx === 0 ? <Sparkles size={20} className="animate-spin" /> : <Flame size={20} className="text-amber-500" />}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <h4 className="text-sm sm:text-base font-bold text-white">
                          {ach.title}
                        </h4>
                        <span className="px-2 py-0.5 bg-purple-950/40 border border-purple-900/60 rounded-md text-[9px] font-mono text-purple-400 font-bold uppercase tracking-wide">
                          {ach.badge}
                        </span>
                      </div>
                      
                      <p className="text-xs text-gray-400 font-medium">
                        {ach.description}
                      </p>

                      <p className="text-xs text-gray-500 pt-2 leading-relaxed">
                        {ach.details}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

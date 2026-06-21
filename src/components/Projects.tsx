import React, { useState } from "react";
import { FolderGit2, Github, ExternalLink, ChevronDown, ChevronUp, Sparkles, Terminal } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  // Extract unique categories
  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  // Helper helper to generate decorative gradient backgrounds based on designated tag
  const getGradientClass = (gradientName?: string) => {
    switch (gradientName) {
      case "gradient-purple":
        return "from-purple-900/40 via-purple-950/20 to-gray-950";
      case "gradient-blue":
        return "from-blue-900/40 via-blue-950/20 to-gray-950";
      case "gradient-green":
        return "from-emerald-900/40 via-emerald-950/20 to-gray-950";
      case "gradient-amber":
        return "from-amber-900/40 via-amber-950/20 to-gray-950";
      case "gradient-red":
        return "from-rose-900/40 via-rose-950/20 to-gray-950";
      case "gradient-cyan":
        return "from-cyan-900/40 via-cyan-950/20 to-gray-950";
      default:
        return "from-gray-900 via-gray-950 to-gray-950";
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#080b11] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Head header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/40 border border-blue-900/50 rounded-full text-blue-400 text-xs font-mono tracking-wider">
            <FolderGit2 size={12} />
            <span>CASE STUDIES &amp; SOURCE CODE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Personal &amp; Academic Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 text-base sm:text-lg">
            A hand-picked selection of socket-centric utilities, decentralized credentials verification code, and camera attention gaze maps.
          </p>
        </div>

        {/* Category Toggling Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setExpandedProjectId(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/15"
                  : "bg-gray-900 text-gray-400 hover:text-white border border-gray-800 hover:border-gray-700 hover:bg-gray-800/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project: Project) => {
            const isExpanded = expandedProjectId === project.id;
            
            return (
              <div
                key={project.id}
                className="group relative flex flex-col justify-between bg-gradient-to-b from-[#0f1424] to-[#0c101d] border border-gray-800 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-300"
              >
                {/* Simulated top banner with gradient glow representing category */}
                <div className={`h-24 bg-gradient-to-br ${getGradientClass(project.imageName)} border-b border-gray-900 flex items-end p-4 relative`}>
                  <span className="text-[10px] font-mono font-semibold text-gray-400/80 tracking-wider uppercase bg-[#07090e]/80 px-2.5 py-1 rounded-md border border-gray-800/50">
                    {project.category}
                  </span>
                </div>

                {/* Core contents */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-250">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags pill */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-0.5 bg-gray-950/80 border border-gray-850/80 rounded-md text-[10px] font-mono text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expansion block for project features specification details */}
                  <div className={`mt-5 transition-all overflow-hidden ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="p-4 bg-gray-950/70 border border-gray-900 rounded-xl space-y-2 text-xs">
                      <p className="font-mono text-blue-400 font-bold mb-1 flex items-center">
                        <Terminal size={12} className="mr-1" />
                        sys_spec_sheet:
                      </p>
                      {project.details.map((detail, detIdx) => (
                        <div key={detIdx} className="flex items-start space-x-2 text-gray-400">
                          <span className="text-blue-500 mt-0.5">•</span>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational links footer */}
                  <div className="flex items-center justify-between pt-5 mt-6 border-t border-gray-800/50">
                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="inline-flex items-center text-xs font-mono font-bold tracking-tight text-gray-400 hover:text-blue-400 transition"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp size={14} className="mr-1" />
                          Hide Specs
                        </>
                      ) : (
                        <>
                          <ChevronDown size={14} className="mr-1" />
                          View Specs
                        </>
                      )}
                    </button>

                    <div className="flex items-center space-x-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View Repository"
                          className="text-gray-400 hover:text-white p-1.5 hover:bg-gray-800 rounded-md transition"
                        >
                          <Github size={16} />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
                          rel={project.demoUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                          title="Live Demo or Preview Assistant"
                          className="inline-flex items-center text-xs font-semibold text-blue-400 bg-blue-950/40 px-2.5 py-1.5 rounded-lg border border-blue-900/60 hover:bg-blue-900/40 transition"
                        >
                          <ExternalLink size={12} className="mr-1" />
                          View
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

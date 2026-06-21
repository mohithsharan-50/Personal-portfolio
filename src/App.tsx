import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Education from "./components/Education";
import AIAssistant from "./components/AIAssistant";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090e] text-gray-100 flex flex-col font-sans scroll-smooth selection:bg-blue-600/30 selection:text-white">
      {/* Global Navigation Header Bar */}
      <Navbar />

      {/* Main content body flow */}
      <main className="flex-grow overflow-hidden">
        {/* Intro section */}
        <ScrollReveal delay={0.15} direction="up">
          <Hero />
        </ScrollReveal>

        {/* Detailed bios and target milestones */}
        <ScrollReveal delay={0.1} direction="up">
          <About />
        </ScrollReveal>

        {/* Dynamic skills categories card matrices */}
        <ScrollReveal delay={0.1} direction="up">
          <Skills />
        </ScrollReveal>

        {/* Expandable specs academic/personal projects tab list */}
        <ScrollReveal delay={0.1} direction="up">
          <Projects />
        </ScrollReveal>

        {/* New Testimonials Section with filter options */}
        <ScrollReveal delay={0.1} direction="up">
          <Testimonials />
        </ScrollReveal>

        {/* Academics timeline and Google Hackathon highlights */}
        <ScrollReveal delay={0.1} direction="up">
          <Education />
        </ScrollReveal>

        {/* Gemini API driven custom resume interactive chat panel */}
        <ScrollReveal delay={0.1} direction="up">
          <AIAssistant />
        </ScrollReveal>

        {/* Message board Form submission registering on Express backend */}
        <ScrollReveal delay={0.1} direction="up">
          <Contact />
        </ScrollReveal>
      </main>

      {/* Structured links & licenses footer */}
      <Footer />
    </div>
  );
}


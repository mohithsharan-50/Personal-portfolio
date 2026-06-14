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

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090e] text-gray-100 flex flex-col font-sans scroll-smooth selection:bg-blue-600/30 selection:text-white">
      {/* Global Navigation Header Bar */}
      <Navbar />

      {/* Main content body flow */}
      <main className="flex-grow">
        {/* Intro section (Bento grid stats representation & CTAs) */}
        <Hero />

        {/* Detailed bios and target milestones */}
        <About />

        {/* Dynamic skills categories card matrices */}
        <Skills />

        {/* Expandable specs academic/personal projects tab list */}
        <Projects />

        {/* New Testimonials Section with filter options */}
        <Testimonials />

        {/* Academics timeline and Google Hackathon highlights */}
        <Education />

        {/* Gemini API driven custom resume interactive chat panel */}
        <AIAssistant />

        {/* Message board Form submission registering on Express backend */}
        <Contact />
      </main>

      {/* Structured links & licenses footer */}
      <Footer />
    </div>
  );
}

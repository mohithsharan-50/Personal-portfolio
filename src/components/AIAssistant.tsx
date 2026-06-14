import React, { useState, useRef, useEffect } from "react";
import { MessageSquareCode, Send, Sparkles, Terminal, ShieldAlert, Cpu, HeartHandshake } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      content: "Hello! I am Mohithsharan's Personal AI Agent. I have his full academic curriculum, Google Hackathon statistics, database schemas, and OpenCV eye-tracking parameters in my context. What would you like to know about his engineering skills?",
      timestamp: new Date().toISOString()
    }
  ]);

  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const feedEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to latest response
  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const suggestedQuestions = [
    "Tell me about the Google Hackathon",
    "Describe the Focus Finder eye tracer",
    "Detail his Java Socket Chat architecture",
    "What is his academic CGPA?"
  ];

  const handleSendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    // Append user input
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      // Build context history representation to pass up to full stack
      const contextHistory = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: contextHistory })
      });

      if (!res.ok) {
        throw new Error("HTTP connection error in profile proxy gateway");
      }

      const result = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: result.text || "Apologies, I encountered a parsing hiccup. How else can I guide you?",
        timestamp: new Date().toISOString()
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: `Error connecting to Gemini API channel. Check system environment setups.\n\nSummary Info: Mohithsharan M has built state-of-the-art Python CV codes, relational DBMS indexes, and scored a top 10 national ranking at Google's Hackathon!`,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-assistant" className="py-24 bg-[#0b0f19] relative overflow-hidden">
      {/* Decorative Blur BG */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left font-sans">
        
        {/* Head header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/40 border border-blue-900/50 rounded-full text-blue-400 text-xs font-mono tracking-wider">
            <MessageSquareCode size={12} className="animate-spin" />
            <span>INTERACTIVE RESUME BOT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Interview My AI Agent
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 text-base sm:text-lg">
            This chatbot connects directly to the server's Gemini LLM. It is fed with Mohith's complete scholastic CV to answer your technical recruitment queries instantly.
          </p>
        </div>

        {/* Master Box Layout */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#0f1424] to-[#070a13] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Simulated Panel Title Bar */}
          <div className="bg-[#0c0f1d] px-6 py-4 border-b border-gray-800/80 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-1.5 bg-blue-950 text-blue-400 rounded-lg border border-blue-900">
                <Terminal size={16} />
              </div>
              <div>
                <p className="text-sm font-bold text-white font-mono">cv_assistant_v1.5</p>
                <p className="text-[10px] text-gray-500 font-mono">STATUS: ONLINE • READY FOR RECRUITERS</p>
              </div>
            </div>

            <span className="hidden sm:inline-block px-2 py-0.5 bg-green-950/40 border border-green-900/60 rounded text-[9px] font-mono text-green-400 uppercase">
              Fed with Gemini 3.5
            </span>
          </div>

          {/* Feedback Screen */}
          <div className="h-96 overflow-y-auto px-6 py-6 space-y-4 bg-gray-950/20">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-blue-600 text-white font-medium rounded-tr-none"
                      : "bg-[#0d1222]/90 text-gray-250 border border-gray-850 rounded-tl-none font-mono text-xs whitespace-pre-line"
                  }`}
                >
                  {m.role === "assistant" && (
                    <div className="flex items-center space-x-1.5 text-blue-400 text-[10px] font-semibold tracking-wider font-mono uppercase mb-1.5">
                      <Cpu size={10} />
                      <span>SYS_REPLY</span>
                    </div>
                  )}
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#000d1d]/30 text-gray-500 border border-gray-900 rounded-2xl rounded-tl-none px-4 py-3 leading-relaxed text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    <div className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                    <span className="text-gray-550 font-mono pl-1 text-[10px]">THINKING...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={feedEndRef} />
          </div>

          {/* Preset Recommendation Pills */}
          <div className="px-6 py-4 bg-[#090c15] border-t border-gray-800/80">
            <p className="text-[10px] text-gray-500 font-mono uppercase mb-2">Suggested Interview Queries:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  disabled={loading}
                  className="px-3 py-1.5 bg-[#0b0f19] hover:bg-gray-800 border border-gray-850 hover:border-gray-700 text-xs text-gray-300 rounded-lg transition active:bg-gray-900 cursor-pointer text-left font-mono"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Standard Input form */}
          <div className="px-6 py-4 bg-[#0a0d16] border-t border-gray-800 flex items-center space-x-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputVal)}
              disabled={loading}
              placeholder="Ask anything (e.g. 'What databases is he familiar with?')"
              className="flex-1 bg-gray-950/80 border border-gray-850 hover:border-gray-750 focus:border-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 outline-none transition font-mono"
            />
            <button
              onClick={() => handleSendMessage(inputVal)}
              disabled={loading || !inputVal.trim()}
              className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl active:translate-y-0.5 disabled:opacity-40 transition-all cursor-pointer shadow-lg shadow-blue-500/10"
              title="Send Message"
            >
              <Send size={15} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

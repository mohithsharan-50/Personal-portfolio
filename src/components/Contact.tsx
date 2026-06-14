import React, { useState, useEffect } from "react";
import { Send, Sparkles, Inbox, RefreshCw, Mail, ClipboardCheck, AlertCircle } from "lucide-react";

interface AdminMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [messagesList, setMessagesList] = useState<AdminMessage[]>([]);
  const [fetchingMessages, setFetchingMessages] = useState(false);

  // Fetch registered messages from Node.js server
  const fetchMessages = async () => {
    try {
      setFetchingMessages(true);
      const res = await fetch("/api/messages");
      if (res.ok) {
        const data = await res.json();
        setMessagesList(data.messages || []);
      }
    } catch (e) {
      console.error("Failed to load records from backend:", e);
    } finally {
      setFetchingMessages(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg("Please fill in all mandatory fields.");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");
      setSuccessMsg("");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setSuccessMsg(result.message || "Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
        // Refresh local memory inbox display instantly
        fetchMessages();
      } else {
        setErrorMsg(result.error || "An unexpected error occurred. Please try again.");
      }
    } catch (err: any) {
      setErrorMsg("Failed to communicate with portfolio backend service. Please check connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#080b11] relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Head header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/40 border border-blue-900/50 rounded-full text-blue-400 text-xs font-mono tracking-wider">
            <Send size={12} className="animate-pulse" />
            <span>CONNECT WITH ME DIRECTLY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Send a Message
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 text-base sm:text-lg">
            Do you have questions about my availability, previous hackathon ranks, or socket chat code? Leave a note below.
          </p>
        </div>

        {/* Master dual split container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Submission Form Section */}
          <div className="lg:col-span-7 bg-[#0b0f19] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-bold text-white font-mono flex items-center">
              <Mail className="text-blue-500 mr-2" size={18} />
              Interactive Mailroom
            </h3>

            {successMsg && (
              <div className="p-4 bg-green-950/40 border border-green-800/80 rounded-xl text-green-400 text-sm flex items-start space-x-2">
                <ClipboardCheck size={18} className="shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-4 bg-red-950/40 border border-red-800/80 rounded-xl text-red-400 text-sm flex items-start space-x-2">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-450 uppercase tracking-wider mb-2">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-[#07090e]/80 border border-gray-800 hover:border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-450 uppercase tracking-wider mb-2">
                    E-mail Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full bg-[#07090e]/80 border border-gray-800 hover:border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-gray-450 uppercase tracking-wider mb-2">
                  Subject Line
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Internship Interview Invitation"
                  className="w-full bg-[#07090e]/80 border border-gray-800 hover:border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-gray-450 uppercase tracking-wider mb-2">
                  Message Details <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Hey Mohith, we viewed your Google Hackathon rank and socket chat project..."
                  className="w-full bg-[#07090e]/80 border border-gray-800 hover:border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-sm font-semibold text-white rounded-xl active:translate-y-0.5 disabled:opacity-50 transition-all duration-150 shadow-md cursor-pointer"
              >
                {loading ? "Transmitting..." : "Transmit Broadcast"}
                <Send size={15} className="ml-2" />
              </button>
            </form>
          </div>

          {/* Simulated Live Broadcast Stream (Full-stack Proof) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0c101d] to-[#080b11] border border-gray-800 rounded-3xl p-6 lg:p-8 space-y-6 flex flex-col justify-between self-stretch">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white font-mono flex items-center">
                  <Inbox className="text-purple-400 mr-2" size={16} />
                  Live Memory Box (Preview)
                </h3>
                <button
                  onClick={fetchMessages}
                  disabled={fetchingMessages}
                  className="text-gray-500 hover:text-white p-1 rounded hover:bg-gray-800/40 transition disabled:opacity-40"
                  title="Force Refresh Mailbox State"
                >
                  <RefreshCw size={13} className={fetchingMessages ? "animate-spin" : ""} />
                </button>
              </div>
              <p className="text-xs text-gray-400 font-sans">
                These are active records logged dynamically into the in-memory array of our Node.js custom server container.
              </p>

              <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
                {messagesList.length === 0 ? (
                  <div className="p-4 text-center text-gray-650 text-xs font-mono border border-dashed border-gray-800 rounded-xl">
                    No records loaded.
                  </div>
                ) : (
                  messagesList.slice().reverse().map((msg) => (
                    <div
                      key={msg.id}
                      className="p-3.5 bg-[#0b0f19] border border-gray-850 rounded-xl space-y-2 group hover:border-gray-750 transition"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-blue-400 font-semibold truncate max-w-[120px]">{msg.name}</span>
                        <span className="text-gray-500">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs text-gray-200 font-bold truncate">{msg.subject}</p>
                      <p className="text-[11px] text-gray-400 leading-normal line-clamp-2 italic font-mono bg-gray-950/50 p-2 rounded-lg">
                        "{msg.message}"
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-800/50 text-[10px] font-mono text-gray-500 text-center uppercase tracking-wider">
              Secure TLS proxy • Hosted live
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

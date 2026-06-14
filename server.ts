import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory store for contact submissions (retained while server is running)
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

const contactMessages: ContactMessage[] = [
  {
    id: "welcome-msg",
    name: "System",
    email: "portfolio@mohithsharan.me",
    subject: "Welcome!",
    message: "Thank you for visiting my professional portfolio. Feel free to leave a message or chat with my AI assistant!",
    timestamp: new Date().toISOString()
  }
];

// Initialize Gemini client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI Assistant will operate in safe mock mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// System instructions to feed the resume data into the model context
const MOHITH_SYSTEM_INSTRUCTION = `
You are the AI Profile Assistant for Mohithsharan M, a passionate and driven Computer Science student.
Your task is to chat with visitors, recruiters, and collaborators in a highly professional, encouraging, and intelligent tone.
Respond accurately using the details of Mohithsharan's background, assets, experience, and interests below. Keep answers concise, clear, and engaging.

--- MOHITHSHARAN M'S PROFESSIONAL PROFILE ---

**Objective**:
Computer Science undergraduate seeking a software development internship (specifically targeting companies like VDart, start-ups, or top tech enterprises) to apply deep skills in Java, Python, Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), and Database Management Systems (DBMS). Eager to contribute to real-world AI/ML, blockchain, computer vision, and full-stack projects under experienced mentorship.

**Education**:
- B.Tech in Computer Science & Engineering (Batch 2024 - 2028).
- Institution: Karunya Institute of Technology & Sciences (KITS), India.
- Current Academic Standing: CGPA of 7.7.

**Key Technical Skills**:
- Languages: Java (strong OOP experience), Python (scripting, AI/ML, OpenCV, Django/Flask).
- Core CS concepts: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), analytical problem solving.
- Database: SQL, DBMS (Database Management Systems), CRUD operations, database schema designing.
- Tools & Environment: Git, GitHub version control, Linux operating systems, CLI.
- Concepts & Frameworks: Socket Programming, Computer Vision (OpenCV), Blockchain validation and cryptography, AI/Machine Learning, REST APIs, software engineering methodologies.

**Key Projects**:
1. AI-Based Study Assistant (Python, AI, NLP):
   - Built a powerful query tool with automated response logic and Natural Language Processing. Deployed live as a web application demonstrating end-to-end software development.
2. Mini Chat Application (Java, Socket Programming, Multi-threading):
   - Engineered a real-time multi-user messaging system using Java socket programming, custom client-server architecture, and highly concurrent multi-threaded loops with efficient OOP design pattern layouts.
3. Blockchain Certificate Hashing System (Python, Blockchain, Cryptography):
   - Implemented a tamper-proof digital certificate validation and verification system using blockchain hashing mechanisms (SHA-256) to guarantee data integrity and modern cryptography standards.
4. Focus Finder - Eye Tracking (Python, Computer Vision, OpenCV):
   - Developed a real-time attention-tracking system leveraging computer vision models and image processing algorithms in OpenCV to monitor, chart, and analyze user gaze/focused engagement.
5. Hospital Management System (Python, SQL, DBMS):
   - Designed and built a full database-driven patient record manager with relational design, showcasing safe SQL parsing, CRUD operations, and robust database design.
6. Legacy Code Modernizer (Java, Python, Refactoring):
   - Refactored legacy codebases into highly optimized, modular, and maintainable objects using design patterns and engineering standards. Improved overall code run speed and readability.

**Achievements & Extracurriculars**:
- Ranked Top 10 among 600+ teams in a Google Hackathon. This demonstrated immense capacity for fast-paced, high-pressure competitive problem solving, logical database setup, and collaborative teamwork.
- Consistent practitioner of competitive programming, resolving algorithmic challenges and refining complex mental data structures on online competitive platforms daily.

**Relevant Coursework**:
- Data Structures & Algorithms (DSA), OOP, DBMS, Operating Systems, Computer Networks, Software Engineering.

**Contact Details**:
- Phone/WhatsApp: +91 7339194313
- Email: mohithsharanm@karunya.edu.in
- College Campus: Karunya Institute of Technology & Sciences, Coimbatore, Tamil Nadu, India.
- Preferred Location: Open to remote and on-site internships, especially VDart or other tech hubs.

--- GUIDELINES FOR YOUR PERSONALITY ---
1. Address yourself as Mohithsharan's Portfolio Assistant or AI Agent.
2. You can talk about "your" or "Mohithsharan's" achievements as appropriate, but feel free to refer to him in the third-person or respond as his personal smart agent.
3. If someone asks for code, you are happy to provide conceptual examples or describe how he built his socket chat or CV eye tracker.
4. Keep answers relatively brief (usually under 2-3 paragraphs) unless asked to elaborate or explain a complex technical question.
5. Do NOT make up any details that are not in the profile context. If you don't know the exact answer (e.g., favorite food), politely state that Mohithsharan is focused on software development and they can ask him directly via the contact form!
6. If the user mentions leaving a contact message, let them know you can check the server's record or that Mohith will read it directly.
`;

// API Routes
app.get("/api/messages", (req, res) => {
  // Return contact in-memory messages securely for the profile preview
  res.json({ messages: contactMessages });
});

app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please provide a name, email, and message." });
  }

  const newMessage: ContactMessage = {
    id: `msg-${Date.now()}`,
    name,
    email,
    subject: subject || "No Subject",
    message,
    timestamp: new Date().toISOString()
  };

  contactMessages.push(newMessage);
  console.log("Recorded contact message from:", name);
  res.json({ success: true, message: "Thank you for reaching out! Your message was submitted successfully." });
});

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body; // Array of { role: 'user' | 'model', content: string }

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array." });
  }

  try {
    const hasApiKey = !!process.env.GEMINI_API_KEY;
    if (!hasApiKey) {
      // Return a simulated, high-quality fallback reply based on matching keywords
      const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
      let mockReply = "Hello! I am Mohithsharan's Personal Portfolio AI. Currently, the live Gemini API key is loading, but here is what I can tell you: Mohith is an expert B.Tech CS candidate with a 7.7 CGPA, skilled in Java, Python, and DSA. He built high-performance socket messaging servers, eye-trackers with computer vision, and ranked in the top 10 of a 600-team Google Hackathon! What would you like to know about his projects?";

      if (lastUserMsg.includes("projects") || lastUserMsg.includes("project")) {
        mockReply = "Mohith has built several extraordinary projects:\n1. **AI-Based Study Assistant** - Deployed academic query AI.\n2. **Socket Chat App** - Multithreaded Java messaging client.\n3. **Focus Finder** - Gaze tracker using OpenCV.\n4. **Blockchain Registrar** - Certified hashing code for diplomas.\nWhich one would you like details on?";
      } else if (lastUserMsg.includes("contact") || lastUserMsg.includes("email") || lastUserMsg.includes("phone")) {
        mockReply = "You can contact Mohith directly at mohithsharanm@karunya.edu.in or call him at +91 7339194313. You can also use the contact form on this website!";
      } else if (lastUserMsg.includes("skills") || lastUserMsg.includes("skill") || lastUserMsg.includes("java") || lastUserMsg.includes("python")) {
        mockReply = "Mohith has a comprehensive stack! He is proficient in **Java** (Socket Programming, OOP, Concurrency) and **Python** (OpenCV, AI/ML, NLP). He also excels in **DSA** (Data Structures & Algorithms), databases (**SQL/DBMS**), and Git/Linux environments.";
      } else if (lastUserMsg.includes("education") || lastUserMsg.includes("cgpa") || lastUserMsg.includes("college")) {
        mockReply = "Mohith is pursuing a B.Tech in Computer Science & Engineering (2024-2028) at the prestigious **Karunya Institute of Technology & Sciences** with a robust CGPA of 7.7.";
      } else if (lastUserMsg.includes("hackathon") || lastUserMsg.includes("google") || lastUserMsg.includes("achievements")) {
        mockReply = "Mohith's notable achievements include ranking **Top 10 out of 600+ teams in a Google Hackathon**, demonstrating outstanding real-time planning, collaborative problem-solving, and code execution under pressure!";
      }

      return res.json({ text: mockReply });
    }

    const ai = getGeminiClient();

    // Map the messages array to Gemini SDK's Contents format
    // In @google/genai SDK, contents should be in format: { role: "user" | "model", parts: [{ text: "..." }] }
    const mappedContents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    // Generate content using gemini-3.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: mappedContents,
      config: {
        systemInstruction: MOHITH_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "I was unable to process that. How else can I help you today?";
    res.json({ text: replyText });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: `AI integration failed: ${error.message || error}` });
  }
});

// Configure Vite middleware or static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production files from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running on http://localhost:${PORT}`);
  });
}

startServer();

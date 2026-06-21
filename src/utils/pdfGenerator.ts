import { jsPDF } from "jspdf";

export function generateResumePDF() {
  // Create PDF on A4 portrait, measurements in mm (width 210, height 297)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const leftMargin = 15;
  const rightMargin = 210 - 15;
  const printWidth = rightMargin - leftMargin; // 180mm
  let y = 14; // Current Y pointer in mm

  // Helper function to set primary deep blue accent color
  const setPrimaryColor = () => {
    doc.setTextColor(26, 54, 93); // #1A365D
  };

  // Helper function to set charcoal body text color
  const setBodyColor = () => {
    doc.setTextColor(31, 41, 55); // #1F2937 (off-black)
  };

  // Helper function to set secondary muted gray color
  const setMutedColor = () => {
    doc.setTextColor(75, 85, 99); // #4B5563
  };

  // --- HEADER SECTION ---
  // Name
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(24);
  setPrimaryColor();
  doc.text("MOHITHSHARAN M", pageWidth / 2, y, { align: "center" });
  y += 6.5;

  // Contact Details Line
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(10.5);
  setBodyColor();
  
  const emailText = "mohithsharanm@karunya.edu.in";
  const phoneText = "7339194313";
  const linkedinLabel = "LinkedIn";
  const githubLabel = "GitHub / Portfolio";
  
  const separator = "   |   ";
  const contactString = `${emailText}${separator}${phoneText}${separator}${linkedinLabel}${separator}${githubLabel}`;
  
  doc.text(contactString, pageWidth / 2, y, { align: "center" });

  // Add click targets (clickable links) for LinkedIn & GitHub labels
  // We can locate them approximately dynamically
  const textWidth = doc.getTextWidth(contactString);
  const startX = (pageWidth - textWidth) / 2;

  // Locate LinkedIn
  const beforeLinkedin = `${emailText}${separator}${phoneText}${separator}`;
  const linkedInOffset = doc.getTextWidth(beforeLinkedin);
  const linkedinWidth = doc.getTextWidth(linkedinLabel);
  doc.link(
    startX + linkedInOffset,
    y - 3.5,
    linkedinWidth,
    4.5,
    { url: "https://www.linkedin.com/in/mohithsharan-m-75073b352/" }
  );

  // Locate GitHub
  const beforeGithub = `${beforeLinkedin}${linkedinLabel}${separator}`;
  const githubOffset = doc.getTextWidth(beforeGithub);
  const githubWidth = doc.getTextWidth(githubLabel);
  doc.link(
    startX + githubOffset,
    y - 3.5,
    githubWidth,
    4.5,
    { url: "https://github.com/mohithsharan-50" }
  );

  y += 3.5;

  // Divider Line under contacts
  doc.setDrawColor(26, 54, 93);
  doc.setLineWidth(0.4);
  doc.line(leftMargin, y, rightMargin, y);
  y += 7.5;

  // Helper to render a section heading with horizontal line
  const renderSectionHeader = (title: string) => {
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11.5);
    setPrimaryColor();
    doc.text(title, leftMargin, y);
    y += 1.8;
    
    // Thin horizontal line
    doc.setDrawColor(26, 54, 93);
    doc.setLineWidth(0.35);
    doc.line(leftMargin, y, rightMargin, y);
    y += 4.5;
  };

  // --- EXECUTIVE SUMMARY ---
  renderSectionHeader("EXECUTIVE SUMMARY");
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9.5);
  setBodyColor();
  
  const summaryText = 
    "Computer Science undergraduate with strong foundational skills in Java, Python, C, SQL, DSA, OOP, and DBMS, " +
    "seeking opportunities in software development and AI-driven applications. Experienced in AI/ML, blockchain, " +
    "computer vision, and backend systems. Skilled in problem-solving, collaborative development, and software " +
    "engineering best practices. Eager to contribute technical expertise and adaptability in a professional development " +
    "environment.";
    
  const wrappedSummary = doc.splitTextToSize(summaryText, printWidth);
  doc.text(wrappedSummary, leftMargin, y, { lineHeightFactor: 1.25 });
  y += (wrappedSummary.length * 4.2) + 3.5;


  // --- TECHNICAL SKILLS ---
  renderSectionHeader("TECHNICAL SKILLS");
  doc.setFontSize(9.5);

  const col1X = leftMargin;
  const col2X = leftMargin + 85;

  // Column 1 Skills
  let skillsY = y;
  
  // Row 1: Languages vs AI/ML & Tech
  doc.setFont("Helvetica", "bold");
  setBodyColor();
  doc.text("Languages: ", col1X, skillsY);
  const langWidth = doc.getTextWidth("Languages: ");
  doc.setFont("Helvetica", "normal");
  doc.text("Java, Python, C, SQL", col1X + langWidth, skillsY);

  doc.setFont("Helvetica", "bold");
  doc.text("AI/ML & Tech: ", col2X, skillsY);
  const aiWidth = doc.getTextWidth("AI/ML & Tech: ");
  doc.setFont("Helvetica", "normal");
  doc.text("AI/ML, Computer Vision, Blockchain,", col2X + aiWidth, skillsY);
  skillsY += 4.2;

  // Row 2: Databases vs AI/ML continuation (REST APIs etc)
  doc.setFont("Helvetica", "bold");
  doc.text("Databases: ", col1X, skillsY);
  const dbWidth = doc.getTextWidth("Databases: ");
  doc.setFont("Helvetica", "normal");
  doc.text("SQL, DBMS, CRUD Operations", col1X + dbWidth, skillsY);

  doc.setFont("Helvetica", "normal");
  doc.text("REST APIs, Socket Programming, OOP, DSA", col2X + aiWidth, skillsY);
  skillsY += 4.2;

  // Row 3: Tools vs Soft Skills
  doc.setFont("Helvetica", "bold");
  doc.text("Tools: ", col1X, skillsY);
  const toolsWidth = doc.getTextWidth("Tools: ");
  doc.setFont("Helvetica", "normal");
  doc.text("Git & GitHub, Version Control, Linux / OS", col1X + toolsWidth, skillsY);

  doc.setFont("Helvetica", "bold");
  doc.text("Soft Skills: ", col2X, skillsY);
  const softWidth = doc.getTextWidth("Soft Skills: ");
  doc.setFont("Helvetica", "normal");
  doc.text("Communication, Teamwork, Problem", col2X + softWidth, skillsY);
  skillsY += 4.2;

  // Row 4: Empty left vs Soft Skills continued
  doc.setFont("Helvetica", "normal");
  doc.text("Solving, Time Management, Adaptability, Analytical", col2X + softWidth, skillsY);
  skillsY += 4.2;
  doc.text("Thinking", col2X + softWidth, skillsY);

  y = skillsY + 7.5;


  // --- PROFESSIONAL EXPERIENCE ---
  renderSectionHeader("PROFESSIONAL EXPERIENCE");
  
  // Job Title / Header line
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(10);
  setPrimaryColor();
  doc.text("Karunya Institute of Technology & Sciences", leftMargin, y);
  
  doc.setFont("Helvetica", "normal");
  setBodyColor();
  const titlePart2Width = doc.getTextWidth("Karunya Institute of Technology & Sciences");
  doc.text("  |  Academic Projects  |  2024 – Present", leftMargin + titlePart2Width, y);
  
  // Role
  const roleText = "Role: Project Contributor";
  const roleWidth = doc.getTextWidth(roleText);
  doc.text(roleText, rightMargin - roleWidth, y);
  y += 4.5;

  // Responsibilities bold header
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9.5);
  setBodyColor();
  doc.text("Responsibilities:", leftMargin, y);
  y += 4.5;

  // bullet column settings
  const bul1X = leftMargin + 2;
  const text1X = leftMargin + 5;
  const bul2X = leftMargin + 92;
  const text2X = leftMargin + 95;
  const itemWidth = 83; // spacing for half-column list items

  // Array of responsibilities (10 items splits into 5 rows of 2 columns)
  const responsibilities = [
    "Developed software engineering & AI projects using Java and Python",
    "Implemented blockchain-based verification systems for data integrity",
    "Built backend systems with SQL databases and CRUD functionalities",
    "Refactored and optimized legacy codebases for maintainability",
    "Applied OOP concepts and DSA principles across all development tasks",
    "Collaborated on problem-solving and project execution in hackathons",
    "Designed real-time applications using socket programming & multi-threading",
    "Utilized Git & GitHub for version control and project management",
    "Worked on AI/ML and computer vision projects with NLP and OpenCV",
    "Demonstrated software engineering best practices through scalable code"
  ];

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8.5);

  for (let i = 0; i < 5; i++) {
    const r1 = responsibilities[i * 2];
    const r2 = responsibilities[i * 2 + 1];

    // Left Col bullet
    doc.text("•", bul1X, y);
    const wr1 = doc.splitTextToSize(r1, itemWidth);
    doc.text(wr1, text1X, y, { lineHeightFactor: 1.15 });

    // Right Col bullet
    doc.text("•", bul2X, y);
    const wr2 = doc.splitTextToSize(r2, itemWidth);
    doc.text(wr2, text2X, y, { lineHeightFactor: 1.15 });

    // Calc height
    const maxLines = Math.max(wr1.length, wr2.length);
    y += (maxLines * 3.5) + 1.2;
  }

  y += 1.8;

  // Impact header
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9.5);
  setBodyColor();
  doc.text("Impact:", leftMargin, y);
  y += 4.5;

  // Impact bullet points (5 points - let's render them in left/right configuration or simple list)
  const impacts = [
    "Built 6+ end-to-end projects across AI, blockchain, and backend domains",
    "Improved code maintainability through structured refactoring approaches",
    "Ranked Top 10 among 600+ teams in Google Hackathon",
    "Strengthened skills in DBMS, APIs, multi-threading, and computer vision",
    "Developed & deployed live AI-powered study assistant web application"
  ];

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8.5);

  // We have 5 items. Let's render 1, 2, 3 as Col 1, and 4, 5 as Col 2 to balance space!
  const leftImpacts = [impacts[0], impacts[2], impacts[4]];
  const rightImpacts = [impacts[1], impacts[3]];

  let impactY = y;
  for (let i = 0; i < 3; i++) {
    const li = leftImpacts[i];
    doc.text("•", bul1X, impactY);
    const wli = doc.splitTextToSize(li, itemWidth);
    doc.text(wli, text1X, impactY, { lineHeightFactor: 1.15 });

    let rightLinesHeight = 0;
    if (i < 2) {
      const ri = rightImpacts[i];
      doc.text("•", bul2X, impactY);
      const wri = doc.splitTextToSize(ri, itemWidth);
      doc.text(wri, text2X, impactY, { lineHeightFactor: 1.15 });
      rightLinesHeight = wri.length;
    }

    const maxLines = Math.max(wli.length, rightLinesHeight);
    impactY += (maxLines * 3.5) + 1.2;
  }

  y = impactY + 3.5;


  // --- EDUCATION ---
  renderSectionHeader("EDUCATION");
  doc.setFontSize(9.5);

  // Course Name
  doc.setFont("Helvetica", "bold");
  setPrimaryColor();
  doc.text("B.Tech in Computer Science & Engineering", leftMargin, y);

  // Expected Date
  doc.setFont("Helvetica", "bold");
  setPrimaryColor();
  const expectedText = "Expected: 2028";
  const expectedWidth = doc.getTextWidth(expectedText);
  doc.text(expectedText, rightMargin - expectedWidth, y);
  y += 4.5;

  // Institute name & details
  doc.setFont("Helvetica", "normal");
  setBodyColor();
  doc.text("Karunya Institute of Technology & Sciences  |  CGPA: 7.7", leftMargin, y);
  y += 7.5;


  // --- AWARDS & ACCOMPLISHMENTS ---
  renderSectionHeader("AWARDS & ACCOMPLISHMENTS");
  doc.setFontSize(8.5);

  const awards = [
    "Ranked Top 10 among 600+ teams in Google Hackathon",
    "Built multiple real-world projects involving AI/ML, Blockchain, Computer Vision",
    "Active practitioner of Competitive Programming and DSA challenges",
    "Hands-on experience with backend systems, REST APIs, and software engineering",
    "Developed & deployed an AI-Based Study Assistant application"
  ];

  // Let's render in 2 unbalanced columns or a beautifully spaced list.
  // With 5 items we can render them in 2 columns:
  const leftAwards = [awards[0], awards[2], awards[4]];
  const rightAwards = [awards[1], awards[3]];

  let awardsY = y;
  for (let i = 0; i < 3; i++) {
    const la = leftAwards[i];
    doc.text("•", bul1X, awardsY);
    const wla = doc.splitTextToSize(la, itemWidth);
    doc.text(wla, text1X, awardsY, { lineHeightFactor: 1.15 });

    let rightLinesHeight = 0;
    if (i < 2) {
      const ra = rightAwards[i];
      doc.text("•", bul2X, awardsY);
      const wra = doc.splitTextToSize(ra, itemWidth);
      doc.text(wra, text2X, awardsY, { lineHeightFactor: 1.15 });
      rightLinesHeight = wra.length;
    }

    const maxLines = Math.max(wla.length, rightLinesHeight);
    awardsY += (maxLines * 3.5) + 1.2;
  }

  // Save the PDF!
  doc.save("Mohithsharan_M_Resume.pdf");
}

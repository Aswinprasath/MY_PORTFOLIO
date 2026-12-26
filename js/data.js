/* =====================================================================
   SITE DATA — the ONLY file you need to edit to change content.
   • Anything in [EDIT: ...] brackets is a placeholder: replace it.
   • To REMOVE an item, delete its { ... } block (and the trailing comma).
   • To ADD an item, copy a block, paste it below, and change the text.
   • Leave a link as "" to hide it. Never leave a broken URL.
   ===================================================================== */
window.SITE = {
  /* ---------- 1. PERSONAL INFO ---------- */
  name: "Aswin Prasath M",
  shortName: "Aswin Prasath",
  tagline:
    "Frontend Development · Full-Stack Development · Building for the Web",
  location: "Coimbatore, India",
  email: "gowthamginju9524@gmail.com",

  intro:
    "I'm a Computer Science student focused on frontend and full-stack development. I enjoy building web projects, exploring modern technologies, and continuously improving my development skills.",

  /* Social links: add a full URL to activate a button. Add/remove rows freely. */
  socials: [
    { label: "GitHub", url: "https://github.com/Aswinprasath" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/link-aswinprasath/",
    },
    { label: "Instagram", url: "https://www.instagram.com/aswin_ax0/" },
  ],

  /* Words that float inside the hero constellation (keep to ~7) */
  words: [
    "frontend",
    "JavaScript",
    "React",
    "coding",
    "web",
    "full-stack",
    "innovation",
  ],

  /* ---------- 2. ABOUT ---------- */

  about: {
    story: [
      "I'm Aswin Prasath, a Computer Science student specializing in Artificial Intelligence and Data Science at Karpagam University, Coimbatore.",

      "I'm interested in building practical web applications and turning ideas into working solutions. My primary focus is frontend and full-stack development, and I'm currently strengthening my skills in JavaScript, React, Node.js, and modern web technologies.",
    ],

    philosophy:
      "Keep learning, build with purpose, and improve with every project.",

    different: [
      {
        title: "Practical Thinking",
        text: "I enjoy understanding problems and exploring ways to turn ideas into useful web applications.",
      },
      {
        title: "Continuous Learning",
        text: "I believe in learning through practice, exploring new technologies, and improving with every project.",
      },
      {
        title: "Design Awareness",
        text: "My UI/UX background helps me consider usability and create clear, user-friendly interfaces.",
      },
    ],

    beyond: [
      "Continuous Learning",
      "Programming",
      "Language Learning",
      "Tech Exploration",
      "Knowledge Sharing",
    ],

    inspiration:
      "I believe that consistent learning, practical experience, and small improvements create lasting progress.",
  },

  /* ---------- 3. SKILLS (accordion on About page) ---------- */

  skills: [
    {
      title: "Frontend Development",
      text: "Building responsive and user-friendly web interfaces while developing my skills in modern frontend technologies.",
      tags: [
        "HTML",
        "CSS",
        "JavaScript (Beginner)",
        "React.js (Learning)",
        "Responsive Design",
        "Component-Based Development",
      ],
    },
    {
      title: "Backend & Full-Stack Development",
      text: "Exploring backend development, server-side programming, and database integration to understand how full-stack applications work.",
      tags: [
        "Node.js (Learning)",
        "MongoDB",
        "REST API Fundamentals",
        "Full-Stack Development (Learning)",
      ],
    },
    {
      title: "Programming Languages",
      text: "Building programming fundamentals and problem-solving abilities through regular practice.",
      tags: ["Python (Basic)", "C", "C++", "JavaScript (Beginner)"],
    },
    {
      title: "UI/UX & Design",
      text: "Applying design fundamentals to create clear, accessible, and user-friendly interfaces.",
      tags: ["Figma", "Wireframing", "Prototyping", "Design Thinking", "Canva"],
    },
    {
      title: "Tools & Productivity",
      text: "Using version control and productivity tools to support development and everyday work.",
      tags: ["Git", "GitHub", "Microsoft Excel", "Microsoft Word"],
    },
    {
      title: "Currently Exploring",
      text: "Continuously expanding my knowledge through hands-on practice and personal development projects.",
      tags: [
        "Advanced JavaScript",
        "React.js",
        "Node.js",
        "Full-Stack Projects",
        "AI & Data Science Fundamentals",
      ],
    },
  ],

  /* ---------- 4. PROJECTS ----------
     category : used by the Category filter
     tech     : used by the Technology filter (exact spelling = same filter)
     image    : path like "assets/projects/satquery.jpg" (16:10 works best) or "" for generated art
     hue      : 0–360, colours the generated cover art when there is no image
     github / demo : full URLs or ""
     featured : true = also shown on the Home page                                   */

  projects: [
    {
      title: "Travel App",
      category: "UI/UX",
      year: "2025",
      hue: 215,
      featured: true,
      summary:
        "A 47-screen travel application concept designed in Figma, featuring detailed user flows, interactive prototypes, reusable components, and error states. Created as a UI/UX showcase rather than a production application. Used plugins such as Iconify, LottieFiles, and Animate Text. AI was used only for content references, not for the design.",
      tech: ["Figma", "UI/UX Design", "Prototyping", "Mobile App Design"],
      outcome:
        "Developed practical experience in wireframing, prototyping, visual consistency, accessibility considerations, and end-to-end interface design.",
      image:
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/d3fe85108953861.5fc8e28a67a92.jpg",
      imageAlt: "Travel app UI/UX concept designed in Figma",
      demo: "https://www.figma.com/proto/0ZKBztEF52EWwkrJ5aDgof/FirstAppTravel?page-id=0%3A1&node-id=235-3870&p=f&viewport=-2240%2C-567%2C0.5&t=OlL0lb6qxbiqRwQ2-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=237%3A4191",
    },
    {
      title: "WhatsApp Pages",
      category: "UI/UX",
      year: "2025",
      hue: 86,
      featured: true,
      summary:
        "A WhatsApp-inspired interface concept featuring seven connected screens, covering the user journey from login to the chat dashboard. Designed as a Figma prototype to explore familiar messaging layouts and user interactions, rather than a fully functional application.",
      tech: ["Figma", "Auto Layout", "Prototyping", "UI Design", "Animations"],
      outcome:
        "Practiced multi-screen interface design, consistent layouts, prototyping, and recreating familiar messaging experiences.",
      image:
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400/fb5e39146336587.62aecc632c13c.png",
      imageAlt: "WhatsApp-inspired multi-screen interface design",
      demo: "https://www.figma.com/proto/tP00bjiyLzP6u3pxBKOvnP/Untitled?page-id=0%3A1&node-id=2-414&p=f&viewport=205%2C240%2C0.21&t=kkeKwDC2ExEBZkZV-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2",
    },
    {
      title: "LittleSteps - Childcare",
      category: "Web",
      year: "2025",
      hue: 265,
      featured: true,
      summary:
        "A childcare platform concept connecting working parents with verified daycare centers and caregivers offering flexible childcare services around the clock. Developed with AI-assisted tools and customized to shape the platform's user experience.",
      tech: [
        "AI-Assisted Development",
        "Frontend Customization",
        "UI Implementation",
        "Web Development",
      ],
      outcome:
        "Explored how a centralized web platform can make childcare discovery and service information more accessible to parents.",
      image:
        "https://cdn.photo2url.com/uploads/2026/12/6f536df2-c720-4aee-b016-769728443e9f.jpg",
      imageAlt: "LittleSteps childcare platform",
      github: "https://github.com/Aswinprasath/littlesteps-childcare/",
      demo: "https://littlestepscare.netlify.app/",
    },
    {
      title: "Poster Design",
      category: "Design",
      year: "2025",
      hue: 265,
      featured: false,
      summary:
        "A music festival poster created using Adobe Express, focusing on visual hierarchy, typography, color combinations, and layout to present event information in an engaging way.",
      tech: [
        "Adobe Express",
        "Typography",
        "Layout Design",
        "Color Composition",
      ],
      outcome:
        "Practiced visual communication and poster composition by combining typography, colors, and event information into a clear design.",
      image: "https://tinyurl.com/355wfs47",
      imageAlt: "Music festival poster designed using Adobe Express",
      demo: "https://new.express.adobe.com/id/urn:aaid:sc:AP:6a79c854-fe2f-47f3-89ba-d2b5bf23a574?invite=true&accept=true%3Fpreload%3Dsharesheet&promoid=Z2G1FQKR&mv=other",
    },
    {
      title: "Cover Image",
      category: "Design",
      year: "2026",
      hue: 190,
      featured: false,
      summary:
        "A personal LinkedIn background cover designed in Figma. The single-image design focuses on clear typography, balanced composition, and a consistent visual identity.",
      tech: ["Figma", "Graphic Design", "Typography", "Visual Composition"],
      outcome:
        "Applied design principles to create a clean and professional graphic for personal branding.",
      image:
        "https://cdn.photo2url.com/uploads/2026/12/16cbd79f-be79-45de-acdf-29e0b45bad3f.png",
      imageAlt: "Personal LinkedIn cover image designed in Figma",
      demo: "https://www.figma.com/design/rFG67DcPYWBAzWnSyPktq5/Untitled?node-id=0-1&t=6dL0XSfs3iAPzN7B-1",
    },
  ],

  /* ---------- 5. EDUCATION (Education page, detailed rows) ---------- */
  education: [
    {
      period: "2025 - 2028",
      title: "B.Sc (Artificial Intelligence and Data Science)",
      org: "Karpagam Academy of Higher Education",
      text: "Actively studying and focusing on building strong skills in programming (languages like C,C++, Python), artificial intelligence, data analysis, and modern computational tools. Currently Scoring: 8",
    },
    {
      period: "2024 - 2025",
      title: "Higher Secondary",
      org: "State Board",
      text: "Completed higher secondary education with a focus on Computer Science, gaining foundational knowledge in programming, algorithms, and computer fundamentals. Scored 75% and graduated in 2025.",
    },
  ],

  /* ---------- 6. JOURNEY (timeline on Education page) ---------- */

  journey: [
    {
      when: "2024–2025",
      title: "Higher Secondary Education",
      text: "Completed higher secondary education with Computer Science, building an initial foundation in programming and technology.",
    },
    {
      when: "2025–2028 (ONGOING) ",
      title: "B.Sc. Computer Science",
      text: "Pursuing a degree specializing in Artificial Intelligence and Data Science at Karpagam University, while developing skills in programming and web development.",
    },
    {
      when: "Oct – Nov 2025",
      title: "UI/UX Design Training",
      text: "Completed a 30-day training program covering Figma, wireframing, prototyping, design thinking, and user experience fundamentals.",
    },
    {
      when: "Apr – Jul 2026",
      title: "Full Stack Web Development Intern — Unified Mentor",
      text: "Contributed to web application development, gaining hands-on experience with frontend and backend technologies, real-world projects, and collaborative development practices.",
    },
    {
      when: "May – Jun 2026",
      title: "Full Stack Web Development Intern — Shyoski IT Services",
      text: "Gained practical experience in frontend and backend web development, applying technical knowledge to development tasks while strengthening coding and problem-solving skills.",
    },
    {
      when: "May 2026",
      title: "AI-Assisted Full Stack Development Intern — INFOCS Technologies",
      text: "Completed a 15-day On-Site intensive internship covering frontend and backend development, database integration, modern web technologies, and AI-enabled web applications.",
    },
  ],

  /* ---------- 7. CERTIFICATIONS & ACHIEVEMENTS ----------
     file : path to a certificate PDF/image in assets/certs/ or ""
     url  : verification link or ""                                              */

  certifications: [
    {
      year: "2026",
      type: "Course",
      title: "JavaScript Bootcamp – 3 Days",
      issuer: "LetsUpgrade",
      text: "Completed a 3-day bootcamp covering JavaScript fundamentals, variables, functions, DOM manipulation, and basic application logic.",
      file: "https://media.licdn.com/dms/image/v2/D4E2DAQHfBy8RCiauAQ/profile-treasury-image-shrink_1280_1280/B4EZxZoY2mHgAQ-/0/1771030288345?e=1798801200&v=beta&t=gvK722TFhbNrisy-z1h0nqGBZls6wyxridxpv9Ui7eg",
      url: "",
    },
    {
      year: "2026",
      type: "Course",
      title: "SQL Bootcamp – 3-Day Online Course",
      issuer: "LetsUpgrade",
      text: "Completed an intensive bootcamp covering SQL queries, data manipulation, and basic database management.",
      file: "https://media.licdn.com/dms/image/v2/D562DAQGn53h5gQ8R2A/profile-treasury-image-shrink_1280_1280/B56ZwwkR5oHUAQ-/0/1770341345045?e=1798801200&v=beta&t=fy78wnZCNQBm1zcPvJRKDvB3b-RF7Y1VEaEux548zW0",
      url: "",
    },
    {
      year: "2026",
      type: "Internship",
      title: "Full Stack Web Development Intern",
      issuer: "Unified Mentor Private Limited",
      text: "Completed a three-month internship in full-stack web development.",
      file: "https://cdn.photo2url.com/uploads/2026/12/471dc83f-8863-48e6-9293-710f080a4fdd.jpg",
      url: "https://unifiedmentor.com/verify-certificate/UMID17042689374",
      featured: true,
    },
    {
      year: "2026",
      type: "Internship",
      title: "Full Stack Web Development Intern",
      issuer: "Shyoski IT Services",
      text: "Completed a full-stack web development internship, gaining practical exposure to frontend and backend technologies.",
      file: "https://cdn.photo2url.com/uploads/2026/12/d5f60d62-2a9a-4520-a655-b7090025f3bf.png",
      url: "",
    },
    {
      year: "2026",
      type: "Internship",
      title: "Full Stack Web Development with AI",
      issuer: "INFOCS Technologies",
      text: "Completed an internship exploring full-stack web development and AI-assisted application development.",
      file: "https://cdn.photo2url.com/uploads/2026/12/29ce64c5-c74c-4f2f-b705-e1fb383cdb50.png",
      url: "",
    },
    {
      year: "2026",
      type: "Course",
      title: "Soft Skill Development",
      issuer: "NPTEL",
      text: "Completed the NPTEL Soft Skill Development course.",
      file: "https://nptel.ac.in/noc/E_Certificate/NOC26HS54S65370450903275952",
      url: "",
    },
    {
      year: "2026",
      type: "Language",
      title: "German A1",
      issuer: "NPTEL – SWAYAM, Offered by IIT Madras",
      text: "Completed German A1-level language learning through the NPTEL SWAYAM platform.",
      file: "https://beta.nptel.ac.in/verify/NOC-68TC-E3FG-4D6N0",
      url: "",
      featured: true,
    },
    {
      year: "2026",
      type: "Course",
      title: "Acquiring Data",
      issuer: "FutureSkills Prime",
      text: "Completed the Acquiring Data course.",
      file: "https://media.licdn.com/dms/image/v2/D562DAQFA9FXy0P6I0w/profile-treasury-image-shrink_1280_1280/B56Z6YnK5fG0AY-/0/1780676865906?e=1798801200&v=beta&t=OIq893hm0QuOzkFZ1dPw8ASjA-1ymZm6dEUgDz250EI",
      url: "",
    },
    {
      year: "2025",
      type: "Hackathon",
      title: "Odoo X KAHE Hackathon 26",
      issuer: "Odoo",
      text: "Participated in a 24-hour hackathon.",
      file: "https://cdn.photo2url.com/uploads/2026/12/501b831b-ce5f-449c-8aa6-fb2bd554754a.png",
      url: "",
    },
    {
      year: "2025",
      type: "Hackathon",
      title: "Appreciated Participant – Innovative Hack Fest 25",
      issuer: "Karpagam College of Engineering",
      text: "Participated in the Innovative Hack Fest 25, exploring ideas and collaborative problem-solving through a hackathon.",
      file: "https://media.licdn.com/dms/image/v2/D562DAQH_4daayjjWdQ/profile-treasury-image-shrink_1280_1280/B56Zwwi8NTKYAQ-/0/1770340999383?e=1798801200&v=beta&t=RPb-rhnqqJCKpG-DAmki4L-LSQhD7I3JyeMmWGeOb74",
      url: "",
    },
    {
      year: "2025",
      type: "Hackathon",
      title: "Participant – SRISHTI-VIDYUT'25 Innovation Hackathon",
      issuer: "Karpagam College of Engineering",
      text: "Participated in an innovation hackathon, working on Discover Nexora: AI for Everyday Problem Solving.",
      file: "https://media.licdn.com/dms/image/v2/D562DAQGmpfOcwiSngw/profile-treasury-image-shrink_1280_1280/B56ZwwiXXiGUAQ-/0/1770340848430?e=1798801200&v=beta&t=Z-3AeMRpQ17VNNpc_aaXaQve8PCKz_wTqMi_Pd7SbKQ",
      url: "",
    },
    {
      year: "2025",
      type: "Training",
      title: "UI/UX Design",
      issuer: "NoviTech R&D Pvt. Ltd.",
      text: "Completed a 30-day UI/UX design course covering Figma, user experience, and design fundamentals.",
      file: "https://media.licdn.com/dms/image/v2/D4E2DAQFR93nSvBmvGA/profile-treasury-document-cover-images_480/B4EZrQrdyhHgBM-/0/1764437648658?e=1798801200&v=beta&t=n-_iHfQXJzQe4MCtqBubfsSn3KINNnkAoI4Je84dNMU",
      url: "",
      featured: true,
    },
    {
      year: "2025",
      type: "Workshop",
      title: "Power BI Workshop",
      issuer: "Office Master by be10X",
      text: "Participated in a workshop focused on creating interactive Power BI dashboards with AI-powered features.",
      file: "https://media.licdn.com/dms/image/v2/D4E2DAQGwmIkJIi5tXA/profile-treasury-image-shrink_1280_1280/B4EZokhybfGUAQ-/0/1761549430366?e=1798801200&v=beta&t=5Ri99U4UGYYg9hcukejQh4yXYS3kTq9D7ozyoH-fHrE",
      url: "https://certx.in/certificate/36a28147-6eed-47a5-8342-e5f926ebba61735470",
    },
    {
      year: "2025",
      type: "Masterclass",
      title: "Freedom with AI Masterclass",
      issuer: "Freedom With AI",
      text: "Participated in a masterclass exploring generative AI tools and AI-assisted productivity.",
      file: "https://media.licdn.com/dms/image/v2/D4E2DAQE9DoMSBqRVJw/profile-treasury-image-shrink_1280_1280/B4EZoR4q0oGoAQ-/0/1761236661746?e=1798801200&v=beta&t=c8jAcY3fkq3DXSqrVcRaGQYWwq3S5ti64op-3ToHaqA",
      url: "",
    },
  ],

  /* ---------- 8. RESUME ----------
     Replace assets/resume.pdf with your own file (keep the name), or change `file` below. */
  resume: {
    file: "assets/resume.pdf",
    downloadName: "Aswin-Prasath-M-Resume.pdf",
    updated: "Aug 2026",
  },

  /* ---------- 9. TOOLKIT ---------- */

  toolkit: {
    "Front-end Development": [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Responsive Design",
    ],

    "Back-end & Databases": ["Node.js", "PHP", "MongoDB", "SQL"],

    "Programming Languages": ["JavaScript", "Python", "C", "C++"],

    "Tools & Design": [
      "Git",
      "GitHub",
      "Figma",
      "Canva",
      "VS Code",
      "Microsoft Excel",
    ],

    "AI & Emerging Technologies": [
      "Generative AI Tools",
      "Prompt Engineering",
      "AI-Assisted Development",
      "Artificial Intelligence Fundamentals",
    ],

    "Currently Exploring": [
      "Advanced JavaScript",
      "React.js",
      "Node.js",
      "Full-Stack Development",
      "AI Integration",
    ],
  },
};

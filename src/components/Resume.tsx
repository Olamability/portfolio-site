import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";
import type { jsPDF as JsPDFDocument } from "jspdf";

const SKILL_CATEGORIES = [
  {
    title: "Programming Languages & Query Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "SQL", "GROQ", "HTML5", "CSS3"],
  },
  {
    title: "Frontend & Mobile Development",
    skills: [
      "React.js",
      "Next.js (App Router, Server Components, API Routes)",
      "React Native",
      "Expo",
      "Expo Router",
    ],
  },
  {
    title: "UI Development & Design",
    skills: [
      "Tailwind CSS",
      "NativeWind",
      "Responsive Design",
      "Figma",
      "Wireframing",
      "Prototyping",
      "UI Component Development",
    ],
  },
  {
    title: "Backend, APIs & Databases",
    skills: [
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "Firebase (Firestore)",
      "Sanity CMS",
      "GROQ",
      "Database Design",
      "API Integration",
      "RSS Feed Processing",
    ],
  },
  {
    title: "Authentication, Payments & State Management",
    skills: [
      "Clerk",
      "OAuth",
      "Bearer Token Authentication",
      "Supabase Auth",
      "Stripe",
      "Paystack",
      "Zustand",
      "AsyncStorage",
    ],
  },
  {
    title: "Cloud, Deployment & DevOps Tools",
    skills: [
      "AWS",
      "Vercel",
      "Expo EAS Build",
      "EAS CLI",
      "Git",
      "GitHub",
      "npm",
    ],
  },
  {
    title: "Data Analytics & Reporting",
    skills: [
      "Microsoft Excel (Pivot Tables, XLOOKUP/VLOOKUP, Power Query, Dashboards)",
      "Power BI",
      "Data Cleaning",
      "Data Visualization",
      "Reporting",
    ],
  },
  {
    title: "IT Support & Systems Administration",
    skills: [
      "Ubuntu Linux",
      "Linux CLI",
      "System Diagnostics",
      "systemd",
      "Hardware Troubleshooting",
      "Network Support",
      "HPE ProLiant Server Diagnostics",
      "iLO",
      "CPU/DIMM/PSU Isolation",
    ],
  },
  {
    title: "CMS & Digital Publishing",
    skills: ["WordPress", "Rank Math SEO", "RSS Integrations", "Ad Inserter"],
  },
  {
    title: "Professional Skills",
    skills: [
      "Technical Documentation",
      "Problem-Solving",
      "Project Coordination",
      "Collaboration",
      "Instruction & Training",
      "Adaptability",
    ],
  },
];

const Resume: React.FC = () => {
  const PAGE_BREAK_THRESHOLD_HIGH = 250;
  const PAGE_BREAK_THRESHOLD_LOW = 230;

  const checkPageBreak = (
    doc: JsPDFDocument,
    yPos: number,
    threshold: number,
  ): number => {
    if (yPos > threshold) {
      doc.addPage();
      return 20;
    }
    return yPos;
  };

  const handleDownloadPDF = async () => {
    const { jsPDF } = await import("jspdf");

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // Set font
    doc.setFont("helvetica");

    let yPos = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const lineHeight = 7;
    const sectionSpacing = 10;

    // Header - Name and Title
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("OGUNYANKIN OLUMUYIWA", margin, yPos);
    yPos += 8;

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(
      "Software Engineer | Full-Stack Web & Mobile Developer",
      margin,
      yPos,
    );
    yPos += sectionSpacing;

    // Contact Information
    doc.setFontSize(10);
    doc.text("Nigeria", margin, yPos);
    yPos += 5;
    doc.text("Phone: +234 706 838 2474", margin, yPos);
    yPos += 5;
    doc.text("Email: ogunyankinolumuyiwa@gmail.com", margin, yPos);
    yPos += 5;
    doc.text("Portfolio: https://devability.vercel.app/", margin, yPos);
    yPos += 5;
    doc.text("GitHub: https://github.com/Olamability", margin, yPos);
    yPos += 5;
    doc.text(
      "LinkedIn: https://linkedin.com/in/olumuyiwa-ogunyankin-2208b6201",
      margin,
      yPos,
    );
    yPos += sectionSpacing + 3;

    // Professional Summary Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("ABOUT ME", margin, yPos);
    yPos += lineHeight;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const summaryText =
      "A Software Engineer with over 5 years of experience across software development, IT support, database administration, systems troubleshooting and technology education. Experienced in designing, developing and deploying web and mobile applications using JavaScript, TypeScript, React.js, Next.js and React Native (Expo). Skilled in API integration, database-driven application development, authentication, payment processing, CMS integration and cloud deployment. Combines practical software engineering experience with analytical problem-solving, technical support, infrastructure troubleshooting and a commitment to building reliable, user-focused digital solutions.";
    const summaryLines = doc.splitTextToSize(
      summaryText,
      pageWidth - 2 * margin,
    );
    doc.text(summaryLines, margin, yPos);
    yPos += summaryLines.length * 5 + sectionSpacing;

    // Work Experience Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("WORK EXPERIENCE", margin, yPos);
    yPos += lineHeight + 2;

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("IT Systems Support Engineer / Software Engineer", margin, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text(
      "Toltem Tech International Limited, Akure, Ondo State, Nigeria (Hybrid) | October 2026 - Present",
      margin,
      yPos,
    );
    yPos += 6;
    doc.setFont("helvetica", "normal");
    const job1Duties = [
      "Develop, deploy and maintain internal software applications and web-based systems to support business operations, workflow automation and service delivery.",
      "Diagnose and troubleshoot application, operating system, database and infrastructure-related issues, contributing to system availability and operational continuity.",
      "Investigate software and hardware faults using systematic diagnostic procedures, command-line tools, application logs and system-level monitoring.",
      "Analyze system performance and operational workflows to identify technical bottlenecks and recommend improvements to application performance and infrastructure reliability.",
    ];
    job1Duties.forEach((duty) => {
      const dutyLines = doc.splitTextToSize(
        "• " + duty,
        pageWidth - 2 * margin - 5,
      );
      doc.text(dutyLines, margin + 3, yPos);
      yPos += dutyLines.length * 5;
    });
    yPos += 5;

    yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Full-Stack Web & Mobile App Developer (Freelance)", margin, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("Ability Digitalz Media, Remote | 2023 - Present", margin, yPos);
    yPos += 6;
    doc.setFont("helvetica", "normal");
    const job2Duties = [
      "Design and engineer scalable web and cross-platform mobile applications using React.js, Next.js, React Native (Expo), TypeScript, and Tailwind CSS/NativeWind.",
      "Translate Figma prototypes into responsive interfaces, integrating backend databases (Supabase, PostgreSQL, Sanity CMS), authentication (Clerk), and secure payment workflows (Stripe, Paystack).",
      "Manage and optimize digital publishing platforms (WordPress, Rank Math SEO), implementing analytics-driven UX improvements and AI-assisted editorial workflows.",
    ];
    job2Duties.forEach((duty) => {
      const dutyLines = doc.splitTextToSize(
        "• " + duty,
        pageWidth - 2 * margin - 5,
      );
      doc.text(dutyLines, margin + 3, yPos);
      yPos += dutyLines.length * 5;
    });
    yPos += 5;

    yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(
      "IT Support Specialist & Computer Science Instructor",
      margin,
      yPos,
    );
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("STETCOM, Kogi State, Nigeria | 2023 - 2026", margin, yPos);
    yPos += 6;
    doc.setFont("helvetica", "normal");
    const job3Duties = [
      "Administered and supported school IT infrastructure, computer systems, networks and digital learning platforms, maintaining reliable access for staff and students.",
      "Delivered Computer Science and IT instruction through structured curricula, practical training and technology-based learning activities.",
      "Trained staff in digital productivity tools and supported the adoption of technology for teaching and administrative activities.",
      "Implemented and supported access-control, data protection and basic cybersecurity practices for institutional systems and digital records.",
      "Diagnosed and resolved hardware, software, connectivity and system-related issues across the school environment.",
    ];
    job3Duties.forEach((duty) => {
      const dutyLines = doc.splitTextToSize(
        "• " + duty,
        pageWidth - 2 * margin - 5,
      );
      doc.text(dutyLines, margin + 3, yPos);
      yPos += dutyLines.length * 5;
    });
    yPos += 5;

    yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("IT Support Staff", margin, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text(
      "Progress International College (PICO), Oke-Igbo, Ondo State | September 2022 - December 2022",
      margin,
      yPos,
    );
    yPos += 6;
    doc.setFont("helvetica", "normal");
    const job4Duties = [
      "Provided technical support for computer systems, software applications and network connectivity for staff and students.",
      "Configured and maintained computer laboratory systems to support classroom instruction and administrative operations.",
      "Troubleshot hardware and software issues, reducing interruptions to school activities.",
      "Prepared technical documentation and user guides to support routine IT operations and troubleshooting.",
    ];
    job4Duties.forEach((duty) => {
      const dutyLines = doc.splitTextToSize(
        "• " + duty,
        pageWidth - 2 * margin - 5,
      );
      doc.text(dutyLines, margin + 3, yPos);
      yPos += dutyLines.length * 5;
    });
    yPos += 5;

    yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("IT & Administrative Support Staff", margin, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text(
      "Preston International School, Akure, Ondo State | January 2022 - September 2022",
      margin,
      yPos,
    );
    yPos += 6;
    doc.setFont("helvetica", "normal");
    const job5Duties = [
      "Supported the administration and maintenance of student information systems, school databases and digital learning platforms.",
      "Assisted with digital record management, system troubleshooting and routine IT administration.",
      "Collaborated with teachers and administrative staff to integrate digital tools into instructional and operational workflows.",
      "Provided technical support for computer systems, educational software and digital platforms used across the institution.",
    ];
    job5Duties.forEach((duty) => {
      const dutyLines = doc.splitTextToSize(
        "• " + duty,
        pageWidth - 2 * margin - 5,
      );
      doc.text(dutyLines, margin + 3, yPos);
      yPos += dutyLines.length * 5;
    });
    yPos += 5;

    yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Lead Instructor & Database Administrator", margin, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text(
      "Nigerian Navy Secondary School, Imeri, Ondo State | 2016 - 2021",
      margin,
      yPos,
    );
    yPos += 6;
    doc.setFont("helvetica", "normal");
    const job6Duties = [
      "Led the transition from manual student grading and report generation to a digital e-result processing portal, improving the efficiency of academic reporting and reducing manual processing.",
      "Administered and maintained the portal’s MySQL relational database, managing database integrity, data consistency, backup procedures and operational reliability.",
      "Troubleshot frontend, backend, database and system-related issues affecting the school’s digital platforms.",
      "Delivered Computer Science and IT instruction and supported staff in the adoption and effective use of digital tools.",
      "Supported the administration and maintenance of computer systems and technology infrastructure used for teaching and academic operations.",
    ];
    job6Duties.forEach((duty) => {
      const dutyLines = doc.splitTextToSize(
        "• " + duty,
        pageWidth - 2 * margin - 5,
      );
      doc.text(dutyLines, margin + 3, yPos);
      yPos += dutyLines.length * 5;
    });
    yPos += 5;

    yPos += sectionSpacing;

    // Education Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("EDUCATION", margin, yPos);
    yPos += lineHeight + 2;

    const educationItems = [
      [
        "M.Sc. Computer Science (Master of Science)",
        "Adekunle Ajasin University, Akungba-Akoko | In Progress",
      ],
      [
        "PGD in Computer Science (Postgraduate Diploma)",
        "Adekunle Ajasin University, Akungba-Akoko | 2023",
      ],
      [
        "B.Sc. Computer Science (Bachelor of Science)",
        "Adekunle Ajasin University, Akungba-Akoko | 2014",
      ],
    ];
    educationItems.forEach(([degree, details]) => {
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text(degree, margin, yPos);
      yPos += 5;
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(details, margin, yPos);
      yPos += 7;
    });
    yPos += 3;

    // Training & Certifications Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("TRAINING & CERTIFICATIONS", margin, yPos);
    yPos += lineHeight + 2;

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(
      "Certificate of Participation - Global Emerging Tech Summit '21",
      margin,
      yPos,
    );
    yPos += 5;
    doc.setFont("helvetica", "normal");
    doc.text("University of Emerging Technologies | 2021", margin, yPos);
    yPos += 4;
    doc.setFont("helvetica", "italic");
    doc.text(
      "The Tools and Applications of Machine Learning and Artificial Intelligence",
      margin,
      yPos,
    );
    yPos += 7;

    doc.setFont("helvetica", "bold");
    doc.text(
      "Certificate of Attendance - Adapting To New Normal Post COVID-19",
      margin,
      yPos,
    );
    yPos += 5;
    doc.setFont("helvetica", "normal");
    doc.text(
      "Computer and Telecom Service Limited (CTSLLC) | 2020",
      margin,
      yPos,
    );
    yPos += 4;
    doc.setFont("helvetica", "italic");
    doc.text("Pandemic In Education Service Delivery", margin, yPos);
    yPos += 7;

    const udemyCourses = [
      "The Complete Fullstack Web Developer Course — Udemy, Kalob Taulien",
      "Ionic & AngularJS: Principles of Mobile and Web Development — Udemy, Kalob Taulien",
      "Git & GitHub Crash Course: Version Control & Repository Management — Udemy, Kalob Taulien",
    ];
    udemyCourses.forEach((course) => {
      yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);
      doc.setFont("helvetica", "normal");
      const courseLines = doc.splitTextToSize(
        "• " + course,
        pageWidth - 2 * margin - 3,
      );
      doc.text(courseLines, margin + 2, yPos);
      yPos += courseLines.length * 5 + 2;
    });
    yPos += sectionSpacing;

    // Check if we need a new page
    yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);

    // Language Skills Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("LANGUAGE SKILLS", margin, yPos);
    yPos += lineHeight + 2;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(
      "English (Fluent), Yoruba (Native), Sign Language (Proficient), Hausa (Basic), Igbo (Basic)",
      margin,
      yPos,
    );
    yPos += sectionSpacing;

    // Skills Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("SKILLS & TECHNOLOGIES", margin, yPos);
    yPos += lineHeight + 2;

    SKILL_CATEGORIES.forEach((category) => {
      yPos = checkPageBreak(doc, yPos, PAGE_BREAK_THRESHOLD_LOW);
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      const categoryTitleLines = doc.splitTextToSize(
        category.title,
        pageWidth - 2 * margin,
      );
      doc.text(categoryTitleLines, margin, yPos);
      yPos += categoryTitleLines.length * 5;

      doc.setFont("helvetica", "normal");
      const categorySkillsLines = doc.splitTextToSize(
        category.skills.join(", "),
        pageWidth - 2 * margin - 3,
      );
      doc.text(categorySkillsLines, margin + 3, yPos);
      yPos += categorySkillsLines.length * 5 + 3;
    });

    // Save the PDF
    doc.save("Ogunyankin_Olumuyiwa_Resume.pdf");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1f2235] via-[#252841] to-[#1f2235] text-white px-4 py-16 md:px-8">
      <motion.div
        className="max-w-7xl mx-auto bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-3 overflow-hidden border border-gray-700"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Left Sidebar */}
        <motion.div
          className="bg-[#141e30] rounded-t-3xl md:rounded-t-none md:rounded-l-3xl p-6 flex flex-col items-center space-y-4"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.img
            src={profile}
            alt="Olumuyiwa"
            className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-tr-3xl rounded-bl-3xl border-4 border-yellow-400 shadow-lg shadow-yellow-400/30 hover:shadow-yellow-400/50 transition-shadow duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <h1 className="text-3xl font-bold text-white text-center">
            Ogunyankin Olumuyiwa
          </h1>
          <p className="text-yellow-400 text-center font-semibold text-lg">
            Software Engineer | Full-Stack Web & Mobile Developer
          </p>
          <motion.div
            className="mt-4 space-y-3 text-center text-sm w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="bg-gray-800/50 rounded-xl p-4 space-y-2 backdrop-blur-sm border border-gray-700 hover:border-yellow-400 transition-colors duration-300">
              <p className="text-yellow-400 font-semibold flex items-center justify-center gap-2">
                📍 Nigeria | 🌐{" "}
                <a
                  href="https://devability.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white transition-colors duration-300"
                >
                  Portfolio
                </a>
              </p>
              <p className="text-gray-300">📱 +234 706 838 2474</p>
              <p className="text-gray-300">📧 ogunyankinolumuyiwa@gmail.com</p>
              <p className="text-gray-300">
                GitHub:{" "}
                <a
                  href="https://github.com/Olamability"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-white transition-colors duration-300"
                >
                  Olamability
                </a>
              </p>
              <p className="text-gray-300">
                LinkedIn:{" "}
                <a
                  href="https://linkedin.com/in/olumuyiwa-ogunyankin-2208b6201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-white transition-colors duration-300"
                >
                  olumuyiwa-ogunyankin
                </a>
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="col-span-2 p-8 space-y-10"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* About Me */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="uppercase tracking-widest text-xs text-yellow-400 mb-2">
              — About Me
            </p>
            <h2 className="text-3xl text-white font-bold mb-6 border-b-2 border-yellow-400 pb-3 inline-block">
              Summary
            </h2>
            <div className="mt-6 bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
              <p className="text-gray-300 leading-relaxed">
                A Software Engineer with over 5 years of experience across
                software development, IT support, database administration,
                systems troubleshooting and technology education. Experienced in
                designing, developing and deploying web and mobile applications
                using JavaScript, TypeScript, React.js, Next.js and React Native
                (Expo). Skilled in API integration, database-driven application
                development, authentication, payment processing, CMS integration
                and cloud deployment. Combines practical software engineering
                experience with analytical problem-solving, technical support,
                infrastructure troubleshooting and a commitment to building
                reliable, user-focused digital solutions.
              </p>
            </div>
          </motion.div>

          {/* Work Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="uppercase tracking-widest text-xs text-yellow-400 mb-2">
              — Work Experience
            </p>
            <h2 className="text-3xl text-white font-bold mb-6 border-b-2 border-yellow-400 pb-3 inline-block">
              Professional Journey
            </h2>
            <div className="mt-6 space-y-6">
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-yellow-400">
                  IT Systems Support Engineer / Software Engineer
                </h3>
                <p className="text-gray-400 mt-1">
                  Toltem Tech International Limited, Akure, Ondo State (Hybrid)
                  • October 2026 - Present
                </p>
                <ul className="mt-3 text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                  <li>
                    Develop, deploy and maintain internal software applications
                    and web-based systems to support business operations,
                    workflow automation and service delivery.
                  </li>
                  <li>
                    Diagnose and troubleshoot application, operating system,
                    database and infrastructure-related issues, contributing to
                    system availability and operational continuity.
                  </li>
                  <li>
                    Investigate software and hardware faults using systematic
                    diagnostic procedures, command-line tools, application logs
                    and system-level monitoring.
                  </li>
                  <li>
                    Analyze system performance and operational workflows to
                    identify technical bottlenecks and recommend improvements to
                    application performance and infrastructure reliability.
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-yellow-400">
                  Full-Stack Web & Mobile App Developer (Freelance)
                </h3>
                <p className="text-gray-400 mt-1">
                  Ability Digitalz Media • Remote • 2023 - Present
                </p>
                <ul className="mt-3 text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                  <li>
                    Design and engineer scalable web and cross-platform mobile
                    applications using React.js, Next.js, React Native (Expo),
                    TypeScript, and Tailwind CSS/NativeWind.
                  </li>
                  <li>
                    Translate Figma prototypes into responsive interfaces,
                    integrating backend databases (Supabase, PostgreSQL, Sanity
                    CMS), authentication (Clerk), and secure payment workflows
                    (Stripe, Paystack).
                  </li>
                  <li>
                    Manage and optimize digital publishing platforms (WordPress,
                    Rank Math SEO), implementing analytics-driven UX
                    improvements and AI-assisted editorial workflows.
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-white">
                  IT Support Specialist & Computer Science Instructor
                </h3>
                <p className="text-gray-400 mt-1">
                  STETCOM, Kogi State, Nigeria • 2023 - 2026
                </p>
                <ul className="mt-3 text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                  <li>
                    Administered and supported school IT infrastructure,
                    computer systems, networks and digital learning platforms,
                    maintaining reliable access for staff and students.
                  </li>
                  <li>
                    Delivered Computer Science and IT instruction through
                    structured curricula, practical training and
                    technology-based learning activities.
                  </li>
                  <li>
                    Trained staff in digital productivity tools and supported
                    the adoption of technology for teaching and administrative
                    activities.
                  </li>
                  <li>
                    Implemented and supported access-control, data protection
                    and basic cybersecurity practices for institutional systems
                    and digital records.
                  </li>
                  <li>
                    Diagnosed and resolved hardware, software, connectivity and
                    system-related issues across the school environment.
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-white">
                  IT Support Staff
                </h3>
                <p className="text-gray-400 mt-1">
                  Progress International College (PICO), Oke-Igbo, Ondo State •
                  September 2022 - December 2022
                </p>
                <ul className="mt-3 text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                  <li>
                    Provided technical support for computer systems, software
                    applications and network connectivity for staff and
                    students.
                  </li>
                  <li>
                    Configured and maintained computer laboratory systems to
                    support classroom instruction and administrative operations.
                  </li>
                  <li>
                    Troubleshot hardware and software issues, reducing
                    interruptions to school activities.
                  </li>
                  <li>
                    Prepared technical documentation and user guides to support
                    routine IT operations and troubleshooting.
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-white">
                  IT & Administrative Support Staff
                </h3>
                <p className="text-gray-400 mt-1">
                  Preston International School, Akure, Ondo State • January 2022
                  - September 2022
                </p>
                <ul className="mt-3 text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                  <li>
                    Supported the administration and maintenance of student
                    information systems, school databases and digital learning
                    platforms.
                  </li>
                  <li>
                    Assisted with digital record management, system
                    troubleshooting and routine IT administration.
                  </li>
                  <li>
                    Collaborated with teachers and administrative staff to
                    integrate digital tools into instructional and operational
                    workflows.
                  </li>
                  <li>
                    Provided technical support for computer systems, educational
                    software and digital platforms used across the institution.
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-white">
                  Lead Instructor & Database Administrator
                </h3>
                <p className="text-gray-400 mt-1">
                  Nigerian Navy Secondary School, Imeri, Ondo State • 2016 -
                  2021
                </p>
                <ul className="mt-3 text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                  <li>
                    Led the transition from manual student grading and report
                    generation to a digital e-result processing portal,
                    improving the efficiency of academic reporting and reducing
                    manual processing.
                  </li>
                  <li>
                    Administered and maintained the portal’s MySQL relational
                    database, managing database integrity, data consistency,
                    backup procedures and operational reliability.
                  </li>
                  <li>
                    Troubleshot frontend, backend, database and system-related
                    issues affecting the school’s digital platforms.
                  </li>
                  <li>
                    Delivered Computer Science and IT instruction and supported
                    staff in the adoption and effective use of digital tools.
                  </li>
                  <li>
                    Supported the administration and maintenance of computer
                    systems and technology infrastructure used for teaching and
                    academic operations.
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="uppercase tracking-widest text-xs text-yellow-400 mb-2">
              — Education
            </p>
            <h2 className="text-3xl text-white font-bold mb-6 border-b-2 border-yellow-400 pb-3 inline-block">
              Academic Background
            </h2>
            <div className="mt-6 space-y-4">
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-yellow-400">
                  M.Sc. in Computer Science (Master of Science)
                </h3>
                <p className="text-gray-300 mt-2">
                  Adekunle Ajasin University, Akungba-Akoko • In Progress
                </p>
              </div>
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-white">
                  PGD in Computer Science (Postgraduate Diploma)
                </h3>
                <p className="text-gray-300 mt-2">
                  Adekunle Ajasin University, Akungba-Akoko • 2023
                </p>
              </div>
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-xl text-white">
                  B.Sc. in Computer Science (Bachelor of Science)
                </h3>
                <p className="text-gray-300 mt-2">
                  Adekunle Ajasin University, Akungba-Akoko • 2014
                </p>
              </div>
            </div>
          </motion.div>

          {/* Training & Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <p className="uppercase tracking-widest text-xs text-yellow-400 mb-2">
              — Training & Certifications
            </p>
            <h2 className="text-3xl text-white font-bold mb-6 border-b-2 border-yellow-400 pb-3 inline-block">
              Professional Development
            </h2>
            <div className="mt-6 space-y-4">
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-lg text-yellow-400">
                  Certificate of Participation - Global Emerging Tech Summit '21
                </h3>
                <p className="text-gray-300 mt-2">
                  University of Emerging Technologies • 2021
                </p>
                <p className="text-gray-400 mt-1 italic">
                  The Tools and Applications of Machine Learning and Artificial
                  Intelligence
                </p>
              </div>
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-lg text-white">
                  Certificate of Attendance - Adapting To New Normal Post
                  COVID-19
                </h3>
                <p className="text-gray-300 mt-2">
                  Computer and Telecom Service Limited (CTSLLC) • 2020
                </p>
                <p className="text-gray-400 mt-1 italic">
                  Pandemic In Education Service Delivery
                </p>
              </div>
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-lg text-yellow-400">
                  The Complete Fullstack Web Developer Course
                </h3>
                <p className="text-gray-300 mt-2">Udemy • Kalob Taulien</p>
              </div>
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-lg text-white">
                  Ionic & AngularJS: Principles of Mobile and Web Development
                </h3>
                <p className="text-gray-300 mt-2">Udemy • Kalob Taulien</p>
              </div>
              <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
                <h3 className="font-bold text-lg text-white">
                  Git & GitHub Crash Course: Version Control & Repository
                  Management
                </h3>
                <p className="text-gray-300 mt-2">Udemy • Kalob Taulien</p>
              </div>
            </div>
          </motion.div>

          {/* Language Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <p className="uppercase tracking-widest text-xs text-yellow-400 mb-2">
              — Language Skills
            </p>
            <h2 className="text-3xl text-white font-bold mb-6 border-b-2 border-yellow-400 pb-3 inline-block">
              Communication
            </h2>
            <div className="mt-6 bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-yellow-400 font-bold text-lg">English</p>
                  <p className="text-gray-400 text-sm">Fluent</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">Yoruba</p>
                  <p className="text-gray-400 text-sm">Native</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">Sign Language</p>
                  <p className="text-gray-400 text-sm">Proficient</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">Hausa</p>
                  <p className="text-gray-400 text-sm">Basic</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">Igbo</p>
                  <p className="text-gray-400 text-sm">Basic</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <p className="uppercase tracking-widest text-xs text-yellow-400 mb-2">
              — Skills & Technologies
            </p>
            <h2 className="text-3xl text-white font-bold mb-6 border-b-2 border-yellow-400 pb-3 inline-block">
              Technical Expertise
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.map((category, index) => (
                <motion.div
                  key={category.title}
                  className="bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-xl border border-gray-700 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/20 transition-all duration-300 cursor-default"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + Math.min(index * 0.08, 0.5) }}
                  whileHover={{ y: -5 }}
                >
                  <h3 className="text-yellow-400 font-bold text-lg mb-3">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-gray-700/70 text-gray-200 text-sm px-3 py-1.5 rounded-lg border border-gray-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Download PDF Button */}
      <motion.div
        className="max-w-7xl mx-auto mt-8 flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
      >
        <button
          onClick={handleDownloadPDF}
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-yellow-400/50 transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download Resume as PDF
        </button>
      </motion.div>
    </div>
  );
};

export default Resume;

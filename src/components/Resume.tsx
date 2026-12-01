import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

const RESUME_PDF = "/documents/Ogunyankin_Olumuyiwa_Resume.pdf";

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
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1f2235] via-[#252841] to-[#1f2235] text-white px-4 pt-4 pb-12 md:px-8 md:pt-5">
      <motion.div
        className="max-w-7xl mx-auto bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-3 overflow-hidden border border-gray-700"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Left Sidebar */}
        <motion.div
          className="bg-[#141e30] rounded-t-3xl md:rounded-t-none md:rounded-l-3xl p-5 md:p-6 flex flex-col items-center space-y-3"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.img
            src={profile}
            alt="Olumuyiwa"
            className="w-48 h-48 md:w-52 md:h-52 object-cover rounded-tr-3xl rounded-bl-3xl border-4 border-yellow-400 shadow-lg shadow-yellow-400/30 hover:shadow-yellow-400/50 transition-shadow duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <h1 className="text-2xl font-bold text-white text-center">
            Ogunyankin Olumuyiwa
          </h1>
          <p className="text-yellow-400 text-center font-semibold text-sm">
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
          className="col-span-2 p-6 md:p-7 space-y-8"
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
            <h2 className="text-3xl text-white font-bold mb-2 border-b-2 border-yellow-400 pb-1 inline-block">
              Summary
            </h2>
            <div className="mt-2 bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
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
            <h2 className="text-3xl text-white font-bold mb-2 border-b-2 border-yellow-400 pb-1 inline-block">
              Professional Journey
            </h2>
            <div className="mt-2 space-y-6">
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
            <h2 className="text-3xl text-white font-bold mb-2 border-b-2 border-yellow-400 pb-1 inline-block">
              Academic Background
            </h2>
            <div className="mt-2 space-y-4">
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
            <h2 className="text-3xl text-white font-bold mb-2 border-b-2 border-yellow-400 pb-1 inline-block">
              Professional Development
            </h2>
            <div className="mt-2 space-y-4">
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
            <h2 className="text-3xl text-white font-bold mb-2 border-b-2 border-yellow-400 pb-1 inline-block">
              Communication
            </h2>
            <div className="mt-2 bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20">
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
            <h2 className="text-3xl text-white font-bold mb-2 border-b-2 border-yellow-400 pb-1 inline-block">
              Technical Expertise
            </h2>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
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

      {/* Resume Preview & Download */}
      <motion.div
        className="max-w-7xl mx-auto mt-8 flex flex-wrap justify-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
      >
        {/* Preview Resume */}
        <a
          href={RESUME_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-700 hover:bg-green-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-green-700/40 transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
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
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          Preview Resume
        </a>

        {/* Download Resume */}
        <a
          href={RESUME_PDF}
          download="Ogunyankin_Olumuyiwa_Resume.pdf"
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
          Download Resume
        </a>
      </motion.div>
    </div>
  );
};

export default Resume;

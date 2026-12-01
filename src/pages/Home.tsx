import React, { useState } from "react";
import Ogunyankin from "../assets/Ogunyankin.png";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ReactTyped as Typed } from "react-typed";
import "../styles/animatedButton.css";

const Home = () => {
  const [showFullText, setShowFullText] = useState(false);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-start justify-center gap-12 px-6 md:px-20 py-12 bg-[#1f2235] text-white">
      {/* LEFT COLUMN */}
      <div className="w-full md:w-[45%] flex flex-col items-center md:items-start relative space-y-6">
        <h1 className="text-2xl md:text-2xl font-bold text-white text-center md:text-left">
          Hi, I'm Olumuyiwa
        </h1>

        <div className="relative">
          <img
            src={Ogunyankin}
            alt="Olumuyiwa Ogunyankin"
            className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-tr-3xl rounded-bl-3xl border-4 border-yellow-400 shadow-lg"
          />
        </div>

        {/* Social Icons */}
        <div className="flex flex-col items-center md:items-center mt-6 md:mt-8 md:w-72 gap-6">
          <div className="flex gap-4">
            <a
              href="https://github.com/Olamability"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-yellow-400 hover:text-white"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-yellow-400 hover:text-white"
            >
              <FaInstagram size={20} />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-yellow-400 hover:text-white"
            >
              <FaFacebookF size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/olumuyiwa-ogunyankin-2208b6201/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-yellow-400 hover:text-white"
            >
              <FaLinkedinIn size={20} />
            </a>
          </div>

          <Link to="/contact" className="cta-btn mt-2 font-semibold">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            Get-in-touch
          </Link>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <motion.div
        className="w-full md:w-[35%] mt-0 md:mt-0 text-center md:text-left space-y-5"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <p className="uppercase tracking-widest text-sm text-yellow-400">
          — Introduction
        </p>

        <motion.h2
          className="text-2xl md:text-3xl font-bold leading-snug text-yellow-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Typed
            strings={[
              "Software Engineer",
              "Full-Stack Developer",
              "Web Application Developer",
              "Mobile App Developer",
            ]}
            typeSpeed={50}
            backSpeed={30}
            backDelay={1500}
            loop
          />
        </motion.h2>

        {/* Intro Text */}
        <motion.div
          className="space-y-3 text-sm text-gray-300 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>
            I am a{" "}
            <span className="text-yellow-400 font-medium">
              Software Engineer and Full-Stack Web & Mobile Developer
            </span>{" "}
            with hands-on experience designing, developing, and deploying
            scalable, user-focused digital solutions. I enjoy transforming ideas
            into functional applications that solve real-world problems.
          </p>

          <p>
            My core technologies include{" "}
            <span className="font-bold">
              JavaScript, TypeScript, React, Next.js, React Native, and Expo
            </span>
            . I also work with databases, REST APIs, authentication systems,
            payment integrations, and modern development tools to build complete
            web and mobile applications.
          </p>

          <p>
            I focus on writing clean, maintainable code and building{" "}
            <span className="text-yellow-400 font-medium">
              responsive, performant, and reliable applications
            </span>
            . From frontend development to backend integrations and deployment,
            I approach each project with attention to functionality, usability,
            and scalability.
          </p>
        </motion.div>

        {/* Expanded Text */}
        {showFullText && (
          <motion.div
            className="space-y-4 text-sm text-gray-300 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <p>
              My experience includes working with{" "}
              <span className="text-yellow-400 font-medium">
                PostgreSQL, MySQL, Supabase, Firebase, and Sanity
              </span>{" "}
              for data management, alongside Clerk, OAuth, Stripe, and Paystack
              for authentication and payment integrations. I also use tools such
              as Git, AWS, and Vercel to support development and deployment
              workflows.
            </p>

            <p>
              Beyond application development, I have experience with{" "}
              <span className="text-yellow-400 font-medium">
                data analytics, technical support, Linux environments, and
                WordPress
              </span>
              . These complementary skills give me a broader understanding of
              technology, infrastructure, and the needs of users and businesses.
            </p>

            <p>
              <span className="text-yellow-400 font-medium">
                My goal is to build practical, accessible, and scalable software
                solutions that deliver meaningful value and create better
                digital experiences.
              </span>
            </p>
          </motion.div>
        )}

        <button
          onClick={() => setShowFullText(!showFullText)}
          className="text-yellow-400 hover:underline font-medium"
        >
          {showFullText ? "Read Less" : "Read More →"}
        </button>
      </motion.div>
    </section>
  );
};

export default Home;

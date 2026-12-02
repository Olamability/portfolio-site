import { motion } from "framer-motion";
import { Code2, Layers3, Smartphone } from "lucide-react";
import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  return (
    <section className="min-h-screen overflow-hidden bg-gradient-to-br from-[#151923] via-[#1d2330] to-[#151923] px-4 py-20 text-white sm:px-6 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <motion.div
          className="mx-auto mb-14 max-w-3xl text-center"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-emerald-300 sm:text-sm">
            — Selected Work & Projects
          </p>

          <h1 className="bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
            Things I've Built
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
            A collection of web applications, mobile products and digital
            experiences I've designed and developed. Each project reflects my
            interest in solving practical problems through thoughtful design and
            reliable technology.
          </p>

          {/* Focus areas */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-gray-300">
              <Code2 size={15} className="text-emerald-300" />
              Full-Stack Development
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-gray-300">
              <Smartphone size={15} className="text-orange-300" />
              Mobile Applications
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-gray-300">
              <Layers3 size={15} className="text-emerald-300" />
              UI/UX & Web Design
            </div>
          </div>
        </motion.div>

        {/* Project collection */}
        <ProjectCard />
      </div>
    </section>
  );
};

export default Projects;

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Github,
  Globe2,
  Image as ImageIcon,
  Layers3,
  X,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import abilitydigitalzImg from "../assets/abilitydigitalz.jpg";
import AbImg from "../assets/Ab.jpg";
import AbiImg from "../assets/Abi.jpg";
import CheckoutImg from "../assets/Checkout.jpg";
import SpazrCalc2Img from "../assets/SpazrCalc2.jpg";
import SpazCalcImg from "../assets/SpazCalc.jpg";
import LoginImg from "../assets/Login.jpg";
import CaptureImg from "../assets/Capture.jpg";
import Dipodemy1Img from "../assets/Dipodemy1.jpg";
import Dipodemy2Img from "../assets/Dipodemy2.jpg";
import Dipodemy3Img from "../assets/Dipodemy3.jpg";
import Vision from "../assets/Vision.png";
import HomeImg from "../assets/Home.png";
import DetailsImg from "../assets/Details.png";

type ProjectLinkType = "live" | "github" | "demo" | "figma" | "coming-soon";

interface Project {
  id: number;
  title: string;
  category: string;
  tools: string;
  description: string;
  link?: string;
  linkType: ProjectLinkType;
  temporaryLink?: boolean;
  featured?: boolean;
  images: string[];
}

const allProjects: Project[] = [
  {
    id: 1,
    title: "Spaazr Marketplace",
    category: "Full-Stack Development",
    tools: "Next.js, React Native, TypeScript, Sanity, Clerk, Stripe",
    description:
      "A multi-vendor marketplace built for discovering and purchasing products, food and services. The platform combines a customer-facing mobile experience with web-based marketplace and vendor management capabilities, secure authentication and payment integration.",
    link: "https://spaazr.vercel.app",
    linkType: "live",
    featured: true,
    images: [], // TODO: Add Spaazr web and mobile screenshots here.
  },
  {
    id: 2,
    title: "NewsEra",
    category: "Full-Stack Development",
    tools: "Technology stack and project details to be updated",
    description:
      "A news platform project. This portfolio entry will be expanded with its final feature overview, technology stack, screenshots and project links.",
    link: "https://github.com/Olamability", // TEMPORARY: Replace with the NewsEra repository or live URL.
    linkType: "github",
    temporaryLink: true,
    featured: true,
    images: [], // TODO: Add NewsEra screenshots here.
  },
  {
    id: 3,
    title: "RentFlow",
    category: "Full-Stack Development",
    tools: "Technology stack and project details to be updated",
    description:
      "A property management platform project. Its final portfolio description, technology stack, screenshots and project links will be added when the project materials are ready.",
    link: "https://github.com/Olamability", // TEMPORARY: Replace with the RentFlow repository or live URL.
    linkType: "github",
    temporaryLink: true,
    featured: true,
    images: [], // TODO: Add RentFlow screenshots here.
  },
  {
    id: 4,
    title: "DevAbility Portfolio",
    category: "Frontend Development",
    tools: "React, TypeScript, Tailwind CSS, Framer Motion",
    description:
      "A responsive developer portfolio showcasing selected software projects, professional experience and technical skills. Features animated interactions, responsive layouts and a dedicated resume section.",
    link: "https://devability.vercel.app/",
    linkType: "live",
    images: [AbImg, AbiImg],
  },
  {
    id: 5,
    title: "AbilityDigitalz News Platform",
    category: "Web Development",
    tools: "WordPress, SEO, Performance Optimization",
    description:
      "A digital news and content platform publishing technology, digital opportunities and informative guides. Includes website customization, SEO implementation and performance improvements.",
    link: "https://abilitydigitalz.com.ng",
    linkType: "live",
    images: [abilitydigitalzImg],
  },
  {
    id: 6,
    title: "Dipodemy Learning Platform",
    category: "Mobile App Development",
    tools: "React Native, Supabase, Expo",
    description:
      "An online learning mobile app connecting users with technology resources, classes and courses. Designed around an intuitive mobile experience with data synchronization and video integration.",
    link: "https://expo.dev/preview/update?message=fix%3A+youtube+done&updateRuntimeVersion=1.0.1&createdAt=2025-07-28T15%3A28%3A53.200Z&slug=exp&projectId=4e73b6bd-1669-4aa4-8f1e-861c8d83f8a7&group=7c47bbc3-e0df-41c7-b751-ed98554d6dbe",
    linkType: "demo",
    images: [Dipodemy1Img, Dipodemy2Img, Dipodemy3Img],
  },
  {
    id: 7,
    title: "VisionFinance Website",
    category: "Frontend Development",
    tools: "React, TypeScript, Tailwind CSS",
    description:
      "An interactive personal finance dashboard concept designed to visually summarize income, expenses and savings goals through a clean dashboard interface.",
    link: "https://vision-finance.vercel.app/",
    linkType: "live",
    images: [Vision],
  },
  {
    id: 8,
    title: "MagiceSIM App",
    category: "UI/UX Design",
    tools: "Figma, FlutterFlow, Mobile Design",
    description:
      "An eSIM marketplace app concept focused on helping users discover, purchase and manage eSIM plans through a modern mobile interface.",
    link: "https://esimmagic.com/",
    linkType: "live",
    images: [LoginImg, CaptureImg, CheckoutImg],
  },
  {
    id: 9,
    title: "SpazCalc Calculator App",
    category: "Mobile App Development",
    tools: "FlutterFlow, Mobile UI Design",
    description:
      "A calculator application with a clean, modern mobile interface. Demonstrates low-code application development and attention to usability and interface design.",
    linkType: "coming-soon",
    images: [SpazCalcImg, SpazrCalc2Img],
  },
  {
    id: 10,
    title: "RoyalHomes & Park",
    category: "UI/UX Design",
    tools: "Figma, Mobile Design, Prototyping",
    description:
      "A high-fidelity mobile app design concept combining residential property discovery with park and outdoor picnic experiences through a unified search experience.",
    link: "https://www.figma.com/proto/xHou0dZMrZ3oCHMtXvlrup/ShopMore?node-id=4282-605&p=f&t=SThd8hosyc84Bodn-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    linkType: "figma",
    images: [HomeImg, DetailsImg],
  },
];

const getLinkLabel = (project: Project) => {
  switch (project.linkType) {
    case "live":
      return "View Live Site";
    case "github":
      return "View on GitHub";
    case "demo":
      return "View Demo";
    case "figma":
      return "View Design";
    default:
      return "Link Coming Soon";
  }
};

const getLinkIcon = (project: Project) => {
  switch (project.linkType) {
    case "github":
      return <Github size={16} />;
    case "figma":
      return <Layers3 size={16} />;
    case "live":
      return <Globe2 size={16} />;
    case "demo":
      return <ExternalLink size={16} />;
    default:
      return <Code2 size={16} />;
  }
};

const ProjectCard: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const categories = [
    "All",
    ...new Set(allProjects.map((project) => project.category)),
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === selectedCategory);

  const handlePrevImage = useCallback(() => {
    if (!modalProject) return;

    setModalImageIndex((current) =>
      current > 0 ? current - 1 : modalProject.images.length - 1,
    );
  }, [modalProject]);

  const handleNextImage = useCallback(() => {
    if (!modalProject) return;

    setModalImageIndex((current) =>
      current < modalProject.images.length - 1 ? current + 1 : 0,
    );
  }, [modalProject]);

  const closeModal = useCallback(() => {
    setModalProject(null);
    setModalImageIndex(0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!modalProject) return;

      if (event.key === "ArrowLeft") handlePrevImage();
      if (event.key === "ArrowRight") handleNextImage();
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalProject, handlePrevImage, handleNextImage, closeModal]);

  useEffect(() => {
    document.body.style.overflow = modalProject ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [modalProject]);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);

    buttonRefs.current[category]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const openImagePreview = (project: Project, imageIndex: number) => {
    setModalProject(project);
    setModalImageIndex(imageIndex);
  };

  const renderProjectImages = (project: Project) => {
    if (project.images.length === 0) {
      return (
        <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#123d30] via-[#172a29] to-[#202638] p-6 text-center">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-emerald-300 shadow-xl">
            <ImageIcon size={30} strokeWidth={1.5} />
          </div>

          <p className="relative text-lg font-bold text-white">
            {project.title}
          </p>
          <p className="relative mt-2 text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
            Project preview coming soon
          </p>
        </div>
      );
    }

    if (project.images.length === 1) {
      return (
        <button
          type="button"
          onClick={() => openImagePreview(project, 0)}
          className="group/image relative block aspect-[16/10] w-full overflow-hidden bg-gray-900"
          aria-label={`Preview ${project.title} screenshot`}
        >
          <img
            src={project.images[0]}
            alt={`${project.title} project screenshot`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all duration-300 group-hover/image:bg-black/30 group-hover/image:opacity-100">
            <span className="rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold backdrop-blur-md">
              View screenshot
            </span>
          </span>
        </button>
      );
    }

    return (
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        className="project-swiper aspect-[16/10] w-full bg-gray-900"
      >
        {project.images.map((image, index) => (
          <SwiperSlide key={`${project.id}-${index}`}>
            <button
              type="button"
              onClick={() => openImagePreview(project, index)}
              className="group/image relative block h-full w-full overflow-hidden"
              aria-label={`View image ${index + 1} of ${project.title}`}
            >
              <img
                src={image}
                alt={`${project.title} screenshot ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all duration-300 group-hover/image:bg-black/30 group-hover/image:opacity-100">
                <span className="rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold backdrop-blur-md">
                  View screenshot
                </span>
              </span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    );
  };

  return (
    <section className="mt-12">
      {/* Category filters */}
      <div className="mb-10 overflow-x-auto pb-3">
        <div className="mx-auto flex w-max min-w-full justify-start gap-2 px-1 md:w-fit md:min-w-0 md:flex-wrap md:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              ref={(element) => {
                buttonRefs.current[category] = element;
              }}
              type="button"
              onClick={() => handleCategoryClick(category)}
              aria-pressed={selectedCategory === category}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                selectedCategory === category
                  ? "border-emerald-400 bg-emerald-400 text-gray-950 shadow-lg shadow-emerald-500/15"
                  : "border-white/10 bg-white/[0.04] text-gray-300 hover:border-emerald-400/50 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Project count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-400">
          Showing{" "}
          <span className="font-semibold text-white">
            {filteredProjects.length}
          </span>{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </p>
        <span className="hidden text-xs uppercase tracking-[0.18em] text-gray-500 sm:block">
          Selected work
        </span>
      </div>

      {/* Project cards */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-[#171c25] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:shadow-2xl hover:shadow-emerald-950/20 ${
                project.featured
                  ? "border-emerald-400/25"
                  : "border-white/[0.08]"
              }`}
            >
              {/* Project image */}
              <div className="relative overflow-hidden">
                {renderProjectImages(project)}

                <div className="absolute left-4 top-4 z-10">
                  <span className="rounded-full border border-white/10 bg-gray-950/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 shadow-lg backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {project.featured && (
                  <div className="absolute right-4 top-4 z-10">
                    <span className="rounded-full border border-orange-300/20 bg-orange-400/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-950 shadow-lg">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Project information */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex-1">
                  <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-emerald-300">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-xs font-semibold leading-relaxed text-orange-300/90">
                    {project.tools}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>
                </div>

                {/* Project action */}
                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  {project.linkType === "coming-soon" || !project.link ? (
                    <button
                      type="button"
                      disabled
                      className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-gray-500"
                    >
                      {getLinkIcon(project)}
                      {getLinkLabel(project)}
                    </button>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-300 px-5 py-3 text-sm font-bold text-gray-950 shadow-lg shadow-emerald-950/20 transition-all duration-300 hover:from-orange-300 hover:to-orange-200 hover:shadow-orange-500/10"
                    >
                      {getLinkIcon(project)}
                      {getLinkLabel(project)}
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {project.temporaryLink && (
                    <p className="mt-2 text-center text-[11px] text-orange-300/80">
                      Temporary link — replace with the project URL
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Full-screen image preview */}
      <AnimatePresence>
        {modalProject && modalProject.images.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} image preview`}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close image preview"
              className="absolute right-5 top-5 z-20 rounded-full border border-white/10 bg-white/10 p-3 text-white transition-colors hover:bg-red-500"
            >
              <X size={22} />
            </button>

            <div
              className="relative flex max-h-[90vh] w-full max-w-6xl items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                key={`${modalProject.id}-${modalImageIndex}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                src={modalProject.images[modalImageIndex]}
                alt={`${modalProject.title} preview ${modalImageIndex + 1}`}
                className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl"
              />

              {modalProject.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className="absolute left-0 rounded-full border border-white/10 bg-gray-900/80 p-3 text-white shadow-xl transition-colors hover:bg-emerald-400 hover:text-gray-950 md:-left-16"
                  >
                    <ArrowLeft size={22} />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className="absolute right-0 rounded-full border border-white/10 bg-gray-900/80 p-3 text-white shadow-xl transition-colors hover:bg-emerald-400 hover:text-gray-950 md:-right-16"
                  >
                    <ArrowRight size={22} />
                  </button>

                  <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-gray-900/90 px-4 py-2 text-xs font-semibold text-white">
                    {modalImageIndex + 1} / {modalProject.images.length}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectCard;

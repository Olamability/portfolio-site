import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";


const Home = lazy(() => import("./pages/Home"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const Resume = lazy(() => import("./pages/Resume"));
const PersonalResume = lazy(() => import("./pages/PersonalResume"));
const App = () => {
  return (
    <>
      <main className="bg-gray-50 dark:bg-gray-800 min-h-screen text-gray-900 dark:text-gray-100">
        <Navbar />

        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
              <p className="text-gray-600 dark:text-gray-300">
                Loading page...
              </p>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/myresume" element={<PersonalResume />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  );
};

export default App;

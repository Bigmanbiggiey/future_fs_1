import React from "react";
import { Github, Linkedin, Download } from "lucide-react";
// Correct Import: Bazuuu now holds the image URL
import Bazuuu from "../assets/me.jpeg"; 

// --- Configuration Data ---
const userData = {
  name: "Nathan H. Developer",
  title: "A Software Developer",
  bio: "Passionate about building scalable applications, from pixel-perfect interfaces using React and Tailwind CSS to robust, secure APIs with Node.js and Express. Dedicated to continuous learning and delivering high-quality code. Ready for my next professional challenge.",
  resumeUrl: "../assets/Hezron_Ndirangu_Gatama_Resume.pdf", // Replace with actual path
  email: "ndiranguh02@gmail.com",
  githubUrl: "https://github.com/Bigmanbiggiey",
  linkedinUrl: "https://linkedin.com/in/hezron-gatama"
};

export const HeroSection = () => (
  <section
    id="home"
    // Apply background colors for both modes and smooth transition
    className="min-h-screen flex items-center justify-center pt-24 transition-colors duration-500
               bg-linear-to-b from-gray-50 to-gray-100 
               dark:bg-linear-to-b dark:from-gray-900 dark:to-gray-800"
  >
    <div className="container mx-auto px-6 py-12 md:py-0">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* --- Left Content (Unchanged) --- */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* Main Heading Text */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4
                          text-gray-900 dark:text-white">
            Hi, I'm{" "}
            <span className="text-indigo-600 dark:text-indigo-400">{userData.name.split(" ")[0]}</span>
            <br />
            {userData.title}
          </h1>

          {/* Bio Text */}
          <p className="text-lg sm:text-xl max-w-lg mx-auto md:mx-0
                         text-gray-600 dark:text-gray-300">
            {userData.bio}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            {/* View Projects Button (Primary) */}
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full text-white bg-indigo-600 hover:bg-indigo-700 transition duration-300 font-medium shadow-md"
            >
              View Projects
            </a>

            {/* Download Resume Button (Secondary) */}
            <a
              href={userData.resumeUrl}
              download
              className="inline-flex items-center justify-center px-8 py-3 rounded-full border transition duration-300 font-medium shadow-sm
                          border-indigo-600 text-indigo-600 bg-white hover:bg-indigo-50 
                          dark:border-indigo-400 dark:text-indigo-400 dark:bg-gray-700 dark:hover:bg-gray-600"
            >
              <Download size={18} className="mr-2" />
              Download Resume
            </a>
          </div>

          {/* Social Icons */}
          <div className="mt-8 flex justify-center md:justify-start space-x-6">
            <a
              href={userData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition duration-300 
                          text-gray-500 hover:text-indigo-600 
                          dark:text-gray-400 dark:hover:text-indigo-400"
            >
              <Linkedin size={26} />
            </a>
            <a
              href={userData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition duration-300 
                          text-gray-500 hover:text-indigo-600
                          dark:text-gray-400 dark:hover:text-indigo-400"
            >
              <Github size={26} />
            </a>
          </div>
        </div>

        {/* --- Right Image --- */}
        <div className="md:w-1/3 flex justify-center">
          <img 
            src={Bazuuu} 
            alt="Profile picture of Nathan H. Developer" 
            className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-full shadow-2xl border-4 border-white dark:border-gray-800 transform hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  </section>
);
export default HeroSection;
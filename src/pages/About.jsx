import React, { useState, useEffect } from "react";
import { Code2, Rocket, Layers, Brain, GitBranch, Cloud, Database, Cpu, Zap, Server, Box } from "lucide-react";
import { motion } from "framer-motion";

// --- Animation Variants ---
const headingVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const iconContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const iconItemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

// --- Custom Typewriter Component ---
/**
 * Simulates a typing effect for the given text.
 * The text will stop typing when fully revealed.
 */
const Typewriter = ({ text, delay = 75, cursor = "|" }) => {
  // State to hold the currently visible text
  const [currentText, setCurrentText] = useState('');
  // State to track the index of the next character to display
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Check if we still have characters left to type
    if (currentIndex < text.length) {
      // Set a timeout to append the next character
      const timeout = setTimeout(() => {
        setCurrentText(prevText => prevText + text[currentIndex]);
        setCurrentIndex(prevIndex => prevIndex + 1);
      }, delay);
      
      // Clear the timeout if the component unmounts or before re-running the effect
      return () => clearTimeout(timeout);
    }
    // Dependency array ensures the effect re-runs when currentIndex, delay, or text change
  }, [currentIndex, delay, text]); 

  return (
    <span className="inline-block">
      {currentText}
      {/* Flashing Cursor Effect */}
      <span className="animate-blink font-light opacity-75">{currentIndex < text.length ? cursor : ''}</span>
    </span>
  );
};


// --- Static Data and Components ---

const TechIcons = [
  { name: "React", icon: <Code2 className="text-blue-500" /> },
  { name: "TailwindCSS", icon: <Layers className="text-teal-400" /> },
  { name: "Django", icon: <Server className="text-green-700" /> },
  { name: "PostgreSQL", icon: <Database className="text-blue-700" /> },
  { name: "Docker", icon: <Box className="text-sky-500" /> },
  { name: "Git", icon: <GitBranch className="text-orange-500" /> },
  { name: "AWS", icon: <Cloud className="text-yellow-500" /> },
  { name: ".NET", icon: <Zap className="text-purple-600" /> },
  { name: "Python", icon: <Cpu className="text-blue-400" /> },
];

const aboutSections = [
  {
    title: "My Journey",
    icon: <Code2 className="text-emerald-500 w-6 h-6" />,
    content: (
      <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-300">
        I’m a{" "}
        <span className="font-semibold text-emerald-500">
          self-taught developer
        </span>{" "}
        with{" "}
        <span className="font-semibold">
          2 years of hands-on experience
        </span>{" "}
        building practical and impactful solutions. My journey began as a{" "}
        <span className="font-semibold">Network Engineer</span>, where I
        delivered{" "}
        <span className="italic">
          internet installations, CCTV setups, access control systems,
        </span>{" "}
        and more. It was during this time that I discovered{" "}
        <span className="font-semibold text-emerald-500">Python</span>, and
        I’ve been hooked ever since.
      </p>
    ),
    alignment: "right",
  },
  {
    title: "Tech Stack",
    icon: <Layers className="text-emerald-500 w-6 h-6" />,
    content: (
      <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-300">
        Over time, I transitioned fully into{" "}
        <span className="font-semibold text-emerald-500">
          full-stack development
        </span>
        . My current stack includes{" "}
        <span className="font-semibold">React</span>,{" "}
        <span className="font-semibold">Tailwind CSS</span>,{" "}
        <span className="font-semibold">Django & Django REST Framework</span>
        , and <span className="font-semibold">PostgreSQL</span>. I’m also
        experienced with{" "}
        <span className="font-semibold">
          Docker, Git, REST APIs, and scalable architecture
        </span>
        .
      </p>
    ),
    alignment: "left",
  },
  {
    title: "Continuous Learning",
    icon: <Brain className="text-emerald-500 w-6 h-6" />,
    content: (
      <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-300">
        I’m currently sharpening my{" "}
        <span className="font-semibold text-emerald-500">AWS Cloud</span>{" "}
        skills while expanding into{" "}
        <span className="font-semibold text-emerald-500">
          C# and the .NET Framework
        </span>
        , pushing myself beyond the Python/JavaScript ecosystem to stay
        versatile.
      </p>
    ),
    alignment: "right",
  },
  {
    title: "My Philosophy",
    icon: <Rocket className="text-emerald-500 w-6 h-6" />,
    content: (
      <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-300">
        I believe in building{" "}
        <span className="font-semibold text-emerald-500">
          scalable, user-friendly systems
        </span>{" "}
        and thrive in both solo and collaborative environments. My goal is
        to evolve into a{" "}
        <span className="font-semibold text-emerald-500">
          versatile full-stack developer
        </span>
        , blending technical expertise with creative problem-solving to
        craft meaningful software solutions.
      </p>
    ),
    alignment: "left",
  },
];

const AboutSectionItem = ({ title, icon, content, alignment }) => {
  const isRight = alignment === "right";
  
  const slideVariants = {
    hidden: { opacity: 0, x: isRight ? 50 : -50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      } 
    },
  };

  return (
    <motion.div
      className={`flex md:w-1/2 p-4 
        ${isRight ? 'md:ml-auto md:pr-0 md:border-l-4 md:border-emerald-500' : 'md:mr-auto md:pl-0 md:border-r-4 md:border-emerald-500'}
        md:p-8
      `}
      variants={slideVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className={`w-full ${isRight ? 'md:text-right' : 'md:text-left'}`}>
        <div className={`flex items-center gap-3 mb-4 text-gray-900 dark:text-white ${isRight ? 'md:justify-end' : 'md:justify-start'}`}>
          {isRight && <h3 className="text-2xl font-semibold">{title}</h3>}
          {icon}
          {!isRight && <h3 className="text-2xl font-semibold">{title}</h3>}
        </div>
        {content}
      </div>
    </motion.div>
  );
};

const About = () => {
  // Use the full job title for the typewriter effect
  const jobTitleToAnimate = "Full-Stack Developer";

  // We need to add a flashing cursor animation definition to the style
  const style = `
    @keyframes blink {
      50% { opacity: 0; }
    }
    .animate-blink {
      animation: blink 0.8s step-end infinite;
    }
  `;

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center 
                 bg-gray-50 text-gray-800 
                 dark:bg-gray-800 dark:text-gray-200 
                 px-6 py-20 transition-colors duration-500"
    >
      {/* Inject style for the cursor animation */}
      <style>{style}</style>
      
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
        variants={headingVariants}
        initial="hidden"
        animate="visible"
      >
        About Me{" "}
        {/* Replaced static title with the Typewriter component */}
        <span className="block text-2xl md:text-3xl font-semibold text-emerald-500 mt-4 h-8 md:h-10 min-w-full">
          <Typewriter text={jobTitleToAnimate} />
        </span>
      </motion.h2>

      <div className="max-w-4xl mx-auto w-full space-y-12">
        {aboutSections.map((section, index) => (
          <AboutSectionItem
            key={index}
            title={section.title}
            icon={section.icon}
            content={section.content}
            alignment={section.alignment}
          />
        ))}
      </div>

      <motion.div
        className="mt-16 pt-10 border-t border-gray-300 dark:border-gray-700 w-full max-w-5xl flex flex-wrap justify-center gap-8 text-5xl text-gray-500 dark:text-gray-400"
        variants={iconContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {TechIcons.map((tech) => (
          <motion.div key={tech.name} variants={iconItemVariants}>
            <div className={`transition-transform transform hover:scale-110`}>
              {tech.icon}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default About;

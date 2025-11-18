import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaNodeJs,
  FaReact,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiDjango,
  SiFlask,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiDotnet,
  SiCloudflare,
  SiDocker,
  SiKubernetes,
  SiMongodb,
} from "react-icons/si";
import { MdApi } from "react-icons/md";
import { DiJavascript1 } from "react-icons/di";
import { motion } from "framer-motion";
import CSharpLogo from "../assets/c-sharp.png";
import { Zap, Server, Database, Box, Globe, Code } from "lucide-react"; 

export default function Skills() {
  const categories = [
    {
      title: "Frontend",
      icon: <Code size={24} className="text-indigo-600 dark:text-indigo-400" />,
      skills: [
        { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-3xl" /> },
        { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-3xl" /> },
        { name: "JavaScript", icon: <FaJs className="text-yellow-500 text-3xl" /> },
        { name: "TailwindCSS", icon: <SiTailwindcss className="text-cyan-500 text-3xl" /> },
        { name: "React", icon: <FaReact className="text-cyan-500 text-3xl" /> },
        { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600 text-3xl" /> },
      ],
    },
    {
      title: "Backend",
      icon: <Server size={24} className="text-indigo-600 dark:text-indigo-400" />,
      skills: [
        { name: "Django", icon: <SiDjango className="text-green-700 text-3xl" /> },
        { name: "Flask", icon: <SiFlask className="text-gray-700 text-3xl dark:text-gray-300" /> }, 
        { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-3xl" /> },
        { name: "Python", icon: <FaPython className="text-green-700 text-3xl" /> },
        { name: "FastAPI", icon: <SiFastapi className="text-teal-600 text-3xl" /> },
        { name: "Javascript", icon: <DiJavascript1 className="text-yellow-500 text-3xl" /> }, 
        { name: "REST API", icon: <MdApi className="text-indigo-500 text-3xl" /> },
      ],
    },
    {
      title: "Database",
      icon: <Database size={24} className="text-indigo-600 dark:text-indigo-400" />,
      skills: [
        { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-700 text-3xl" /> },
        { name: "MySQL", icon: <SiMysql className="text-blue-600 text-3xl" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-green-600 text-3xl" /> },
      ],
    },
    {
      title: "Containerization & Orchestration",
      icon: <Box size={24} className="text-indigo-600 dark:text-indigo-400" />,
      skills: [
        { name: "Docker", icon: <SiDocker className="text-blue-400 text-3xl" /> },
        { name: "Kubernetes", icon: <SiKubernetes className="text-blue-700 text-3xl" /> },
      ],
    },
    {
      title: "Networking",
      icon: <Globe size={24} className="text-indigo-600 dark:text-indigo-400" />,
      skills: [
        { name: "Networking Basics", icon: <FaDatabase className="text-gray-500 text-3xl dark:text-gray-400" /> }, 
      ],
    },
    {
      title: "Learning",
      icon: <Zap size={24} className="text-indigo-600 dark:text-indigo-400" />,
      skills: [
        {
          name: "C#",
          icon: <img src={CSharpLogo} alt="C#" className="w-8 h-8" />,
        },
        { name: ".NET Framework", icon: <SiDotnet className="text-blue-500 text-3xl" /> },
        { name: "Cloud", icon: <SiCloudflare className="text-orange-500 text-3xl" /> },
      ],
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section 
      id="skills"
      className="min-h-screen bg-white dark:bg-gray-900 py-16 px-6 transition-colors duration-500"
    >
      <motion.h2
        className="text-4xl font-extrabold text-center mb-16 relative pb-3 text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="relative">
          Technical Skills
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 md:w-20 h-1 bg-indigo-600 rounded-full"></span>
        </span>
      </motion.h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, i) => (
          <motion.div
            key={category.title}
            className="bg-white dark:bg-gray-800 p-8 rounded-3xl border-t-4 border-indigo-600 shadow-xl transition duration-500 hover:shadow-2xl dark:hover:shadow-indigo-900/40 hover:border-b-4"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.1 }} 
          >
            {/* Category Header */}
            <div className="flex items-center space-x-3 mb-6 pb-3 border-b border-indigo-100 dark:border-indigo-900">
              {category.icon} 
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {category.title}
              </h3>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 gap-4">
              {category.skills.map((skill, j) => (
                <motion.div
                  key={skill.name}
                  className="flex items-center space-x-3 p-4 rounded-xl shadow-inner cursor-pointer
                             bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-700
                             transition duration-200 
                             hover:bg-indigo-50 dark:hover:bg-indigo-900/30" // Tailwind handles hover color
                  whileHover={{ 
                    scale: 1.05, 
                  }} // Framer Motion only animates scale
                  transition={{ duration: 0.2 }}
                >
                  <div className="shrink-0">{skill.icon}</div>
                  {/* Skill Name Text */}
                  <span className="font-semibold text-base text-gray-700 dark:text-gray-200">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
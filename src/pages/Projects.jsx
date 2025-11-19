// src/pages/Projects.jsx
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ExternalLink, Layers, ChevronDown, ChevronUp } from "lucide-react";

import proj1 from "../assets/project1-screenshot.JPG";
import proj2 from "../assets/project2-screenshot.JPG";
import proj3 from "../assets/project-3.JPG";
import proj4 from "../assets/project-4.JPG";
import proj5 from "../assets/project-5.JPG";
import proj6 from "../assets/project-6.JPG"

// --- Custom Component for Description with Read More Toggle ---
const ProjectInfo = ({ description, fullDescription, stack, link }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayDescription = isExpanded ? fullDescription : description;
  const isDescriptionTruncated = fullDescription && fullDescription.length > description.length;

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-white dark:bg-gray-800 rounded-b-2xl md:rounded-l-none md:rounded-r-2xl shadow-inner dark:shadow-indigo-900/10">
      <div>
        {/* Tech Stack */}
        <div className="mb-4">
          <h4 className="flex items-center text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">
            <Layers size={18} className="mr-2 text-indigo-500" />
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2 text-sm">
            {stack.map((tech, i) => (
              <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full font-medium dark:bg-indigo-900 dark:text-indigo-300">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className={`text-gray-700 dark:text-gray-300 ${isExpanded ? 'mb-4' : 'mb-2'}`}>
          {displayDescription}
        </p>
        
        {/* Read More Button */}
        {isDescriptionTruncated && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition duration-200 text-sm"
          >
            {isExpanded ? (
              <>
                Show Less <ChevronUp size={16} className="ml-1" />
              </>
            ) : (
              <>
                Read More <ChevronDown size={16} className="ml-1" />
              </>
            )}
          </button>
        )}
      </div>

      {/* View Site Button (Bottom Aligned) */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center w-full justify-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition shadow-md"
        >
          <ExternalLink size={18} className="mr-2" />
          View Live Site
        </a>
      </div>
    </div>
  );
};

// --- Main Projects Component ---
export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website For a Chef",
      description: "A modern and elegant chef portfolio website designed to showcase catering services, menus, and event bookings.",
      fullDescription: "A modern and elegant chef portfolio website designed to showcase catering services, menus, and event bookings with a clean, fully responsive layout. Implemented SEO best practices for local search visibility.",
      stack: ["React", "Tailwind CSS", "Vercel"],
      image: proj1,
      link: "https://chef-mashua.vercel.app/",
    },
    {
      title: "An Online Flower Store",
      description: "An e-commerce flower shop with cart, checkout, and M-Pesa payment integration.",
      fullDescription: "A full-stack e-commerce flower shop featuring user authentication, shopping cart management, seamless checkout, and integrated M-Pesa payment gateway for local transactions. Built with a scalable API.",
      stack: ["React", "Node.js", "Express", "MongoDB", "M-Pesa API, PostgreSQL"],
      image: proj2,
      link: "https://yourflowerstore.com",
    },
    {
      title: "A Pet Minder's Website",
      description: "A friendly pet-sitting and dog-walking service website, optimized for mobile and SEO.",
      fullDescription: "A friendly pet-sitting and dog-walking service website, optimized for mobile and SEO to help attract more clients online. Features a dynamic booking form and service rate calculator.",
      stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React", "TailwindCSS"],
      image: proj3,
      link: "https://petpalke.vercel.app/",
    },
    {
      title: "Karathi Greenscape Company",
      description: "An e-commerce store for a wholesale plants and flower distributor.",
      fullDescription: "A fully functional e commerce website for Karathi GreenScape Company. Includes User Management and Authentication, Cart and Checkout, Client-side and Admin-side and so much more",
      stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Django", "React", "TailwindCSS", "REST API", "PostgreSQL" ],
      image: proj4,
      link: "https://karathi-greenscape-company.vercel.app/",
    },
    {
      title: "Initial Portfolio",
      description: "My first portfolio design.",
      fullDescription: "A website to showcase my journey as a developer",
      stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Django", "React", "TailwindCSS", "REST API", "PostgreSQL" ],
      image: proj5,
      link: "https://portfolio-nathan-lovat.vercel.app/",
    },
    {
      title: "Current Portfolio",
      description: "My portfolio redesigned.",
      fullDescription: "A website to showcase my journey as a developer",
      stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Django", "React", "TailwindCSS", "REST API", "PostgreSQL" ],
      image: proj6,
      link: "https://nathan-codes.vercel.app/",
    },
  ];

  return (
    <section 
      id="projects" 
      className="py-20 px-6 transition-colors duration-500
                bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 
                        text-gray-900 dark:text-white">
          My Projects
        </h2>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          loop={true}
          className="projects-swiper rounded-2xl shadow-xl dark:shadow-indigo-900/20"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col md:flex-row w-full h-auto rounded-2xl overflow-hidden shadow-2xl dark:shadow-indigo-900/40">
                
                {/* 80% Picture Side */}
                <div className="w-full md:w-3/4 h-[350px] md:h-[600px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>

                {/* 20% Wording/Stack Side */}
                <div className="w-full md:w-1/4">
                  <ProjectInfo
                    description={project.description}
                    fullDescription={project.fullDescription}
                    stack={project.stack}
                    link={project.link}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
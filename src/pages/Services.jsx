// src/pages/Services.jsx
import { motion } from "framer-motion";
import { FaCode, FaServer, FaMobileAlt, FaNetworkWired, FaDatabase, FaChalkboardTeacher } from "react-icons/fa";

const services = [
  {
    title: "Web Development",
    description:
      "Building responsive, fast, and modern websites using React, Django, and TailwindCSS.",
    icon: <FaCode />,
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    title: "Backend Development",
    description:
      "Designing secure and scalable APIs with Django REST Framework, Node.js, and PostgreSQL.",
    icon: <FaServer />,
    gradient: "from-indigo-500 to-purple-400",
  },
  {
    title: "Mobile-Friendly Solutions",
    description:
      "Creating progressive web apps and ensuring seamless experiences across devices.",
    icon: <FaMobileAlt />,
    gradient: "from-pink-500 to-rose-400",
  },
  {
    title: "Networking & Infrastructure",
    description:
      "Setting up and managing networks, cloud deployments, and containerized applications with Docker & Kubernetes.",
    icon: <FaNetworkWired />,
    gradient: "from-green-500 to-emerald-400",
  },
  {
    title: "Database Management",
    description:
      "Designing, optimizing, and managing relational and NoSQL databases.",
    icon: <FaDatabase />,
    gradient: "from-amber-500 to-yellow-400",
  },
  {
    title: "Consultation & Training",
    description:
      "Providing technical consultation, mentorship, and hands-on workshops.",
    icon: <FaChalkboardTeacher />,
    gradient: "from-sky-500 to-blue-400",
  },
];

export default function Services() {
  return (
    <section 
      id="services"
      className="relative overflow-hidden py-24 px-6 transition-colors duration-500 
                 bg-linear-to-b from-gray-50 via-white to-gray-100 
                 dark:bg-linear-to-b dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"
    >
      
      {/* Decorative background wave (Top) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-0">
        <svg
          // SVG color must be the same as the main section's background start color to blend seamlessly
          className="relative block w-full h-20 text-gray-50 dark:text-gray-900" 
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            d="M0,128L40,133.3C80,139,160,149,240,138.7C320,128,400,96,480,117.3C560,139,640,213,720,224C800,235,880,181,960,144C1040,107,1120,85,1200,106.7C1280,128,1360,192,1400,224L1440,256V0H0Z"
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <motion.h2
          className="text-5xl font-extrabold text-center mb-6 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          What I <span className="text-blue-600 dark:text-blue-400">Do Best</span>
        </motion.h2>
        <p className="text-center mb-20 max-w-3xl mx-auto 
                      text-gray-600 dark:text-gray-400">
          I craft digital experiences that are fast, scalable, and visually engaging — powered by clean code and modern technology.
        </p>

        {/* Services grid with curves */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={i}
              // Card background, shadow, and hover effect updated for dark mode
              className="group relative p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 backdrop-blur-xl border 
                         bg-white/60 dark:bg-gray-800/50 
                         border-white/20 dark:border-gray-700/50"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Icon bubble - No change needed, colors are fixed gradients */}
              <div
                className={`w-16 h-16 rounded-full bg-linear-to-br ${service.gradient} flex items-center justify-center text-white text-3xl shadow-lg mb-6 group-hover:scale-110 transition`}
              >
                {service.icon}
              </div>

              {/* Title and Description Text */}
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="leading-relaxed text-gray-600 dark:text-gray-400">
                {service.description}
              </p>

              {/* Bottom gradient indicator - No change needed, uses fixed gradient */}
              <div
                className={`absolute -bottom-2 left-0 w-full h-1 rounded-full bg-linear-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition`}
              ></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0 rotate-180">
        <svg
          // SVG color must be the same as the main section's background end color to blend seamlessly
          className="relative block w-full h-20 text-gray-100 dark:text-gray-900" 
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            d="M0,128L40,133.3C80,139,160,149,240,138.7C320,128,400,96,480,117.3C560,139,640,213,720,224C800,235,880,181,960,144C1040,107,1120,85,1200,106.7C1280,128,1360,192,1400,224L1440,256V0H0Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
// src/components/Footer.jsx
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/yourusername", label: "GitHub" },
    { icon: FaLinkedin, href: "https://linkedin.com/in/yourprofile", label: "LinkedIn" },
    { icon: FaTwitter, href: "https://twitter.com/yourhandle", label: "Twitter" },
    { icon: FaEnvelope, href: "mailto:youremail@example.com", label: "Email" },
  ];

  return (
    <footer 
      className="bg-gray-800 text-white 
                 dark:bg-gray-950 
                 py-10 px-6 transition-colors duration-500 border-t border-gray-700/50"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        
        {/* Company Name / Logo */}
        <div className="mb-6 md:mb-0">
          <h4 className="text-2xl font-bold text-indigo-400">
            BigMan<span className="text-white dark:text-gray-200">Tech</span>
          </h4>
        </div>

        {/* Social Links */}
        <div className="flex space-x-6 mb-6 md:mb-0">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a 
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                // Icon styling for dark mode
                className="text-gray-400 hover:text-indigo-400 dark:hover:text-indigo-300 transition-colors duration-300"
              >
                <Icon size={24} />
              </a>
            );
          })}
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Built with React & Tailwind CSS. © {new Date().getFullYear()} BigMan Technologies.
        </p>
      </div>
    </footer>
  );
}
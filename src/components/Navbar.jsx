// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react"; 
// Note: You must ensure 'useDarkMode' is accessible (e.g., imported in App.jsx and passed down, or imported directly here if preferred).

// Define ThemeToggle inline for completeness as you did.
const ThemeToggle = ({ theme, toggleTheme }) => (
  <button
    onClick={toggleTheme}
    aria-label="Toggle Dark/Light Mode"
    className="p-2 rounded-full transition duration-300 focus:outline-none 
               text-gray-600 dark:text-gray-300
               bg-gray-100 dark:bg-gray-700
               hover:bg-gray-200 dark:hover:bg-gray-600" // Improved hover contrast
  >
    {theme === 'light' ? (
      <Moon size={24} className="text-indigo-600" /> // Using a strong color for contrast
    ) : (
      <Sun size={24} className="text-yellow-400" /> // Standard yellow for Sun
    )}
  </button>
);


// Navbar component now accepts theme props
export default function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); 

  const toggleMenu = () => setIsOpen(!isOpen);

  // Apply background based on scroll position for visibility
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClasses = `font-medium tracking-wide transition duration-300 
                       text-gray-800 dark:text-gray-200 
                       hover:text-indigo-600 dark:hover:text-yellow-400`; // Use indigo/yellow accent
  
  // Base class for Navbar container
  const navBaseClasses = `fixed top-0 w-full px-6 py-4 flex justify-end items-center z-50 transition-all duration-300`;
  
  // Dynamic background style based on scroll and theme
  const navDynamicBg = isScrolled 
    ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-md"
    : "bg-transparent";


  return (
    // Combine base and dynamic classes
    <nav className={`${navBaseClasses} ${navDynamicBg}`}> 
      {/* Desktop Links */}
      <ul className="hidden md:flex space-x-8 items-center">
        <li><a href="#hero" className={linkClasses}>Hero</a></li>
        <li><a href="#about" className={linkClasses}>About</a></li>
        <li><a href="#projects" className={linkClasses}>Projects</a></li>
        <li><a href="#skills" className={linkClasses}>Skills</a></li>
        <li><a href="#services" className={linkClasses}>Services</a></li>
        <li><a href="#blog" className={linkClasses}>Blog</a></li>
        <li><a href="#contact" className={linkClasses}>Contact</a></li>
        
        {/* Theme Toggle in Desktop View */}
        <li><ThemeToggle theme={theme} toggleTheme={toggleTheme} /></li>
      </ul>

      {/* Mobile Menu Button & Toggle */}
      <div className="flex items-center space-x-4 md:hidden">
        {/* Theme Toggle in Mobile View */}
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        
        <button
          className="ml-auto focus:outline-none 
                     text-gray-800 dark:text-gray-200" // Ensures button icon color adjusts
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>


      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 w-full shadow-xl md:hidden py-6 
                        bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm"> {/* Ensures backdrop color adapts */}
          <ul className="flex flex-col items-center space-y-4">
            <li><a href="#hero" className={linkClasses}>Hero</a></li>
            <li><a href="#about" onClick={toggleMenu} className={linkClasses}>About</a></li>
            <li><a href="#projects" onClick={toggleMenu} className={linkClasses}>Projects</a></li>
            <li><a href="#skills" onClick={toggleMenu} className={linkClasses}>Skills</a></li>
            <li><a href="#services" onClick={toggleMenu} className={linkClasses}>Services</a></li>
            <li><a href="#blog" onClick={toggleMenu} className={linkClasses}>Blog</a></li>
            <li><a href="#contact" onClick={toggleMenu} className={linkClasses}>Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
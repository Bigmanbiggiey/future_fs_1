import React from "react"; // Removed useState and useEffect as they are now handled by the hook

// Import reusable components
import Navbar from "./components/Navbar";
import { useDarkMode } from './hooks/useDarkMode'; // 🎉 The key import
import Footer from "./components/Footer";

// Import Pages
import Home from "./pages/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Skills from "./pages/Skills";
import Services from "./pages/Services";

export default function App() {
  // 1. Theme State Management: Use the custom hook to handle all logic
  const [isDarkMode, toggleDarkMode] = useDarkMode(); 
  
  // Convert boolean state to string for Navbar prop (if needed, but simpler to use boolean)
  // We'll pass the boolean down, which is cleaner.
  const theme = isDarkMode ? 'dark' : 'light';

  return (
    // 2. Global Dark/Light mode styles and smooth transition
    // Base styles are applied here, and the components handle the rest via the 'dark' class on <html>
    <div 
      className="flex flex-col min-h-screen scroll-smooth 
                 transition-colors duration-500"
    >
      {/* Navbar fixed at top - Pass the theme and toggle function */}
      <Navbar theme={theme} toggleTheme={toggleDarkMode} />
      
      {/* Main sections stacked vertically */}
      <main className="grow">
        <section id="hero"><Home /></section>
        <section id="about"><About /></section>
        <section id="skills"><Skills /></section> 
        <section id="projects"><Projects /></section>
        <section id="services"><Services /></section>
        <section id="blog"><Blog /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  );
}
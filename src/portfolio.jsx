import React, { useState } from 'react';
import { Menu, X, Mail, Github, Linkedin, Code, Briefcase, Download, Rocket, Star } from 'lucide-react';

// --- Configuration Data ---
const userData = {
  name: "Alex J. Developer",
  title: "Full-Stack Software Engineer",
  bio: "Passionate about building scalable applications, from pixel-perfect interfaces using React and Tailwind CSS to robust, secure APIs with Node.js and Express. Dedicated to continuous learning and delivering high-quality code. Ready for my next professional challenge.",
  resumeUrl: "/alex-j-developer-resume.pdf", // Placeholder URL
  email: "alex.developer@example.com",
  githubUrl: "https://github.com/alexjdev",
  linkedinUrl: "https://linkedin.com/in/alexjdev"
};

const skills = {
  frontend: ["React", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "Redux"],
  backend: ["Node.js", "Express.js", "Python (Flask)", "PostgreSQL", "MongoDB"],
  tools: ["Git/GitHub", "Docker", "Vercel", "Jest/Enzyme", "CI/CD"]
};

const projects = [
  {
    name: "Collaborative Whiteboard App",
    description: "A real-time drawing application built with React, leveraging WebSockets for instant synchronization across multiple users. Features include layer management and export options.",
    techStack: ["React", "TypeScript", "Node.js", "Socket.IO", "Tailwind"],
    github: "https://github.com/alexjdev/whiteboard-app",
    live: "#"
  },
  {
    name: "E-Commerce REST API",
    description: "A robust back-end for an e-commerce platform handling user authentication (JWT), product inventory, and order processing, securing 99% API uptime.",
    techStack: ["Express.js", "PostgreSQL", "JWT Auth", "Docker"],
    github: "https://github.com/alexjdev/ecommerce-api",
    live: "#"
  },
  {
    name: "Data Visualization Dashboard",
    description: "Interactive dashboard displaying financial metrics using D3.js integrated within a React application. Optimized for performance with virtualized lists and complex charting.",
    techStack: ["React", "D3.js", "Zustand", "Sass"],
    github: "https://github.com/alexjdev/viz-dashboard",
    live: "#"
  }
];

// --- Utility Components ---

const Navbar = ({ sections }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full z-30 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-gray-900 transition duration-300 hover:text-indigo-600">
          {userData.name.split(' ')[0]}
          <span className="text-indigo-600">Dev</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {sections.map(({ id, name }) => (
            <a key={id} href={`#${id}`} className="text-gray-600 hover:text-indigo-600 transition duration-300 font-medium">
              {name}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-800" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-white transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'h-auto opacity-100 py-4' : 'h-0 opacity-0'}`}>
        <nav className="flex flex-col space-y-3 px-6">
          {sections.map(({ id, name }) => (
            <a key={id} href={`#${id}`} onClick={() => setIsOpen(false)} className="text-gray-700 hover:bg-indigo-50 px-3 py-2 rounded-lg font-medium">
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

const Section = ({ id, title, icon, children }) => (
  <section id={id} className="py-20 md:py-32 scroll-mt-20">
    <div className="container mx-auto px-6">
      <div className="flex items-center justify-center space-x-3 mb-10">
        {React.cloneElement(icon, { size: 32, className: "text-indigo-600" })}
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">{title}</h2>
      </div>
      {children}
    </div>
  </section>
);

const ProjectCard = ({ project }) => (
  <div className="bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 overflow-hidden flex flex-col h-full">
    <div className="p-6 flex flex-col grow">
      <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
      <p className="text-gray-600 mb-4 grow">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.techStack.map(tech => (
          <span key={tech} className="px-3 py-1 text-xs font-semibold bg-indigo-100 text-indigo-700 rounded-full">{tech}</span>
        ))}
      </div>
      <div className="flex space-x-4 mt-auto pt-4 border-t border-gray-100">
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 font-medium transition duration-300">
          <Rocket size={18} />
          <span>Live Demo</span>
        </a>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium transition duration-300">
          <Github size={18} />
          <span>Code</span>
        </a>
      </div>
    </div>
  </div>
);


// --- Main Sections ---

const HeroSection = () => (
  <section id="home" className="min-h-screen pt-24 flex items-center bg-gray-50">
    <div className="container mx-auto px-6 py-12 md:py-0">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Hi, I'm <span className="text-indigo-600">{userData.name.split(' ')[0]}</span>.
            <br />
            {userData.title}
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-lg">{userData.bio.split('.')[0]}.</p>
          <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#projects" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 transition duration-300 transform hover:scale-105">
              View Projects
            </a>
            <a href={userData.resumeUrl} download className="inline-flex items-center justify-center px-8 py-3 border border-indigo-600 text-base font-medium rounded-full text-indigo-600 bg-white hover:bg-indigo-50 transition duration-300 transform hover:scale-105">
              <Download size={18} className="mr-2" />
              Download Resume
            </a>
          </div>
          <div className="mt-8 flex space-x-4">
            <a href={userData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-600 transition duration-300">
              <Linkedin size={24} />
            </a>
            <a href={userData.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-600 transition duration-300">
              <Github size={24} />
            </a>
          </div>
        </div>

        <div className="md:w-1/3 flex justify-center">
          {/* Placeholder for professional image */}
          <div className="w-64 h-64 md:w-80 md:h-80 bg-indigo-200 rounded-full flex items-center justify-center shadow-2xl border-4 border-white overflow-hidden">
            <span className="text-4xl text-indigo-700 font-semibold">AJ</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <Section id="about" title="About Me" icon={<Briefcase />}>
    <div className="max-w-3xl mx-auto text-center">
      <p className="text-lg text-gray-700 leading-relaxed">{userData.bio}</p>
    </div>
  </Section>
);

const SkillsSection = () => (
  <Section id="skills" title="Key Skills" icon={<Code />}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
      {Object.entries(skills).map(([category, list]) => (
        <div key={category} className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-indigo-500">
          <h3 className="text-2xl font-semibold mb-4 capitalize text-gray-900">{category}</h3>
          <ul className="space-y-2">
            {list.map(skill => (
              <li key={skill} className="flex items-center text-gray-700">
                <Star size={16} className="text-indigo-500 mr-2 shrink-0" fill="currentColor" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

const ProjectsSection = () => (
  <Section id="projects" title="Featured Projects" icon={<Rocket />}>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </div>
    <div className="text-center mt-12">
      <p className="text-lg text-gray-600">Want to see more? Check out my full repository on <a href={userData.githubUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-bold hover:underline">GitHub</a>.</p>
    </div>
  </Section>
);

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(''); // 'idle', 'loading', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // ** CRITICAL: This fetch request targets the Vercel Serverless Function (see documentation file) **
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // Clear form
      } else {
        // Log the error response body for debugging
        const errorData = await response.json();
        console.error("API Error:", errorData);
        setStatus('error');
      }
    } catch (error) {
      console.error("Network or Fetch Error:", error);
      setStatus('error');
    }
  };

  let statusMessage;
  if (status === 'loading') statusMessage = <p className="text-indigo-600">Sending message...</p>;
  if (status === 'success') statusMessage = <p className="text-green-600 font-semibold">Message sent successfully! I'll get back to you soon.</p>;
  if (status === 'error') statusMessage = <p className="text-red-600 font-semibold">Failed to send message. Please try again or email me directly at {userData.email}.</p>;

  return (
    <Section id="contact" title="Get In Touch" icon={<Mail />}>
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-2xl border-t-4 border-indigo-600">
        <p className="text-center text-lg text-gray-600 mb-6">
          Whether you have a job opportunity, a project idea, or just want to chat, feel free to contact me using the form below.
        </p>
        <form onSubmit={handleContactSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border"
              disabled={status === 'loading'}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border"
              disabled={status === 'loading'}
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea
              name="message"
              id="message"
              rows="4"
              required
              value={formData.message}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border resize-none"
              disabled={status === 'loading'}
            ></textarea>
          </div>
          {statusMessage && <div className="text-center mt-4">{statusMessage}</div>}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 disabled:opacity-50"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </Section>
  );
};

const Footer = () => (
  <footer className="bg-gray-800 text-white py-8">
    <div className="container mx-auto px-6 text-center">
      <div className="flex justify-center space-x-6 mb-4">
        <a href={userData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300">
          <Linkedin size={24} />
        </a>
        <a href={userData.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300">
          <Github size={24} />
        </a>
        <a href={`mailto:${userData.email}`} className="text-gray-400 hover:text-white transition duration-300">
          <Mail size={24} />
        </a>
      </div>
      <p className="text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} {userData.name}. All rights reserved. | Built with React and Tailwind CSS.
      </p>
    </div>
  </footer>
);

export default function App() {
  const sections = [
    { id: 'home', name: 'Home' },
    { id: 'about', name: 'About' },
    { id: 'skills', name: 'Skills' },
    { id: 'projects', name: 'Projects' },
    { id: 'contact', name: 'Contact' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* Set up Tailwind for Inter font and smooth scrolling */}
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
          /* Custom styles for professional portfolio look */
          .font-sans {
            font-family: 'Inter', sans-serif;
          }
        `}
      </style>
      {/* SEO Meta Tags are typically handled in the main public/index.html file 
          or via React Helmet in a real setup, but we'll include a note here. 
          The critical meta tag for responsiveness is below: */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>{userData.name} | Professional Full-Stack Developer Portfolio</title>
      <meta name="description" content="Alex J. Developer's professional portfolio showcasing full-stack projects built with React, Node.js, and modern web technologies. Hire me for your next project." />

      <Navbar sections={sections} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

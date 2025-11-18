// src/pages/Blog.jsx
import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const Blog = () => {
  const [expandedPost, setExpandedPost] = useState(null);

  const toggleExpand = (id) => {
    setExpandedPost(expandedPost === id ? null : id);
  };

  const posts = [
    {
      id: 1,
      title: "Getting Started with My Developer Journey",
      date: "August 2025",
      excerpt:
        "A little story about how I began coding, the challenges I faced, and what kept me motivated.",
      content: `Back in high school, I stumbled upon programming while trying to build a 
      simple calculator in Python. At first, it felt impossible—I remember spending hours 
      debugging simple errors. But those moments of finally getting something to work 
      gave me a rush that kept me going. Over time, I explored web development, 
      building small projects like a to-do list and a personal portfolio. 

      One of the biggest challenges was staying consistent. Some days, I felt stuck or 
      overwhelmed, but I learned to break problems into smaller steps. Joining online 
      coding communities and reading about other developers’ journeys also kept me 
      motivated. Today, I see coding not just as a skill, but as a mindset: solving 
      problems creatively and persistently.`,
    },
    {
      id: 2,
      title: "Why I’m Learning AWS and .NET",
      date: "September 2025",
      excerpt:
        "Exploring how cloud and .NET skills will help me grow as a full-stack developer.",
      content: `As I advanced in my developer journey, I realized that mastering frameworks 
      like React and Django was only part of the puzzle. Modern applications need to scale, 
      stay reliable, and integrate with other systems. That’s where cloud platforms and 
      enterprise frameworks come in. 

      AWS provides a solid foundation for hosting, managing databases, and deploying 
      services at scale. Learning it opens doors to DevOps practices like CI/CD pipelines 
      and serverless functions. 

      On the other hand, .NET and C# are powerful for building enterprise-level 
      applications. Many organizations rely on them, especially in finance and healthcare. 
      By combining my full-stack web skills with AWS and .NET, I’m preparing myself to 
      tackle both startup-style apps and large-scale enterprise projects.`,
    },
    {
      id: 3,
      title: "Balancing Learning and Building",
      date: "September 2025",
      excerpt:
        "How I manage learning new technologies while still building real-world projects.",
      content: `As developers, we’re constantly tempted by shiny new technologies. 
      Every week, there seems to be a new framework or tool making headlines. While 
      staying updated is important, I’ve realized that practical learning comes from 
      building. 

      I balance the two by setting goals. For example, when I wanted to learn FastAPI, 
      I challenged myself to build a REST API for a task management app. This way, I 
      wasn’t just following tutorials—I was solving problems I actually cared about. 

      Building keeps me grounded while learning ensures I grow. Together, they form 
      the perfect loop for continuous improvement.`,
    },
  ];

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section 
      id="blog"
      className="relative min-h-screen px-6 py-16 transition-colors duration-500
                 bg-gray-50 dark:bg-gray-900"
    >
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-indigo-600 dark:bg-pink-500 origin-left z-50"
        style={{ scaleX }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Page Title */}
        <h2 className="text-4xl font-extrabold mb-6 
                       text-gray-800 dark:text-white">
          Blog
        </h2>
        <p className="text-lg mb-12 
                      text-gray-600 dark:text-gray-400">
          Thoughts, tutorials, and stories from my coding journey.
        </p>

        {/* Blog Posts List */}
        <div className="space-y-8">
          {posts.map((post) => (
            <div
              key={post.id}
              // Card background and shadow updated for dark mode
              className="p-6 rounded-2xl shadow-md hover:shadow-xl transition 
                         bg-white dark:bg-gray-800 dark:shadow-gray-700/50 dark:hover:shadow-indigo-900/40"
            >
              <h3 className="text-2xl font-bold mb-2 
                             text-gray-800 dark:text-white">
                {post.title}
              </h3>
              <p className="text-sm mb-4 
                            text-gray-500 dark:text-gray-400">{post.date}</p>
              <p className="mb-4 
                            text-gray-600 dark:text-gray-300">
                {expandedPost === post.id ? post.content : post.excerpt}
              </p>
              <button
                onClick={() => toggleExpand(post.id)}
                // Button gradient remains fixed, but added a dark mode shadow
                className="px-5 py-2 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition 
                           dark:shadow-pink-500/50"
              >
                {expandedPost === post.id ? "Show Less" : "Read More"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
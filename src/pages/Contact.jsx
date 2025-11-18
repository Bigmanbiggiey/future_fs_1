import { useState } from "react";

// --- Configuration ---
// IMPORTANT: Update this URL to match your running Node.js server endpoint
const API_ENDPOINT = "http://localhost:5000/submit-form"; 

export default function Contact() {
  // Status state to manage UI feedback (idle, loading, success, error)
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Prevent multiple submissions while waiting for response
    if (status === "loading") return;
    
    setStatus("loading");

    const form = e.target;
    const formData = new FormData(form);
    
    // Convert FormData to a plain JavaScript object (key: value)
    const formObject = Object.fromEntries(formData.entries());

    try {
      // 1. Fetch Request updated for Nodemailer service
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        // CRITICAL: Set content type to application/json for Express middleware
        headers: { 
          "Content-Type": "application/json",
        },
        // Send the form data as a JSON string
        body: JSON.stringify(formObject),
      });

      if (response.ok) {
        // Success: Server received and processed the email
        setStatus("success");
        form.reset(); // Clear the form fields
      } else {
        // Error: Server responded with a non-200 status (e.g., 400 or 500)
        setStatus("error");
      }
    } catch (error) {
      // Catch network errors (e.g., server is offline)
      console.error("Submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <section 
      id="contact"
      // Main section background
      className="min-h-screen flex items-center justify-center p-6 transition-colors duration-500
                 bg-gray-50 dark:bg-gray-900"
    >
      <form
        onSubmit={handleSubmit}
        // Form card background and shadow
        className="shadow-xl rounded-2xl p-8 w-full max-w-lg space-y-6 transition-colors duration-500
                   bg-white dark:bg-gray-800 dark:shadow-2xl dark:shadow-indigo-900/50"
      >
        <h2 className="text-3xl font-bold 
                        text-gray-900 dark:text-white">
          Get In Touch
        </h2>
        <p className="text-lg 
                      text-gray-700 dark:text-gray-400">
          I'd love to hear from you! Whether you have a project in mind or just
          want to connect, feel free to reach out.
        </p>

        {/* Input Fields (Names correspond to req.body in server.js) */}
        <input
          type="text"
          name="name" // Used to grab the name
          placeholder="Your Name"
          required
          className="w-full border rounded-xl px-4 py-3 transition-colors duration-300
                     border-gray-300 focus:border-blue-500 focus:ring-blue-300 focus:ring-2
                     dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 dark:focus:border-indigo-400 dark:focus:ring-indigo-700"
        />

        <input
          type="email"
          name="email" // Used to grab the email (for 'mailOptions.from' reply-to)
          placeholder="Your Email"
          required
          className="w-full border rounded-xl px-4 py-3 transition-colors duration-300
                     border-gray-300 focus:border-blue-500 focus:ring-blue-300 focus:ring-2
                     dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 dark:focus:border-indigo-400 dark:focus:ring-indigo-700"
        />

        <textarea
          name="message" // Used to grab the message content
          placeholder="Your Message"
          rows="5"
          required
          className="w-full border rounded-xl px-4 py-3 transition-colors duration-300
                     border-gray-300 focus:border-blue-500 focus:ring-blue-300 focus:ring-2
                     dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 dark:focus:border-indigo-400 dark:focus:ring-indigo-700"
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-linear-to-r from-blue-500 to-indigo-600 text-white font-semibold px-4 py-3 rounded-xl shadow-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed
                     dark:shadow-indigo-500/50"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {/* Status Messages */}
        {status === "success" && (
          <p className="text-green-600 dark:text-green-400 text-center mt-2">
            Message sent successfully ✅
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 dark:text-red-400 text-center mt-2">
            Oops! Something went wrong. ❌ Please ensure your Node.js server is running.
          </p>
        )}
      </form>
    </section>
  );
}
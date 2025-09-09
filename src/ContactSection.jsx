
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import React, { useState } from "react";

function ContactSection() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_88wpwpp", // Your EmailJS service ID
        "template_ei6wgag", // Your EmailJS template ID
        e.target, // the form reference
        "aVG6VSP4TxX1CIoUx" // Your EmailJS public key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          setLoading(false);
          e.target.reset();
        },
        (error) => {
          console.error("FAILED...", error.text);
          alert("❌ Failed to send message. Try again later.");
          setLoading(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 relative bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
    >
      <div className="mx-auto max-w-6xl text-center">
        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Get In <span className="text-purple-700 dark:text-purple-400">Touch</span>
        </h3>

        <p className="text-center mx-auto text-gray-600 dark:text-gray-300 text-lg md:text-xl max-w-2xl mt-3 mb-12">
          Have a project in mind or want to collaborate? I’m always open to
          discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left side: contact info */}
          <div className="space-y-8 text-left">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-purple-700">
                  <Mail className="text-white w-6 h-6" />
                </div>
                <div className="flex flex-col items-start space-y-1 p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200">Email</h4>
                  <a
                    href="mailto:agumichael72@gmail.com"
                    className="text-purple-700 dark:text-purple-400 hover:underline break-all"
                  >
                    agumichael72@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-purple-700">
                  <Phone className="text-white w-6 h-6" />
                </div>
                <div className="flex flex-col items-start space-y-1 p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200">Phone</h4>
                  <a
                    href="tel:+2347035097757"
                    className="text-purple-700 dark:text-purple-400 hover:underline"
                  >
                    +234 7035 0977 57
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-purple-700">
                  <MapPin className="text-white w-6 h-6" />
                </div>
                <div className="flex flex-col items-start space-y-1 p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200">Location</h4>
                  <p className="text-purple-700 dark:text-purple-400">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="pt-8">
              <h4 className="mb-4 font-semibold text-gray-800 dark:text-gray-200 text-lg text-center">
                Connect With Me
              </h4>
              <div className="flex space-x-6 justify-center">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-purple-700 hover:text-white transition transform hover:scale-110 shadow"
                  >
                    <Icon size={22} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right side: form */}
          <div className="p-8 rounded-xl bg-white dark:bg-gray-800 shadow-lg">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
              Send A Message
            </h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-purple-600 text-gray-900 dark:text-white placeholder-gray-400"
                  placeholder="Agu Michael"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-purple-600 text-gray-900 dark:text-white placeholder-gray-400"
                  placeholder="agumichael72@gmail.com"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-purple-600 text-gray-900 dark:text-white placeholder-gray-400 resize-none"
                  placeholder="Send Your Message Please"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full bg-purple-700 hover:bg-purple-800 text-white font-medium py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

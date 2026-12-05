"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    (function () {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_ID as string);
    })();
  }, []);

  async function handle(e?: React.FormEvent) {
    if (e) e.preventDefault();
    try {
      if (!name.trim() || !email.trim() || !message.trim()) {
        throw new Error("Please fill in all the fields.");
      }
      setIsSubmitting(true);

      await emailjs.send(
        process.env.NEXT_PUBLIC_SERVICE as string,
        process.env.NEXT_PUBLIC_TEMPLATE as string,
        {
          from_name: name,
          message: message,
          email_id: email,
        }
      );

      setName("");
      setEmail("");
      setMessage("");
      toast.success("Message Sent Successfully! 😊", {
        style: {
          borderRadius: "12px",
          background: "#1e293b",
          color: "#fff",
          border: "1px solid rgba(6, 182, 212, 0.3)",
        },
      });
    } catch (e: any) {
      toast.error(e.message || "Something went wrong.", {
        style: {
          borderRadius: "12px",
          background: "#1e293b",
          color: "#fff",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="contact-bg min-h-screen flex flex-col">
        <div>
          <Toaster position="bottom-right" />
        </div>
        <Navbar hidetitle={false} />
        <main className="text-gray-300 body-font relative flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
          {/* Ambient Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="w-full max-w-4xl bg-gray-900/80 backdrop-blur-xl border border-gray-800/90 rounded-3xl shadow-2xl overflow-hidden relative z-10 grid grid-cols-1 md:grid-cols-5">
            {/* Left Side: Contact Information Panel (2 columns on md) */}
            <div className="md:col-span-2 bg-gradient-to-br from-gray-900/95 to-gray-950/95 p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-800/80">
              <div>
                <span className="text-cyan-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
                  Let&apos;s Connect
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Get in Touch
                </h1>
                <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed">
                  Have a question, collaboration idea, or opportunity? Feel free to reach out. I&apos;d love to hear from you!
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3.5 group">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      <FaEnvelope className="text-sm" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium">Email</p>
                      <Link
                        href="mailto:paraspunjabi2002@gmail.com"
                        className="text-xs sm:text-sm text-gray-200 hover:text-cyan-400 transition-colors break-all mt-0.5 block"
                      >
                        paraspunjabi2002@gmail.com
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 group">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      <FaPhoneAlt className="text-sm" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium">Phone</p>
                      <Link
                        href="tel:+918989834510"
                        className="text-xs sm:text-sm text-gray-200 hover:text-cyan-400 transition-colors mt-0.5 block"
                      >
                        +91 8989834510
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social links at bottom */}
              <div className="mt-8 pt-6 border-t border-gray-800/80">
                <p className="text-xs text-gray-400 font-medium mb-3">Connect on Socials</p>
                <div className="flex items-center gap-3">
                  <Link
                    target="_blank"
                    href="https://github.com/Paras-Punjabi"
                    aria-label="GitHub Profile"
                    className="w-9 h-9 rounded-lg bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                  >
                    <FaGithub className="text-base" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.linkedin.com/in/paras-punjabi-0b7669220/"
                    aria-label="LinkedIn Profile"
                    className="w-9 h-9 rounded-lg bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                  >
                    <FaLinkedin className="text-base" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.instagram.com/paras.punjabi.7/"
                    aria-label="Instagram Profile"
                    className="w-9 h-9 rounded-lg bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                  >
                    <FaInstagram className="text-base" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side: Form Panel (3 columns on md) */}
            <div className="md:col-span-3 p-6 sm:p-8 md:p-10 flex flex-col justify-center bg-gray-900/60">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                Send a Message
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm mb-6">
                Fill in the details below and I will respond as soon as possible.
              </p>

              <form onSubmit={handle} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    disabled={isSubmitting}
                    className="w-full bg-gray-800/70 rounded-xl border border-gray-700/80 focus:border-cyan-400 focus:bg-gray-800 focus:ring-2 focus:ring-cyan-500/20 text-sm sm:text-base outline-none text-gray-100 py-2.5 px-4 transition-all placeholder:text-gray-500 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                    className="w-full bg-gray-800/70 rounded-xl border border-gray-700/80 focus:border-cyan-400 focus:bg-gray-800 focus:ring-2 focus:ring-cyan-500/20 text-sm sm:text-base outline-none text-gray-100 py-2.5 px-4 transition-all placeholder:text-gray-500 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs sm:text-sm font-medium text-gray-300 mb-1.5"
                  >
                    Your Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Hello Paras, I would love to talk about..."
                    disabled={isSubmitting}
                    className="w-full bg-gray-800/70 rounded-xl border border-gray-700/80 focus:border-cyan-400 focus:bg-gray-800 focus:ring-2 focus:ring-cyan-500/20 text-sm sm:text-base outline-none text-gray-100 py-2.5 px-4 resize-none transition-all placeholder:text-gray-500 disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-white cursor-pointer bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 py-3 px-6 rounded-xl text-sm sm:text-base font-semibold shadow-lg shadow-cyan-900/30 hover:shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FaPaperPlane className="text-xs" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ContactForm;
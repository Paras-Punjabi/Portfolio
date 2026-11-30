import Navbar from "@/components/Navbar";
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import ChatBot from "@/components/ChatBot";
import ProfileImageSlider from "@/components/ProfileImageSlider";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebookSquare,
  FaFileAlt,
  FaLongArrowAltRight,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export const metadata: Metadata = {
  title: "Paras Punjabi - About",
  description:
    "Learn about Paras Punjabi, Software Engineer and Engineer at Qualcomm. B.Tech in CSE from NIT Patna. AWS Certified Solutions Architect & AI Practitioner specializing in backend systems, distributed architectures, and Generative AI.",
  alternates: {
    canonical: "https://paras-punjabi.vercel.app/about",
  },
  openGraph: {
    url: "https://paras-punjabi.vercel.app/about",
    title: "Paras Punjabi - About | Software Engineer",
    description:
      "Explore the profile of Paras Punjabi — Engineer at Qualcomm specializing in Backend Systems, Distributed Architecture, and Generative AI. B.Tech CSE graduate from NIT Patna.",
    images: [
      {
        url: "https://paras-punjabi.vercel.app/me.jpg",
        alt: "Paras Punjabi - Software Engineer",
        type: "image/jpeg",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  keywords: [
    "Paras Punjabi",
    "about",
    "Software Engineer",
    "Engineer at Qualcomm",
    "Qualcomm",
    "Python",
    "FastAPI",
    "React",
    "Next.js",
    "Generative AI",
    "NIT Patna",
    "AWS Certified",
    "Full Stack Developer",
  ],
  authors: [{ name: "Paras Punjabi" }],
};

const About = () => {
  return (
    <>
      <ChatBot minimize={true} />
      <div className="about-bg min-h-screen flex flex-col relative overflow-hidden">
        {/* Subtle Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <Navbar hidetitle={false} />

        <main className="flex-1 py-10 sm:py-16 px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-center">
          {/* Profile Card */}
          <div className="w-full max-w-4xl bg-gray-900/85 backdrop-blur-xl border border-gray-800/90 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl shadow-cyan-950/30">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-12">
              {/* Left Column: Auto-sliding Photos, Status & Social Links */}
              <div className="w-full md:w-auto flex flex-col items-center text-center flex-shrink-0">
                <ProfileImageSlider images={["/me.jpg", "/My_Photo.jpg"]} intervalMs={3500} />

                {/* Status Indicator Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mt-4 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open to Opportunities</span>
                </div>

                {/* Social Profile Links */}
                <div className="flex items-center gap-3.5 mt-5">
                  <Link
                    target="_blank"
                    href="https://github.com/Paras-Punjabi"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="GitHub Profile"
                  >
                    <FaGithub className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.linkedin.com/in/paras-punjabi-0b7669220/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedin className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://leetcode.com/Paras_Punjabi/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="LeetCode Profile"
                  >
                    <SiLeetcode className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.instagram.com/paras.punjabi.7/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="Instagram Profile"
                  >
                    <FaInstagram className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.facebook.com/paras.punjabi.7/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="Facebook Profile"
                  >
                    <FaFacebookSquare className="text-lg" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Narrative Bio & Calls to Action */}
              <div className="flex-1 flex flex-col text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                  <span className="text-cyan-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
                    About Me
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  Paras Punjabi
                </h1>

                <p className="text-base sm:text-lg text-cyan-400 font-medium mt-1 mb-5">
                  Software Engineer • Engineer at Qualcomm
                </p>

                <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                  <p>
                    Hello! I&apos;m <b className="text-white font-semibold">Paras Punjabi</b>, a Software Engineer and B.Tech in CSE graduate from <b className="text-white font-semibold">NIT Patna (8.52 CGPA)</b>, currently working as an <b className="text-white font-semibold">Engineer at Qualcomm</b>.
                  </p>
                  <p>
                    I specialize in scalable backend microservices, distributed systems, and Generative AI (RAG). My core stack includes <b className="text-white font-semibold">Python, C/C++, Java, TypeScript, FastAPI, Next.js, Kafka, Docker, Kubernetes, AWS, and PostgreSQL</b>. In addition, I am an <b className="text-white font-semibold">AWS Certified Solutions Architect & AI Practitioner</b> and a <b className="text-white font-semibold">LeetCode Knight (1,400+ problems solved)</b>.
                  </p>
                </div>

                {/* Actions: Resume + Contact Buttons */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 mt-7 pt-5 border-t border-gray-800">
                  <Link
                    href="https://drive.google.com/file/d/1WmSPWJWljaLP5DN6GzeiLNYABRABfVLf/view?usp=drive_link"
                    target="_blank"
                  >
                    <button className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm sm:text-base px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-cyan-950/40 hover:shadow-cyan-500/25 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer">
                      <FaFileAlt className="text-sm" />
                      <span>View Resume</span>
                      <FaLongArrowAltRight className="text-sm" />
                    </button>
                  </Link>
                  <Link href="/contact">
                    <button className="border border-gray-700 hover:border-cyan-400/80 bg-gray-800/80 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold text-sm sm:text-base px-6 py-2.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
                      Get in Touch
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default About;

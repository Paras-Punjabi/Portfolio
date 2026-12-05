import Navbar from "@/components/Navbar";
import HomeHero from "@/components/HomeHero";
import ChatBot from "@/components/ChatBot";
import ProfileImageSlider from "@/components/ProfileImageSlider";
import FaqSection, { buildFaqJsonLd } from "@/components/FaqSection";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebookSquare,
  FaFileAlt,
  FaLongArrowAltRight,
  FaCode,
  FaEnvelope,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://paras-punjabi.vercel.app",
  },
};

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ChatBot minimize={true} />
      <div className="about-bg min-h-screen flex flex-col relative overflow-hidden">
        {/* Subtle Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <Navbar hidetitle={false} />

        <main className="flex-1 py-8 sm:py-12 px-4 sm:px-8 lg:px-12 relative z-10 flex flex-col items-center justify-center">
          {/* Main Profile Card */}
          <section className="w-full max-w-7xl mx-auto bg-gray-900/85 backdrop-blur-xl border border-gray-800/90 rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl shadow-cyan-950/30">
            <div className="flex flex-col md:flex-row items-center md:items-stretch gap-8 lg:gap-12">
              {/* Left Column: Auto-sliding Photos, Status & Social Links */}
              <div className="w-full md:w-auto flex flex-col items-center justify-center text-center flex-shrink-0">
                <ProfileImageSlider
                  images={["/me.jpg", "/My_Photo.jpg"]}
                  intervalMs={3500}
                />

                {/* Status Indicator Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mt-4 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open to Opportunities</span>
                </div>

                {/* Social Profile Links */}
                <div className="flex items-center gap-3 mt-4">
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://github.com/Paras-Punjabi"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="GitHub Profile"
                  >
                    <FaGithub className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.linkedin.com/in/paras-punjabi-0b7669220/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedin className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://leetcode.com/Paras_Punjabi/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="LeetCode Profile"
                  >
                    <SiLeetcode className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.instagram.com/paras.punjabi.7/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="Instagram Profile"
                  >
                    <FaInstagram className="text-lg" />
                  </Link>
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.facebook.com/paras.punjabi.7/"
                    className="w-10 h-10 rounded-xl bg-gray-800/80 border border-gray-700/80 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
                    aria-label="Facebook Profile"
                  >
                    <FaFacebookSquare className="text-lg" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Bio, Typewriter Role & Actions */}
              <div className="flex-1 min-w-0 flex flex-col justify-between text-center md:text-left">
                <div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                    <span className="text-cyan-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
                      Software Engineer • Qualcomm | NIT Patna
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-tight">
                    Hi, I&apos;m{" "}
                    <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                      Paras Punjabi
                    </span>
                  </h1>

                  <HomeHero />

                  <div className="space-y-3.5 text-gray-300 text-sm sm:text-base leading-relaxed">
                    <p>
                      Hello! I&apos;m <strong className="text-white font-semibold">Paras Punjabi</strong>, a Software Engineer and B.Tech in CSE graduate from <strong className="text-white font-semibold">NIT Patna (8.52 CGPA)</strong>, currently working as an <strong className="text-white font-semibold">Engineer at Qualcomm</strong>.
                    </p>
                    <p>
                      I specialize in scalable backend microservices, distributed systems, and Generative AI (RAG). My core stack includes <strong className="text-white font-semibold">Python, C/C++, Java, TypeScript, FastAPI, Next.js, Kafka, Docker, Kubernetes, AWS, and PostgreSQL</strong>. I am also an <strong className="text-white font-semibold">AWS Certified Solutions Architect &amp; AI Practitioner</strong> and a <strong className="text-white font-semibold">LeetCode Knight (1,400+ problems solved)</strong>.
                    </p>
                  </div>
                </div>

                {/* Actions: Resume + View Work + Get in Touch */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-7 pt-5 border-t border-gray-800/90">
                  <Link
                    href="https://drive.google.com/file/d/1WmSPWJWljaLP5DN6GzeiLNYABRABfVLf/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-cyan-950/40 hover:shadow-cyan-500/25 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
                  >
                    <FaFileAlt className="text-sm" />
                    <span>View Resume</span>
                    <FaLongArrowAltRight className="text-sm" />
                  </Link>

                  <Link
                    href="/work"
                    className="whitespace-nowrap border border-gray-700 hover:border-cyan-400/80 bg-gray-800/80 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
                  >
                    <FaCode className="text-cyan-400 text-sm" />
                    <span>View Work</span>
                  </Link>

                  <Link
                    href="/contact"
                    className="whitespace-nowrap border border-gray-700 hover:border-cyan-400/80 bg-gray-800/80 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
                  >
                    <FaEnvelope className="text-cyan-400 text-sm" />
                    <span>Get in Touch</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <FaqSection />
        </main>

        <Footer />
      </div>
    </>
  );
}

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";
import { FaHome, FaCode, FaHistory, FaEnvelope } from "react-icons/fa";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description:
    "The page you are looking for could not be found on Paras Punjabi's portfolio.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="bg min-h-screen flex flex-col relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <Navbar hidetitle={false} />

      <main className="flex-1 py-10 sm:py-16 px-4 sm:px-8 lg:px-12 relative z-10 flex items-center justify-center">
        <section className="w-full max-w-3xl mx-auto bg-gray-900/85 backdrop-blur-xl border border-gray-800/90 rounded-3xl p-8 sm:p-12 text-center shadow-2xl shadow-cyan-950/30">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Error 404</span>
          </div>

          <p className="text-6xl sm:text-8xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent select-none">
            404
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-gray-300 max-w-lg mx-auto mt-3 leading-relaxed">
            Oops — the page you&apos;re looking for doesn&apos;t exist or may have been moved. You can head back home or explore another section below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8 pt-6 border-t border-gray-800/90">
            <Link
              href="/"
              className="whitespace-nowrap bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-cyan-950/40 hover:shadow-cyan-500/25 hover:-translate-y-0.5 flex items-center gap-2"
            >
              <FaHome className="text-sm" />
              <span>Back to Home</span>
            </Link>

            <Link
              href="/work"
              className="whitespace-nowrap border border-gray-700 hover:border-cyan-400/80 bg-gray-800/80 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2"
            >
              <FaCode className="text-cyan-400 text-sm" />
              <span>View Work</span>
            </Link>

            <Link
              href="/timeline"
              className="whitespace-nowrap border border-gray-700 hover:border-cyan-400/80 bg-gray-800/80 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2"
            >
              <FaHistory className="text-indigo-400 text-sm" />
              <span>Timeline</span>
            </Link>

            <Link
              href="/contact"
              className="whitespace-nowrap border border-gray-700 hover:border-cyan-400/80 bg-gray-800/80 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2"
            >
              <FaEnvelope className="text-cyan-400 text-sm" />
              <span>Contact</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

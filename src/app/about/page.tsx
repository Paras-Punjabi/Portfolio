import Navbar from "@/components/Navbar";
import React from "react";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebookSquare,FaLongArrowAltRight } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import Link from "next/link";
import type { Metadata } from "next";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Paras Punjabi - About",
  description:
    "Learn about Paras Punjabi, a Software Engineer from Indore, Madhya Pradesh, with a B.Tech in Computer Science from NIT Patna. Passionate about Full Stack Web Development, Machine Learning, Deep Learning, and Problem Solving, aspiring to grow as a Software Development Engineer.",
  alternates: {
    canonical: "https://paras-punjabi.vercel.app/about",
  },
  openGraph: {
    url: "https://paras-punjabi.vercel.app/about",
    title: "Paras Punjabi - About",
    description:
      "Hey! My name is Paras Punjabi. I am from Indore, Madhya Pradesh, and hold a B.Tech in Computer Science from NIT Patna. I specialize in Full Stack Web Development, Machine Learning, Deep Learning, and Problem Solving. My goal is to become a skilled Software Development Engineer and contribute meaningfully to the field.",
    images: [
      {
        url: "https://paras-punjabi.vercel.app/favicon.png",
        alt: "Paras Punjabi - About",
        type: "image/png",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  keywords: [
    "Paras Punjabi",
    "about",
    "software engineer",
    "Indore",
    "Madhya Pradesh",
    "NIT Patna",
    "Computer Science",
    "Full Stack Web Development",
    "Machine Learning",
    "Deep Learning",
    "Problem Solving",
    "Software Development Engineer",
  ],
  authors: [{ name: "Paras Punjabi" }],
};

const About = () => {
  return (
    <>
      <ChatBot minimize={true} />
      <div className="about-bg min-h-screen flex flex-col">
        <Navbar hidetitle={false} />
        <section className="text-gray-300 body-font flex-1 flex items-center py-6 sm:py-10">
          <div className="container px-4 sm:px-6 lg:px-8 mx-auto flex flex-col items-center">
            <div className="w-full max-w-4xl bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
                <div className="w-full md:w-1/3 flex flex-col items-center text-center">
                  <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full overflow-hidden shadow-xl ring-4 ring-cyan-500/40">
                    <Image
                      src="/me.jpg"
                      className="w-full h-full object-cover"
                      height={500}
                      width={500}
                      priority
                      alt="Paras Punjabi"
                    />
                  </div>
                  <h2 className="font-semibold title-font mt-4 text-white text-2xl sm:text-3xl">
                    Paras Punjabi
                  </h2>
                  <span className="text-cyan-400 text-sm sm:text-base mt-1">Software Engineer</span>
                </div>
                <div className="w-full md:w-2/3 md:pl-6 md:border-l border-gray-800 flex flex-col text-center md:text-left">
                  <p className="leading-relaxed text-base sm:text-lg md:text-xl text-gray-200 mb-6">
                    Hey! My name is <b className="text-white">Paras Punjabi</b>, I am from Indore, Madhya Pradesh. I have completed my B.Tech from <b className="text-white">National Institute of Technology Patna (NITP)</b> in <b className="text-white">Computer Science and Engineering (CSE)</b> branch. My areas of interest are Full Stack Web Development, Machine Learning, Deep Learning and Problem Solving. My aspiration is to become a good Software Developer Engineer and contribute more in this field.
                  </p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-5">
                    <Link target="_blank" href="https://www.facebook.com/paras.punjabi.7/" className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="Facebook">
                      <FaFacebookSquare className="text-2xl sm:text-3xl" />
                    </Link>
                    <Link target="_blank" href="https://www.instagram.com/paras.punjabi.7/" className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="Instagram">
                      <FaInstagram className="text-2xl sm:text-3xl" />
                    </Link>
                    <Link target="_blank" href="https://www.linkedin.com/in/paras-punjabi-0b7669220/" className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="LinkedIn">
                      <FaLinkedin className="text-2xl sm:text-3xl" />
                    </Link>
                    <Link target="_blank" href="https://www.github.com/Paras-Punjabi" className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="GitHub">
                      <FaGithub className="text-2xl sm:text-3xl" />
                    </Link>
                    <Link target="_blank" href="https://leetcode.com/Paras_Punjabi/" className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="LeetCode">
                      <SiLeetcode className="text-2xl sm:text-3xl" />
                    </Link>
                  </div>
                  <div className="flex justify-center md:justify-start mt-6">
                    <Link href="https://drive.google.com/file/d/1WmSPWJWljaLP5DN6GzeiLNYABRABfVLf/view?usp=drive_link" target="_blank">
                      <button className="btn text-base sm:text-lg border border-cyan-400/80 text-cyan-300 hover:bg-cyan-400 hover:text-black rounded-lg px-5 py-2.5 transition-all flex items-center gap-2 font-medium shadow-md">
                        <span>Resume</span>
                        <FaLongArrowAltRight />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;

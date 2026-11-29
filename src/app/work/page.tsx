import Navbar from "@/components/Navbar";
import Link from "next/link";
import React from "react";
import { dbConnection } from "@/db";
import { projectsTable } from "@/db/schema";
import { FaCode } from "react-icons/fa";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Paras Punjabi - Work",
  description:
    "Discover the work of Paras Punjabi, a software engineer building innovative projects in Python, FastAPI, React, Next.js, Node.js, TensorFlow, PyTorch, OpenCV, LangChain, Docker, Kubernetes, SQL, and Kafka, showcasing AI, ML, RAG, and full-stack development skills.",
  alternates: {
    canonical: "https://paras-punjabi.vercel.app/work",
  },
  openGraph: {
    url: "https://paras-punjabi.vercel.app/work",
    title: "Paras Punjabi - Work",
    description:
      "Explore Paras Punjabi's portfolio featuring projects in Python, FastAPI, React, Next.js, Node.js, TensorFlow, PyTorch, OpenCV, LangChain, Docker, Kubernetes, SQL, and Kafka. Showcasing AI, ML, RAG, and full-stack development.",
    images: [
      {
        url: "https://paras-punjabi.vercel.app/favicon.png",
        alt: "Paras Punjabi - Work",
        type: "image/png",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  keywords: [
    "Paras Punjabi",
    "Portfolio",
    "Python",
    "FastAPI",
    "React",
    "Next.js",
    "Node.js",
    "TensorFlow",
    "PyTorch",
    "OpenCV",
    "LangChain",
    "Docker",
    "Kubernetes",
    "SQL",
    "Kafka",
    "AI projects",
    "ML projects",
    "RAG",
    "Full-Stack Developer",
  ],
  authors: [{ name: "Paras Punjabi" }],
};

const Work = async () => {
  const projects = await dbConnection.select().from(projectsTable);
  
  return (
    <div className="work-bg min-h-screen flex flex-col">
      <Navbar hidetitle={false} />
      <section className="text-gray-300 body-font flex-1 py-8 sm:py-12">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="flex flex-col items-center text-center w-full mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold title-font mb-2 text-white">
              Work I&apos;ve done
            </h1>
            <p className="max-w-xl text-sm sm:text-base md:text-lg text-gray-300">
              Featured projects, machine learning models, and full-stack applications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {projects.map((item, idx) => (
              <div key={idx} className="flex">
                <div className="border border-gray-800 hover:border-cyan-500/50 bg-gray-900/90 backdrop-blur-sm p-5 sm:p-6 rounded-xl flex flex-col justify-between w-full h-full shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div>
                    <h2 className="text-lg sm:text-xl text-white font-semibold title-font mb-2">
                      {item.name}
                    </h2>
                    <p className="leading-relaxed text-sm sm:text-base text-gray-300">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-800">
                    <div className="flex flex-wrap gap-2">
                      <Link href={item.githubLink} target="_blank">
                        <button className="text-white bg-cyan-600 hover:bg-cyan-500 py-1.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors">
                          Source Code
                        </button>
                      </Link>
                      {item.link && (
                        <Link href={item.link} target="_blank">
                          <button className="text-white bg-indigo-600 hover:bg-indigo-500 py-1.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors">
                            Demo
                          </button>
                        </Link>
                      )}
                    </div>
                    <div className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-gray-800 text-cyan-400 flex-shrink-0">
                      <FaCode className="text-lg" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;

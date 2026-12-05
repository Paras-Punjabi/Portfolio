import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paras Punjabi - Timeline",
  description:
    "Explore the professional journey of Paras Punjabi — from early projects to advanced work in Python, FastAPI, React, Next.js, Node.js, TensorFlow, PyTorch, OpenCV, LangChain, Docker, Kubernetes, SQL, Kafka, working as NextJS Developer Intern at Debales.AI, Product Engineer (Backend Developer) at Tata Consultancy Services (TCS), and currently working as Engineer at Qualcomm.",
  alternates: {
    canonical: "https://paras-punjabi.vercel.app/timeline",
  },
  openGraph: {
    url: "https://paras-punjabi.vercel.app/timeline",
    title: "Paras Punjabi - Timeline",
    description:
      "Explore the professional journey of Paras Punjabi — from early projects to advanced work in Python, FastAPI, React, Next.js, Node.js, TensorFlow, PyTorch, OpenCV, LangChain, Docker, Kubernetes, SQL, Kafka, working as NextJS Developer Intern at Debales.AI, Product Engineer (Backend Developer) at Tata Consultancy Services (TCS), and currently working as Engineer at Qualcomm.",
    images: [
      {
        url: "https://paras-punjabi.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Paras Punjabi — Experience & Education Timeline",
        type: "image/png",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Punjabi — Experience & Education Timeline",
    description:
      "Career journey of Paras Punjabi: Engineer at Qualcomm, Product Engineer at TCS, NextJS Developer Intern at Debales.AI, and B.Tech CSE at NIT Patna.",
    images: ["https://paras-punjabi.vercel.app/og-image.png"],
  },
  keywords: [
    "Paras Punjabi",
    "timeline",
    "career",
    "portfolio",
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
    "AI journey",
    "ML career",
    "RAG",
    "full-stack developer",
    "Qualcomm",
    "Engineer at Qualcomm",
    "Qualcomm Engineer",
    "MTFpy",
    "Modem Testing Framework",
    "Tata Consultancy Services (TCS)",
    "Debales.AI",
    "Product Engineer",
    "NextJS Developer Intern",
    "La Sagesse Academy",
  ],
  authors: [{ name: "Paras Punjabi" }],
};

const calculateExperience = (startDate: string, endDate?: string) => {
  const start = new Date(startDate);
  const end =
    !endDate || endDate.toLowerCase() === "present"
      ? new Date()
      : new Date(endDate);
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  const days = end.getDate() - start.getDate();

  if (days >= 28) {
    months += 1;
  } else if (days < 0) {
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  if (parts.length === 0) parts.push("1 month");
  return `Experience: ${parts.join(" ")}`;
};

const Timeline = () => {
  const data = [
    {
      title: "Engineer at Qualcomm",
      desc: [
        "Developing MTFpy (Modem Testing Framework in Python), an internal end-to-end modem testing automation framework that enables testers to define and execute complex test scenarios across UE (User Equipment), modem, and Test Equipment (TE).",
      ],
      extra: calculateExperience("2026-10-05"),
      time: "Oct 2026 - Present",
      location: "Hyderabad, Telangana, India",
    },
    {
      title: "Product Engineer at Tata Consultancy Services (TCS)",
      desc: [
        "Designed and developed 5+ scalable RESTful backend services using FastAPI, Kafka, Elasticsearch, and ELK Stack, following MVC architecture and SOLID principles to build modular, maintainable, and production-ready daily, weekly, and monthly reporting pipelines.",
        "Architected a distributed Kafka-based reporting platform across 4 zones (5–15 circles each) with 5 servers per zone, leveraging Factory, Abstract Factory, and Command patterns to automate parallel generation of 50+ reports per circle for daily, weekly, and monthly reporting workloads and store outputs in Amazon S3.",
        "Implemented an asynchronous Kafka-based batch reporting pipeline processing 1M+ Elasticsearch records, using 5 consumer groups across 5 servers to parallelize report generation and background execution, persisting CSV outputs on remote servers and exposing FastAPI download endpoints to enable non-blocking workflows, improve system stability under heavy load, and significantly reduce API timeouts for long-running reports.",
        "Built high-performance ETL pipelines processing 100K+ Elasticsearch records, implementing the Builder Pattern for configurable, dynamic queries and the Bridge Pattern for JSON, CSV, and Excel transformations, utilizing multithreading and automated data exports with secure SFTP transfers using Paramiko to reduce report generation time by 60%.",
        "Developed and deployed scalable report generation APIs using FastAPI that dynamically queried 100K–300K+ records from multiple Elasticsearch indexes via composite, metric, and bucket aggregations, merged and transformed multi-source datasets using Pandas into a unified DataFrame, and automated Excel exports with embedded Matplotlib visualizations of KPIs for business reporting and analytics.",
        "Applied object-oriented design patterns including Strategy, Builder, Factory, Abstract Factory, Command, and Bridge to develop extensible scheduling, reporting, query generation, event-driven workflows, and data transformation components.",
        "Engineered a dynamic configuration management system using Python’s ConfigParser to auto-load environment-specific .ini files (local, pre-prod, prod), reducing errors by 90% and enabling seamless environment switching across services.",
      ],
      extra: calculateExperience("2024-09-01", "2026-09-30"),
      time: "Sept 2024 - Oct 2026",
      location: "Bengaluru, Karnataka, India",
    },
    {
      title: "NextJS Developer Intern at Debales.AI",
      desc: [
        "Worked as a NextJS Developer Intern, I worked on building and maintaining full-stack applications using Next.js v14, TailwindCSS, and Docker.",
        "Developed and managed APIs for platforms like debales.ai and brainlox.ai, integrating FastAPI and Express backends and deploying on AWS with DynamoDB database.",
        "Designed chatbot-enabled websites using Retrieval-Augmented Generation (RAG) architecture, leveraging open-source LLMs such as OpenAI and Google Gemini along with vector databases like Pinecone and FAISS through Langchain.",
      ],
      extra: `Duration: 6 months`,
      time: "Feb 2024 - July 2024",
      location: "Remote, Texas, USA",
    },
    {
      title: "National Institute of Technology Patna (NITP)",
      desc: [
        "Student of Bachelor of Technology(B.Tech) with specialization in Computer Science and Engineering(CSE).",
      ],
      extra: "Score: 8.52 CGPA",
      time: "Dec 2020 - May 2024",
      location: "Patna, Bihar, India",
    },
    {
      title: "La Sagesse Academy",
      desc: ["Student of Science (PCM) in class 12th of CBSE board"],
      extra: "Score: 90.8 %",
      time: "April 2019 - March 2020",
      location: "Indore, Madhya Pradesh, India",
    },
    {
      title: "La Sagesse Academy",
      desc: ["Class 10th of CBSE board"],
      extra: "Score: 85.2 %",
      time: "April 2017 - March 2018",
      location: "Indore, Madhya Pradesh, India",
    },
  ];
  return (
    <>
      <div className="edu-bg min-h-screen flex flex-col">
        <Navbar hidetitle={false} />
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative py-6 sm:py-10 flex-1">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold title-font text-white">
              Experience & Education
            </h1>
            <p className="text-gray-300 text-sm sm:text-base mt-2">
              My professional journey, roles, and academic background
            </p>
          </div>
          {data.map((item, idx) => {
            return (
              <div
                key={idx}
                className="border-l-2 border-cyan-500/50 relative pl-5 sm:pl-8 pb-8 last:pb-2"
              >
                {/* Timeline connector dot */}
                <div className="w-3.5 h-3.5 bg-cyan-400 rounded-full absolute -left-[8px] top-6 z-10 ring-4 ring-gray-900" />

                {/* Timeline connector line */}
                <div className="w-5 sm:w-8 h-[2px] bg-cyan-400/80 absolute left-0 top-[29px] z-0" />

                <article
                  className="transform transition hover:-translate-y-1 px-4 py-4 sm:px-6 sm:py-5 text-white bg-gray-900/85 backdrop-blur-sm border border-gray-800 hover:border-cyan-500/50 rounded-xl shadow-xl"
                >
                  <div className="flex flex-col justify-evenly items-start w-full">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-cyan-400">
                      {item.title}
                    </h2>
                    <div className="text-sm sm:text-base my-3 text-gray-200 w-full">
                      {item.desc.length > 1 && (
                        <ul className="list-disc pl-4 sm:pl-5 space-y-2">
                          {item.desc.map((point, pIdx) => (
                            <li className="leading-relaxed" key={pIdx}>
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.desc.length === 1 && (
                        <p className="leading-relaxed">{item.desc[0]}</p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-2 text-xs sm:text-sm">
                      {item.extra && (
                        <span className="bg-cyan-950/70 text-cyan-300 px-2.5 py-1 rounded-md font-semibold border border-cyan-500/30">
                          {item.extra}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5 bg-gray-800/90 text-gray-300 px-2.5 py-1 rounded-md font-medium border border-gray-700">
                        <svg
                          className="w-4 h-4 text-cyan-400 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                          />
                          <circle cx="12" cy="11" r="3" />
                        </svg>
                        <span className="break-words">{item.location}</span>
                      </span>
                      <span className="flex items-center gap-1.5 bg-indigo-950/70 text-indigo-300 px-2.5 py-1 rounded-md font-medium border border-indigo-500/30">
                        <svg
                          className="w-4 h-4 text-indigo-300 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <rect x="3" y="4" width="18" height="18" rx="2" />
                          <path d="M16 2v4M8 2v4M3 10h18" />
                        </svg>
                        <span>{item.time}</span>
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Timeline;

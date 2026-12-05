import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import React from 'react'
import { FaAws, FaDocker, FaGitAlt, FaJava, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { TbBinaryTree, TbBrandCpp, TbBrandElastic } from "react-icons/tb";
import { IoLogoJavascript, IoLogoHtml5  } from "react-icons/io5";
import { SiAmazondynamodb, SiApachekafka, SiFastapi, SiFlask, SiLangchain, SiMongodb, SiNumpy, SiOpencv, SiPandas, SiPostgresql, SiPytorch, SiRabbitmq, SiScikitlearn, SiTensorflow, SiTypescript, SiVite, SiClerk } from "react-icons/si";
import { TbBrandMysql, TbBrandOpenai  } from "react-icons/tb";
import { IoLogoCss3 } from "react-icons/io";
import { SiExpress, SiKubernetes, SiMinio } from "react-icons/si";
import { DiLinux, DiRedis } from 'react-icons/di';
import { RiBootstrapFill, RiFirebaseFill, RiNextjsLine, RiSupabaseFill, RiTailwindCssFill } from 'react-icons/ri';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paras Punjabi - Skills",
  description:
    "Discover the technical skills of Paras Punjabi across Python, C/C++, Java, JavaScript, NodeJS, ClerkJS, Typescript, HTML, CSS, DSA, ReactJS, NextJS, Vite, ExpressJS, TailwindCSS, Bootstrap, FastAPI, Flask, MongoDB, MySQL, DynamoDB, PostgreSQL, Pinecone, ElasticSearch, Git, AWS, Docker, Kubernetes, RabbitMQ, MinIO S3, Kafka, Redis, Numpy, Pandas, Scikit, Tensorflow, PyTorch, Computer, Langchain, Firebase, Supabase, Linux, OpenAI. Showcasing expertise in AI, ML, RAG, and full-stack development.",
  alternates: {
    canonical: "https://paras-punjabi.vercel.app/skills",
  },
  openGraph: {
    url: "https://paras-punjabi.vercel.app/skills",
    title: "Paras Punjabi - Skills",
    description:
      "Discover the technical skills of Paras Punjabi across Python, C/C++, Java, JavaScript, NodeJS, ClerkJS, Typescript, HTML, CSS, DSA, ReactJS, NextJS, Vite, ExpressJS, TailwindCSS, Bootstrap, FastAPI, Flask, MongoDB, MySQL, DynamoDB, PostgreSQL, Pinecone, ElasticSearch, Git, AWS, Docker, Kubernetes, RabbitMQ, MinIO S3, Kafka, Redis, Numpy, Pandas, Scikit, Tensorflow, PyTorch, Computer, Langchain, Firebase, Supabase, Linux, OpenAI. Showcasing expertise in AI, ML, RAG, and full-stack development.",
    images: [
      {
        url: "https://paras-punjabi.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Paras Punjabi — Technical Skills",
        type: "image/png",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Punjabi — Tech Stack & Skills",
    description:
      "Python, FastAPI, Kafka, Next.js, React, PostgreSQL, AWS, Docker, Kubernetes, LangChain, and Generative AI skills of Paras Punjabi.",
    images: ["https://paras-punjabi.vercel.app/og-image.png"],
  },
  keywords: [
    "Paras Punjabi",
    "Python",
    "C/C++",
    "Java",
    "JavaScript",
    "NodeJS",
    "ClerkJS",
    "Typescript",
    "HTML",
    "CSS",
    "DSA",
    "ReactJS",
    "NextJS",
    "Vite",
    "ExpressJS",
    "TailwindCSS",
    "Bootstrap",
    "FastAPI",
    "Flask",
    "MongoDB",
    "MySQL",
    "DynamoDB",
    "PostgreSQL",
    "Pinecone",
    "ElasticSearch",
    "Git",
    "AWS",
    "Docker",
    "Kubernetes",
    "RabbitMQ",
    "MinIO S3",
    "Kafka",
    "Redis",
    "Numpy",
    "Pandas",
    "Scikit",
    "Tensorflow",
    "PyTorch",
    "Computer",
    "Langchain",
    "Firebase",
    "Supabase",
    "Linux",
    "OpenAI",
  ],
  authors: [{ name: "Paras Punjabi" }],
};


const skillsList = [
  { name: "Python", Icon: FaPython },
  { name: "C/C++", Icon: TbBrandCpp },
  { name: "Java", Icon: FaJava },
  { name: "JavaScript", Icon: IoLogoJavascript },
  { name: "NodeJS", Icon: FaNodeJs },
  { name: "ClerkJS", Icon: SiClerk },
  { name: "Typescript", Icon: SiTypescript },
  { name: "HTML", Icon: IoLogoHtml5 },
  { name: "CSS", Icon: IoLogoCss3 },
  { name: "DSA", Icon: TbBinaryTree },
  { name: "ReactJS", Icon: FaReact },
  { name: "NextJS", Icon: RiNextjsLine },
  { name: "Vite", Icon: SiVite },
  { name: "ExpressJS", Icon: SiExpress },
  { name: "TailwindCSS", Icon: RiTailwindCssFill },
  { name: "Bootstrap", Icon: RiBootstrapFill },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "Flask", Icon: SiFlask },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "MySQL", Icon: TbBrandMysql },
  { name: "DynamoDB", Icon: SiAmazondynamodb },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "ElasticSearch", Icon: TbBrandElastic },
  { name: "Git", Icon: FaGitAlt },
  { name: "AWS Services", Icon: FaAws },
  { name: "Docker", Icon: FaDocker },
  { name: "Kubernetes", Icon: SiKubernetes },
  { name: "RabbitMQ", Icon: SiRabbitmq },
  { name: "MinIO S3", Icon: SiMinio },
  { name: "Kafka", Icon: SiApachekafka },
  { name: "Redis", Icon: DiRedis },
  { name: "Numpy", Icon: SiNumpy },
  { name: "Pandas", Icon: SiPandas },
  { name: "Scikit Learn", Icon: SiScikitlearn },
  { name: "Tensorflow", Icon: SiTensorflow },
  { name: "PyTorch", Icon: SiPytorch },
  { name: "Computer Vision", Icon: SiOpencv },
  { name: "Langchain", Icon: SiLangchain },
  { name: "Firebase", Icon: RiFirebaseFill },
  { name: "Supabase", Icon: RiSupabaseFill },
  { name: "Linux", Icon: DiLinux },
  { name: "OpenAI", Icon: TbBrandOpenai },
];

const Skills = () => {
  return (
    <div className="skills-bg min-h-screen flex flex-col">
      <Navbar hidetitle={false} />
      <main className="container px-4 sm:px-6 lg:px-8 py-8 sm:py-12 mx-auto flex-1 flex flex-col items-center">
        <div className="flex flex-col text-center w-full mb-8 sm:mb-12 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider">TECH STACK</h1>
          <p className="text-gray-300 text-sm sm:text-base mt-2">Technologies, frameworks, and tools I work with</p>
        </div>
        <div className="w-full max-w-6xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5 text-white">
          {skillsList.map((skill, idx) => {
            const { Icon, name } = skill;
            return (
              <div
                key={idx}
                className="h-32 sm:h-36 md:h-40 flex flex-col justify-between items-center p-3 sm:p-4 rounded-xl border border-gray-800 bg-gray-900/80 backdrop-blur-sm hover:border-cyan-400 hover:bg-gray-800/90 hover:scale-105 transition-all duration-200 cursor-pointer shadow-lg"
              >
                <div className="flex justify-center items-center flex-1 text-cyan-400">
                  <Icon className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14" />
                </div>
                <h2 className="text-center text-xs sm:text-sm md:text-base font-medium truncate w-full px-1 text-gray-200">
                  {name}
                </h2>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Skills
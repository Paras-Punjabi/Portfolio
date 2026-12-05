import React from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

export interface FaqItem {
  question: string;
  answer: string;
}

export const PORTFOLIO_FAQS: FaqItem[] = [
  {
    question: "What is Paras Punjabi's current role and company?",
    answer:
      "Paras Punjabi currently works as an Engineer at Qualcomm (since October 2026), developing MTFpy (Modem Testing Framework in Python) for end-to-end modem testing automation. Previously, he worked as a Product Engineer at Tata Consultancy Services (TCS) building FastAPI microservices, distributed Apache Kafka pipelines, and Elasticsearch ETL systems, and as a NextJS Developer Intern at Debales.AI.",
  },
  {
    question: "What is Paras Punjabi's educational background?",
    answer:
      "Paras holds a Bachelor of Technology (B.Tech) degree in Computer Science and Engineering (CSE) from the National Institute of Technology Patna (NIT Patna), graduating in May 2024 with an 8.52 CGPA.",
  },
  {
    question: "What technologies and skills does Paras specialize in?",
    answer:
      "Paras specializes in scalable backend microservices, distributed architectures, cloud computing, full-stack web development, and Generative AI (RAG). His core stack includes Python, C/C++, Java, TypeScript, FastAPI, Next.js, React, Node.js, Express.js, Apache Kafka, Elasticsearch, PostgreSQL, MongoDB, Docker, Kubernetes, AWS, LangChain, and LangGraph.",
  },
  {
    question: "What AWS certifications and coding achievements does Paras hold?",
    answer:
      "Paras is an AWS Certified Solutions Architect – Associate and an AWS Certified AI Practitioner. He has also solved 1,400+ problems on LeetCode, earning the Knight badge (Max Rating: 1890, Global Rank: 1514), and scored 92% in NPTEL's The Joy of Computing Using Python.",
  },
  {
    question: "How can I contact Paras Punjabi or explore his projects?",
    answer:
      "You can view his featured projects (such as MLCode, PDF-GPT, PixTweak, and Paras Drive) on the Work page, message him via the Contact form or at paraspunjabi2002@gmail.com, connect on LinkedIn or GitHub, or ask questions directly using the ParasBot AI assistant.",
  },
];

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PORTFOLIO_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export default function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full max-w-7xl mx-auto mt-8 sm:mt-10 bg-gray-900/80 backdrop-blur-xl border border-gray-800/90 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-cyan-950/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
          <FaQuestionCircle className="text-base" />
        </div>
        <div>
          <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">
            Quick Answers
          </span>
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl font-bold text-white tracking-tight"
          >
            Frequently Asked Questions
          </h2>
        </div>
      </div>

      <div className="space-y-3">
        {PORTFOLIO_FAQS.map((item, idx) => (
          <details
            key={idx}
            open={idx === 0}
            className="group rounded-2xl bg-gray-950/50 border border-gray-800/80 open:border-cyan-500/35 transition-all"
          >
            <summary className="list-none cursor-pointer px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-gray-100 group-open:text-cyan-300 select-none">
              <span>{item.question}</span>
              <FaChevronDown className="text-xs text-gray-400 group-open:text-cyan-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0" />
            </summary>
            <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-gray-800/50">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

import React from 'react'
import Chatbot from '@/components/ChatBot'
import Navbar from '@/components/Navbar'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Paras Punjabi - ChatBot",
  description:
    "ParasBot is an intelligent AI chatbot integrated into my personal portfolio, built using Next.js and powered by LangChain with Google Generative AI (Gemini). It uses Prompt Engineering, Embeddings, and PgVector in Supabase (PostgreSQL) to deliver context-aware, real-time responses. Designed as a personalized assistant, ParasBot showcases practical applications of Generative AI, Retrieval-Augmented Generation (RAG), and modern full-stack development techniques.",
  alternates: {
    canonical: "https://paras-punjabi.vercel.app/chatbot",
  },
  openGraph: {
    url: "https://paras-punjabi.vercel.app/chatbot",
    title: "Paras Punjabi - ChatBot",
    description:
      "ParasBot is an intelligent AI chatbot integrated into my personal portfolio, built using Next.js and powered by LangChain with Google Generative AI (Gemini). It uses Prompt Engineering, Embeddings, and PgVector in Supabase (PostgreSQL) to deliver context-aware, real-time responses. Designed as a personalized assistant, ParasBot showcases practical applications of Generative AI, Retrieval-Augmented Generation (RAG), and modern full-stack development techniques.",
    images: [
      {
        url: "https://paras-punjabi.vercel.app/chatbot.png",
        alt: "Paras Punjabi - ChatBot",
        type: "image/png",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Punjabi — ParasBot AI Assistant",
    description:
      "Chat with ParasBot, a RAG-powered AI assistant built with Next.js, LangChain, Gemini, and Supabase pgVector.",
    images: ["https://paras-punjabi.vercel.app/chatbot.png"],
  },
  keywords: [
    "Paras Punjabi",
    "Chatbot",
    "software engineer",
    "Langchain",
    "Generative AI",
    "Google Generative AI",
    "Supabase",
    "PgVector",
    "PostgreSQL",
    "Google Gemini",
    "Next.JS",
    "Embeddings",
    "Prompt Engineering"
  ],
  authors: [{ name: "Paras Punjabi" }],
};

const ChatBotNewTab = () => {
  return (
    <div className="about-bg min-h-screen flex flex-col relative overflow-hidden">
      {/* Ambient glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <Navbar hidetitle={false} />
      <main className="flex-1 flex items-center justify-center px-3 sm:px-6 lg:px-8 py-3 sm:py-5 w-full relative z-10">
        <Chatbot minimize={false} />
      </main>
    </div>
  );
};

export default ChatBotNewTab
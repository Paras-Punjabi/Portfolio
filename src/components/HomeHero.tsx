"use client";
import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function HomeHero() {
  const [roleText] = useTypewriter({
    words: [
      "Engineer at Qualcomm",
      "Backend & Distributed Systems Engineer",
      "Generative AI & RAG Developer",
      "Full-Stack Software Engineer",
    ],
    typeSpeed: 75,
    deleteSpeed: 45,
    delaySpeed: 1800,
    loop: true,
  });

  return (
    <p className="text-base sm:text-lg md:text-xl text-cyan-400 font-medium mt-1.5 mb-4 min-h-[1.75rem] flex items-center justify-center md:justify-start">
      <span>{roleText || "Engineer at Qualcomm"}</span>
      <Cursor cursorBlinking={true} cursorStyle="|" cursorColor="#22d3ee" />
    </p>
  );
}

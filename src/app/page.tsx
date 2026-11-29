"use client";
import Navbar from "@/components/Navbar";
import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";

const Page = () => {
  const text = useTypewriter({
    words: [
      "HI, I'm Paras Punjabi",
      "I'm a Software Developer",
      "I'm a ML/DL/AI Developer",
      "I'm a Full Stack Developer",
    ],
    typeSpeed: 100,
    deleteSpeed: 100,
    loop: true,
  })[0];
  return (
    <>
      <div className="bg text-white min-h-screen flex flex-col">
        <Navbar hidetitle={false} />
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 w-full">
          <div className="text-center text-2xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight max-w-6xl break-words">
            <span>{text}</span>
            <Cursor
              cursorBlinking={true}
              cursorStyle="|"
              cursorColor="white"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;

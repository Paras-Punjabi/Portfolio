"use client";
import Link from 'next/link';
import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/timeline", label: "Timeline" },
  { href: "/skills", label: "Skills" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

const Navbar = ({ hidetitle = false }: { hidetitle?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="body-font relative z-40">
      <div className="container mx-auto flex p-4 justify-between items-center md:flex-row">
        {!hidetitle ? (
          <Link href="/" className="flex font-medium items-center text-white hover:text-cyan-400 transition-colors">
            <span className="text-xl sm:text-2xl font-bold tracking-wide">Paras Punjabi</span>
          </Link>
        ) : (
          <div className="md:hidden">
            <Link href="/" className="text-white font-bold text-xl hover:text-cyan-400 transition-colors">
              PP
            </Link>
          </div>
        )}

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          aria-label="Toggle Navigation Menu"
          className="md:hidden text-white p-2 rounded-lg bg-gray-800/80 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
        >
          {isOpen ? <HiX className="w-6 h-6 text-cyan-400" /> : <HiMenu className="w-6 h-6" />}
        </button>

        {/* Desktop Navigation */}
        <nav
          className={`hidden md:flex items-center space-x-1 lg:space-x-3 ${
            !hidetitle ? "md:border-l md:border-gray-700 md:pl-6 md:ml-6" : ""
          } ${!hidetitle ? "text-base lg:text-lg" : "text-xl"}`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-200 hover:text-white px-3 py-1.5 rounded-md hover:bg-white/10 transition-all font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 pt-1">
          <div className="bg-gray-900/95 backdrop-blur-md border border-gray-700/80 rounded-xl p-3 flex flex-col space-y-1 shadow-2xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-200 hover:text-cyan-400 hover:bg-gray-800/80 px-4 py-2.5 rounded-lg text-base font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
import React from "react";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebookSquare,
  FaEnvelope,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const footerLinks = [
  { href: "/timeline", label: "Timeline" },
  { href: "/skills", label: "Skills" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://github.com/Paras-Punjabi",
    label: "GitHub",
    Icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/paras-punjabi-0b7669220/",
    label: "LinkedIn",
    Icon: FaLinkedin,
  },
  {
    href: "https://leetcode.com/Paras_Punjabi/",
    label: "LeetCode",
    Icon: SiLeetcode,
  },
  {
    href: "https://www.instagram.com/paras.punjabi.7/",
    label: "Instagram",
    Icon: FaInstagram,
  },
  {
    href: "https://www.facebook.com/paras.punjabi.7/",
    label: "Facebook",
    Icon: FaFacebookSquare,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full border-t border-gray-800/80 bg-gray-950/75 backdrop-blur-md">
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-20 py-6 sm:py-7">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6">
          {/* Left: Brand & Email */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link
              href="/"
              className="text-lg font-bold tracking-wide text-white hover:text-cyan-400 transition-colors"
            >
              Paras Punjabi
            </Link>
            <p className="text-xs text-gray-400 mt-1">
              Software Engineer • Qualcomm | NIT Patna
            </p>
            <Link
              href="mailto:paraspunjabi2002@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 mt-1.5 transition-colors"
            >
              <FaEnvelope className="text-[11px]" />
              <span>paraspunjabi2002@gmail.com</span>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-sm"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Social Links */}
          <div className="flex items-center justify-center md:justify-end gap-2.5">
            {socialLinks.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-xl bg-gray-900/90 border border-gray-800 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all shadow-sm"
              >
                <Icon className="text-sm" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-800/60 text-center text-xs text-gray-400">
          <p>&copy; {year} Paras Punjabi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

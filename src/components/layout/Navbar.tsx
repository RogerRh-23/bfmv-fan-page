"use client";

import { LogoBFMV } from "@/components/ui/LogoBFMV";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScroll, setIsScroll] = useState(false);
  const handleScroll = () => {
    const scrolled = window.scrollY;
    setIsScroll(scrolled > 200);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav
      className={`flex fixed top-0 left-0 right-0 z-40 justify-between items-center p-4 transition-all ease-linear ${
        isScroll ? "backdrop-blur py-1" : "py-2"
      }`}>
      <ul className="flex gap-8 w-1/3 justify-end tracking-widest">
        <li>
          <a
            href="#home"
            className="flex font-oswald-medium text-accent text-2xl hover:text-bullet-red z-49 transition-all ease-in-out duration-300">
            Home
          </a>
        </li>
        <li>
          <a
            href="#about"
            className="font-oswald-medium text-accent text-2xl hover:text-bullet-red z-49 transition-all ease-in-out duration-300">
            About
          </a>
        </li>
        <li>
          <a
            href="#discography"
            className="font-oswald-medium text-accent text-2xl hover:text-bullet-red z-49 transition-all ease-in-out duration-300">
            Discography
          </a>
        </li>
      </ul>
      <div className="flex w-1/3 items-center justify-center animate-blurred-fade-in">
        <LogoBFMV className="w-48 text-white" />
      </div>
      <ul className="flex gap-8 w-2/5 justify-start tracking-wides">
        <li>
          <a
            href="#gallery"
            className="font-oswald-medium text-accent text-2xl hover:text-bullet-red z-49 transition-all ease-in-out duration-300">
            Gallery
          </a>
        </li>
        <li>
          <a
            href="#social-media"
            className="font-oswald-medium text-accent text-2xl hover:text-bullet-red z-49 transition-all ease-in-out duration-300">
            Social Media
          </a>
        </li>
        <li>
          <a className="cursor-pointer font-oswald-medium text-accent text-2xl hover:text-bullet-red z-49 transition-all ease-in-out duration-300">
            Language
          </a>
        </li>
      </ul>
    </nav>
  );
}

<script></script>;

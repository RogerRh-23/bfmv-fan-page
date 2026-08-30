"use client";

import { useState } from "react";

export default function Overlay() {
  const [isComplete, setIsComplete] = useState(false);

  const handleEnterPit = () => {
    setIsComplete(true);
  };

  return (
    <div
      className={`fixed inset-0 bg-black z-50 flex items-center justify-center transition-transform duration-1000 ${
        isComplete ? "-translate-y-full" : "translate-y-0"
      }`}>
      <div
        className="relative w-full h-80 bg-white overflow-hidden"
        style={{
          maskImage: 'url("/images/image.svg")',
          WebkitMaskImage: 'url("/images/image.svg")',
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
          maskSize: "contain",
          WebkitMaskSize: "contain",
        }}></div>
      {!isComplete && (
        <button
          onClick={handleEnterPit}
          className="text-white font-oswald-medium text-2xl tracking-widest animate-fade-in-up-delay absolute uppercase bottom-20 px-8 py-4 border-2 border-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer">
          enter the pit
        </button>
      )}
      <div className="absolute text-white font-oswald-regular text-md bottom-5 px-8 py-0">
        <strong className="uppercase">disclaimer: </strong>this is a fan site
        and is not affiliated with bullet for my valentine
      </div>
    </div>
  );
}

"use client";

import React from "react";

interface PrototypeWatermarkProps {
  text?: string;
}

export default function PrototypeWatermark({
  text = "CONCEPT PREVIEW",
}: PrototypeWatermarkProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden select-none">
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="whitespace-nowrap text-[8rem] md:text-[12rem] font-extrabold tracking-widest text-gray-500/[0.04] rotate-[-30deg] select-none"
          aria-hidden="true"
        >
          {text}
        </div>
      </div>
      <div className="absolute top-[20%] left-[-10%] w-[120%]">
        <div
          className="whitespace-nowrap text-[6rem] md:text-[8rem] font-extrabold tracking-widest text-gray-500/[0.03] rotate-[-30deg] select-none"
          aria-hidden="true"
        >
          {text} &nbsp;&nbsp;&nbsp; {text}
        </div>
      </div>
      <div className="absolute bottom-[15%] left-[-10%] w-[120%]">
        <div
          className="whitespace-nowrap text-[6rem] md:text-[8rem] font-extrabold tracking-widest text-gray-500/[0.03] rotate-[-30deg] select-none"
          aria-hidden="true"
        >
          {text} &nbsp;&nbsp;&nbsp; {text}
        </div>
      </div>
    </div>
  );
}

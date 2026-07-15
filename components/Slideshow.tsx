"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// 元サイトの vegas スライドショー（1.jpg / 2.jpg / 3.jpg、blur + kenburns、20:9比率）を踏襲
const slides = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000); // 元の delay: 6000 に合わせる
    return () => clearInterval(timer);
  }, []);

  return (
    // padding-top 45% で 20:9 の比率を維持（元 #mainimg-box と同じ）
    <div className="relative -z-10 h-0 w-full pt-[45%]">
      <div className="absolute inset-0 overflow-hidden">
        {slides.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover ${
                i === index ? "animate-kenburns" : ""
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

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
  // 各スライドの「活性化回数」。アクティブになった瞬間だけ値が変わり、
  // その画像の <Image> を再マウントして kenburns を頭から再生する。
  // 非アクティブになっても値は据え置くので再マウントされず、
  // フェードアウト中もズームが継続する（等倍への戻り＝静止が発生しない）。
  const [keys, setKeys] = useState(() => slides.map(() => 0));

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => {
        const next = (i + 1) % slides.length;
        setKeys((ks) => ks.map((k, j) => (j === next ? k + 1 : k)));
        return next;
      });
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
              key={keys[i]}
              src={src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover animate-kenburns"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

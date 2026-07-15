"use client";

import { useEffect, useState } from "react";

// ページ上部へ戻るボタン（スクロール300pxで出現）
export default function PageTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY >= 300);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      aria-label="ページの上部へ戻る"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 z-[99] block h-[50px] w-[50px] bg-black/30 text-center leading-[50px] text-white transition-opacity hover:opacity-80"
    >
      ↑
    </button>
  );
}

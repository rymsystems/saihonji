"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/lib/nav";

export default function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="bg-primary text-primary-text text-center px-[5%] py-5 min-[400px]:flex min-[400px]:items-center min-[400px]:justify-between min-[400px]:pr-[65px]">
        {/* ロゴ */}
        <h1 className="m-0 mb-[5%] w-[100px] min-[400px]:mb-0">
          <Link href="/" onClick={closeMenu} className="block">
            <Image
              src="/images/logo.png"
              alt="内懐山西本寺"
              width={668}
              height={320}
              priority
              className="block h-auto w-full"
            />
          </Link>
        </h1>

        {/* PC用ナビ（900px以上で表示） */}
        <nav className="hidden nav:block nav:flex-1">
          <ul className="flex nav:ml-[30px] list-none m-0 p-0 text-[0.9rem] tracking-[0.1em]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block p-[10px] no-underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ハンバーガーボタン（900px未満で表示） */}
      <button
        type="button"
        aria-label="メニュー"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="fixed right-[10px] top-[20px] z-[101] flex h-[46px] w-[46px] flex-col justify-between bg-primary px-[14px] py-[16px] nav:hidden"
      >
        <span
          className={`block border-t-2 transition-all duration-300 ${
            open
              ? "w-5 self-center border-white rotate-45 translate-x-[3.8px] translate-y-[7px]"
              : "border-primary-text"
          }`}
        />
        <span
          className={`block border-t-2 border-primary-text transition-all duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block border-t-2 transition-all duration-300 ${
            open
              ? "w-5 self-center border-white -rotate-45 translate-x-[3.8px] -translate-y-[7px]"
              : "border-primary-text"
          }`}
        />
      </button>

      {/* スマホ用オーバーレイメニュー */}
      {open && (
        <nav
          className="fixed inset-0 z-[100] h-full w-full overflow-auto bg-black/90 px-5 pb-5 pt-[100px] text-center text-white nav:hidden"
          style={{ animation: "menuSlide 0.2s both" }}
        >
          <ul className="list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className="block p-[10px] no-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

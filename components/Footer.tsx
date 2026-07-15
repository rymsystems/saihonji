import Link from "next/link";
import { navLinks } from "@/lib/nav";

export default function Footer() {
  return (
    <>
      {/* フッターメニュー */}
      <ul className="m-0 flex flex-wrap justify-center list-none p-5 text-center text-[0.8rem]">
        {navLinks.map((link) => (
          <li key={link.href} className="inline-block px-[10px]">
            <Link href={link.href} className="no-underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* フッター */}
      <footer className="bg-primary text-primary-text text-center p-5 text-[0.7rem]">
        <small className="text-[100%]">
          Copyright&copy;{" "}
          <Link href="/" className="no-underline">
            Saihonji
          </Link>{" "}
          All Rights Reserved.
        </small>
      </footer>
    </>
  );
}

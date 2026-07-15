import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";

export const metadata: Metadata = {
  title: "内懐山西本寺｜北海道空知群奈井江町-公式ホームページ",
  description:
    "西本寺(さいほんじ)は、北海道空知郡奈井江町にある浄土真宗本願寺派(本山は京都市ある西本願寺)のお寺です。お葬儀・法事・納骨・終活のさまざまなご相談ください。",
  keywords: ["北海道空知奈井江町", "公式", "西本寺"],
  icons: {
    icon: "/images/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <div className="mx-auto max-w-container">
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <PageTop />
        </div>
      </body>
    </html>
  );
}

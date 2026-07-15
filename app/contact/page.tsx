import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "西本寺｜お問い合わせ",
};

// お問い合わせページ（旧 contact.html）
export default function ContactPage() {
  return (
    <main>
      <section className="px-[5%] py-[2%]">
        <h2 className="heading-main">お問い合わせ</h2>

        <div className="text-center">
          <p>
            お問い合わせはメール、もしくはお電話にて承ります。
            <br />
            メールでのお問い合わせは以下のフォームをご利用ください。
          </p>

          <p>
            FAX:0125-65-4505
            <br />
            TEL:0125-65-5581
          </p>
        </div>
        <p className="text-center">お気軽にご相談ください</p>

        <ContactForm />
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import ContentImage from "@/components/ContentImage";

export const metadata: Metadata = {
  title: "西本寺｜アクセス",
};

// アクセスページ（旧 access.html）
export default function AccessPage() {
  return (
    <main>
      <section className="px-[5%] py-[2%]">
        <h2 className="heading-main">アクセス</h2>

        <table className="ta1">
          <tbody>
            <tr>
              <th>住所</th>
              <td>079-0312 北海道空知郡奈井江町奈井江５２１−番地</td>
            </tr>
            <tr>
              <th>アクセス</th>
              <td>奈井江駅より徒歩15分</td>
            </tr>
            <tr>
              <th>所在地</th>
              <td>
                {/* Google Map の共有タグ（URL・比率は既存のまま） */}
                <div className="relative h-0 w-full pt-[75%]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2897.35568173358!2d141.88800917616513!3d43.43228697111346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5f0b5f4a6c66b2dd%3A0x32bd462f99f5a5e!2z6KW_5pys5a-6!5e0!3m2!1sja!2sjp!4v1722172216240!5m2!1sja!2sjp"
                    title="西本寺の地図"
                    className="absolute left-0 top-0 h-full w-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="px-[5%] py-[2%]">
        <ContentImage name="syouro.png" alt="" className="w-full" />
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import ContentImage from "@/components/ContentImage";

export const metadata: Metadata = {
  title: "西本寺｜西本寺について",
};

// 寺院概要ページ（旧 about.html）
export default function AboutPage() {
  const kyosho: { th: string; td: React.ReactNode }[] = [
    { th: "一、宗　名", td: "浄土真宗本願寺派（西本願寺）" },
    { th: "一、宗　祖", td: "見真大師親鸞聖人（1173～1262）" },
    { th: "一、本　尊", td: "阿弥陀如来（南無阿弥陀仏）" },
    {
      th: "一、経　典",
      td: (
        <>
          <strong>浄土三部経</strong>
          <br />
          仏説無量寿経（大経）
          <br />
          仏説観無量寿経（観経）
          <br />
          仏説阿弥陀経（小経）
        </>
      ),
    },
    {
      th: "一、教義",
      td: "南無阿弥陀仏のみ教えを信じ、必ず仏にならせていただく身のしあわせを喜び、つねに報恩のおもいから世のため人のために生きる",
    },
    {
      th: "一、宗　風",
      td: "宗門は同信の喜びに結ばれた人びととの同朋教団であって、信者はつねに言行をつつしみ、人道世法を守り、力を合わせて、ひろく世の中にまことのみ法をひろめるように努める。また、深く因果の道理をわきまえて、前世祈祷やまじないを行わず、占いなどの迷信にたよらない。",
    },
  ];

  const enkaku: { th: string; td: string }[] = [
    { th: "1894", td: "初代住職亀山正法が京免清兵衛宅を仮説教所にする" },
    { th: "1895", td: "本堂・庫裡の落成" },
    { th: "1896", td: "寺号公称" },
    { th: "1903", td: "野上鳳軒が二世住職になる" },
    { th: "1906", td: "大谷光瑞門主ご巡教" },
    { th: "1907", td: "藤堂西浄、三世住職を拝命" },
    { th: "1910", td: "西本寺本堂・庫裡全焼" },
    { th: "1911～1913", td: "本堂再建" },
    { th: "1946", td: "藤堂西涯、四世住職となる" },
    { th: "1992", td: "藤堂西聲、五世住職となる" },
    { th: "1995", td: "西本寺開教百年慶讃奉法要厳修" },
    { th: "2013～2014", td: "本堂、鐘楼、屋根の改修（銅板葺）門柱の改修" },
    { th: "2015", td: "藤堂西亮、六世住職となる" },
  ];

  return (
    <main>
      <section className="px-[5%] py-[2%]">
        <h2 className="heading-main">ご挨拶</h2>
        <div className="text-center">
          <ContentImage
            name="S__7020577_0.jpg"
            alt="六代目住職 藤堂西亮"
            className="mx-auto inline-block"
            sizes="(min-width: 900px) 600px, 100vw"
          />
          <div>六代目住職：藤堂西亮</div>
          <p>
            西本寺(さいほんじ)は、北海道空知郡奈井江町にある浄土真宗本願寺派(本山は京都市ある西本願寺)のお寺です。
            <br />
            お葬儀・法事・納骨・終活のさまざまなご相談ください。
          </p>
        </div>
      </section>

      <section className="px-[5%] py-[2%]">
        <section className="mb-8">
          <h2 className="heading-normal">浄土真宗の教章</h2>
          <table className="ta1">
            <tbody>
              {kyosho.map((row) => (
                <tr key={row.th}>
                  <th>{row.th}</th>
                  <td>{row.td}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mb-8">
          <h2 className="heading-normal">沿革</h2>
          <table className="ta1">
            <tbody>
              {enkaku.map((row) => (
                <tr key={row.th}>
                  <th>{row.th}</th>
                  <td>{row.td}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <ContentImage name="montyu.png" alt="" className="w-full" />
      </section>
    </main>
  );
}

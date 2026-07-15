import Link from "next/link";
import Slideshow from "@/components/Slideshow";
import ContentImage from "@/components/ContentImage";

// トップページ（旧 index.html）
export default function HomePage() {
  const cards = [
    { href: "/about", img: "1-2.jpg", title: "西本寺について" },
    { href: "/ossuary", img: "noukotudo1.jpg", title: "納骨堂" },
    { href: "/events", img: "IMG_0101.jpg", title: "年間行事" },
  ];

  const gallery = [
    "sanple7.jpg",
    "sanple8.jpg",
    "sanple9.jpg",
    "sanple12.jpg",
    "sanple13.jpg",
    "sanple14.jpg",
  ];

  return (
    <main>
      <Slideshow />

      {/* メッセージ */}
      <section className="px-[5%] py-[2%]">
        <p className="mx-auto mt-[100px] pb-[0.7em] text-center text-[250%] font-bold">
          -安心の居場所-
        </p>
      </section>

      {/* ナビゲーションカード */}
      <section className="bg1 px-[5%] py-[2%]">
        <h2 className="heading-main">
          西本寺<span>saihonji</span>
        </h2>

        <div className="grid grid-cols-1 gap-8 nav:grid-cols-3">
          {cards.map((card) => (
            <div key={card.href} className="grid grid-rows-[auto_1fr_auto]">
              <figure className="m-0 mb-4">
                <Link href={card.href}>
                  <ContentImage
                    name={card.img}
                    alt=""
                    className="w-full"
                    sizes="(min-width: 900px) 560px, 100vw"
                  />
                </Link>
              </figure>
              <div>
                <h4 className="m-0 text-[1.3rem]">{card.title}</h4>
              </div>
              <p className="m-0">
                <Link href={card.href} className="btn-primary">
                  詳しくみる
                </Link>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ペット合同墓 グラウンドファンディング */}
      <section className="px-[5%] py-[2%]">
        <div className="text-center">
          <h3 className="text-[1.3rem]">
            ペット合同墓建立のためのグラウンドファンディングのご案内
          </h3>
          <a
            href="/images/ペット合同墓建立のためのグラウンドファンディングのご案内.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ContentImage
              name="petogoudohaka.png"
              alt="ペット合同墓建立のためのグラウンドファンディングのご案内"
              className="mx-auto inline-block"
              sizes="300px"
            />
          </a>
          <p>
            <a
              href="/images/ペット合同墓建立のためのグラウンドファンディングのご案内.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              PDFはこちら（約330KB）
            </a>
          </p>
          <p>
            <strong>大切な家族に、安らぎの場所を</strong>
          </p>
        </div>

        <p>
          共に暮らし、喜びや癒しを与えてくれた大切なペットたち。その命を想い、いつ
          でも手を合わせられる場所として、「ペット合同墓
          西本寺境内に建立「ペット合同 墓」を西本寺境内に建立することを計画しております。本事業は、建立のための寄
          付(浄財)を募るグラウンドファンディングです。出資や投資では
          ありません。
        </p>

        <p>
          ◆計画概要
          <br />
          建立内容:ペット合同墓 建立場所: 西本寺境内
          <br />
          目標金額:3,000,000 円
          <br />
          寄付金額:一口 50,000 円 (何口でも可)
          <br />
          募集方法:グラウンドファンディング (寄付型 浄財)
        </p>
        <p>
          ◆募集期間
          <br />
          令和 8 年 4 月 1 日～令和 9 年 3 月 31 日
        </p>
        <p>
          ◆ペット合同墓とは
          <br />
          犬・猫・小動物など、 種類を問わず納骨できる合同のお墓です
          <br />
          寺院が責任をもって永代にわたり管理いたします
        </p>
        <p>
          ◆ご支援への御礼
          <br />
          ・墓石にご協力者のお名前を刻印 (匿名可)
          <br />
          ・協力者には、ペットのお骨を体数の制限なく納骨いただけます
          <br />
          ・建立後、毎年 8 月 16 日 15 時より、 ペット総追悼法要を厳修します
        </p>
        <p>
          ◆お振込み先
          <br />
          金融機関: 北門信用金庫
          <br />
          口座種別: 普通
          <br />
          口座番号: 1096792
          <br />
          支店名: 砂川支店
          <br />
          口座名義: シュウ) サイホンジ
        </p>
        <p>
          ◆お問い合わせ
          <br />
          浄土真宗本願寺派 西本寺
          <br />
          〒079-0312 北海道空知郡奈井江町字奈井江 521
          <br />
          TEL: 0125-65-5581
        </p>
        <p className="text-center">
          <strong>
            あの子と過ごした日々は、これからも、私たちの心の中に生き続けます
          </strong>
        </p>
      </section>

      {/* ギャラリー */}
      <section className="px-[5%] py-[2%]">
        <h2 className="heading-main">
          ギャラリー<span>gallery</span>
        </h2>
        <div className="grid grid-cols-1 gap-4 nav:grid-cols-2">
          {gallery.map((img) => (
            <ContentImage
              key={img}
              name={img}
              alt=""
              className="w-full"
              sizes="(min-width: 900px) 850px, 100vw"
            />
          ))}
        </div>
      </section>
    </main>
  );
}

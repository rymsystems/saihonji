import type { Metadata } from "next";
import ContentImage from "@/components/ContentImage";

export const metadata: Metadata = {
  title: "西本寺｜納骨堂",
};

// 納骨堂ページ（旧 ossuary.html）
type Plan = { img: string; title: React.ReactNode };

const firstHall: Plan[] = [
  {
    img: "1-1noukotudo.jpg",
    title: (
      <>
        三段区画
        <br />
        使用冥加金20万
      </>
    ),
  },
  {
    img: "1-4noukotudo.jpg",
    title: (
      <>
        特三段区画
        <br />
        使用冥加金40万
      </>
    ),
  },
];

const secondHall: Plan[] = [
  {
    img: "2-1noukotudo.jpg",
    title: (
      <>
        特二段区画
        <br />
        使用冥加金
        <br />
        上段65万
        <br />
        下段55万
      </>
    ),
  },
  {
    img: "2-2noukotudo.jpg",
    title: (
      <>
        特一段納骨
        <br />
        使用冥加金 100万
      </>
    ),
  },
  {
    img: "1-2noukotudo.jpg",
    title: (
      <>
        一段区画
        <br />
        使用冥加金85万
      </>
    ),
  },
  {
    img: "1-3noukotudo.jpg",
    title: (
      <>
        特段一段納骨
        <br />
        使用冥加金 125万
        <br />
        骨箱18個収納可能
      </>
    ),
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div>
      <figure className="m-0 mb-4">
        <ContentImage
          name={plan.img}
          alt=""
          className="w-full"
          sizes="(min-width: 900px) 400px, 100vw"
        />
      </figure>
      <div>
        <h4 className="m-0 text-[1.3rem]">{plan.title}</h4>
      </div>
    </div>
  );
}

export default function OssuaryPage() {
  return (
    <main>
      <ContentImage
        name="noukotudo2.jpg"
        alt=""
        className="w-full"
        priority
        sizes="100vw"
      />

      <section className="bg1 px-[5%] py-[2%]">
        <h2 className="heading-main">第一納骨堂</h2>
        <div className="grid grid-cols-1 gap-8 nav:grid-cols-2">
          {firstHall.map((plan) => (
            <PlanCard key={plan.img} plan={plan} />
          ))}
        </div>
      </section>

      <ContentImage name="noukotudo1.jpg" alt="" className="w-full" sizes="100vw" />

      <section className="bg1 px-[5%] py-[2%]">
        <h2 className="heading-main">第二納骨堂</h2>
        <div className="grid grid-cols-1 gap-8 nav:grid-cols-4">
          {secondHall.map((plan) => (
            <PlanCard key={plan.img} plan={plan} />
          ))}
        </div>

        <p>※当寺では、合葬納骨を承っております。（1体5万円）</p>

        <div>
          <h2 className="heading-main">開館時間</h2>
          <div className="text-center">
            <p>午前9時～午後6時</p>
          </div>
        </div>
      </section>
    </main>
  );
}

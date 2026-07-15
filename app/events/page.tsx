import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "西本寺｜年間行事",
};

// 年中行事ページ（旧 annual events.html）
type EventRow = { date: string; time: string; name: string };

const months: { month: string; rows: EventRow[] }[] = [
  {
    month: "1月",
    rows: [
      { date: "16日", time: "13時～", name: "親鸞聖人こ命日法要" },
      { date: "22日", time: "13時～", name: "常例法座並び婦人会新年会" },
    ],
  },
  {
    month: "2月",
    rows: [
      { date: "22日", time: "13時～", name: "常例法座並び婦人会報恩講・総会" },
      { date: "22日", time: "15時半～", name: "一隅を照らす会総会・新年会" },
    ],
  },
  {
    month: "3月",
    rows: [
      { date: "19日、20日", time: "13時～", name: "春季永代経法要並び春季お彼岸法要" },
      { date: "22日", time: "13時～", name: "常例法座" },
    ],
  },
  {
    month: "4月",
    rows: [{ date: "22日", time: "13時～", name: "常例法座" }],
  },
  {
    month: "5月",
    rows: [{ date: "22日", time: "13時～", name: "常例法座" }],
  },
  {
    month: "6月",
    rows: [
      { date: "22日", time: "13時～", name: "永代経開闢法要" },
      { date: "22日", time: "13時～", name: "常例法座" },
    ],
  },
  {
    month: "7月",
    rows: [{ date: "22日", time: "13時～", name: "常例法座" }],
  },
  {
    month: "8月",
    rows: [
      { date: "16日", time: "13時～", name: "盂蘭盆会法要" },
      { date: "22日", time: "13時～", name: "常例法座" },
    ],
  },
  {
    month: "9月",
    rows: [{ date: "22日", time: "13時～", name: "常例法座並び秋季お彼岸法要" }],
  },
  {
    month: "10月",
    rows: [
      { date: "17日", time: "13時～", name: "報恩講法要" },
      { date: "18日", time: "10時～", name: "報恩講法要" },
      { date: "22日", time: "13時～", name: "常例法座" },
    ],
  },
  {
    month: "11月",
    rows: [
      { date: "22日", time: "13時～", name: "永代経法要並び年忌該当者" },
      { date: "22日", time: "13時～", name: "常例法座" },
    ],
  },
  {
    month: "12月",
    rows: [
      { date: "22日", time: "13時～", name: "常例法座" },
      { date: "31日", time: "23時半～", name: "梵鐘会" },
    ],
  },
];

export default function EventsPage() {
  return (
    <main>
      <section className="px-[5%] py-[2%]">
        <h2 className="heading-main">
          年間行事<span>annual events</span>
        </h2>

        {months.map(({ month, rows }) => (
          <div key={month}>
            <h2 className="heading-normal">{month}</h2>
            <table className="ta1">
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <th>
                      {row.date}
                      <br />
                      {row.time}
                    </th>
                    <td>{row.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>
    </main>
  );
}

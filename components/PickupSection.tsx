import SectionHeading from "./SectionHeading";

const articles = [
  {
    badge: "自己理解",
    badgeColor: "bg-badge-orange",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=640&q=60&auto=format&fit=crop",
    alt: "ノートとペンで自己分析するイメージ",
    title: "自分の強みの見つけ方！自信を持ってキャリアを考えるために",
    date: "2025.05.12",
  },
  {
    badge: "働き方",
    badgeColor: "bg-badge-blue",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=640&q=60&auto=format&fit=crop",
    alt: "ノートパソコンでリモートワークをする男性",
    title: "リモートワークはどんな働き方？メリット・デメリットを解説",
    date: "2025.05.10",
  },
  {
    badge: "キャリア形成",
    badgeColor: "bg-badge-teal",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=640&q=60&auto=format&fit=crop",
    alt: "階段を上るビジネスパーソンのイメージ",
    title: "キャリアアップに必要なスキルとは？今からできることも紹介",
    date: "2025.05.08",
  },
  {
    badge: "お金・キャリア",
    badgeColor: "bg-badge-cyan",
    image: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=640&q=60&auto=format&fit=crop",
    alt: "ピンク色の貯金箱のイメージ",
    title: "将来のために今からできるお金の準備とは？",
    date: "2025.05.06",
  },
];

export default function PickupSection() {
  return (
    <section id="pickup" className="max-w-[1140px] mx-auto px-gutter-xl py-gutter-xl">
      <SectionHeading
        label="Pick Up"
        title="あなたにおすすめの記事"
        description="今、知っておきたいキャリアの情報をピックアップ。"
        linkLabel="すべての記事を見る"
        linkHref="#articles-all"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {articles.map((a) => (
          <article
            key={a.date}
            className="h-full rounded-md bg-light-surface border border-light-outline-variant/80 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-state-change ease-state-change"
          >
            <div className="relative h-32 bg-light-surface-dim overflow-hidden">
              <img src={a.image} alt={a.alt} className="w-full h-full object-cover" />
              <span className={`absolute top-2.5 left-2.5 px-3 py-0.5 rounded-full ${a.badgeColor} text-light-on-primary text-label-sm font-label`}>
                {a.badge}
              </span>
            </div>
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
              <h3 className="font-title text-title-sm text-light-on-surface leading-snug">{a.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{a.date}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

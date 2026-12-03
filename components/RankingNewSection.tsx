const ranking = [
  {
    title: "未経験からの転職は可能？成功のポイントを解説",
    date: "2025.05.12",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=320&q=60&auto=format&fit=crop",
    alt: "未経験からの転職イメージ",
  },
  {
    title: "40代からのキャリアチェンジ、後悔しないための準備とは",
    date: "2025.05.10",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=320&q=60&auto=format&fit=crop",
    alt: "40代からのキャリアチェンジイメージ",
  },
  {
    title: "はじめての副業におすすめの仕事と始め方",
    date: "2025.05.08",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=320&q=60&auto=format&fit=crop",
    alt: "はじめての副業イメージ",
  },
];

const latest = [
  {
    title: "副業でスキルを磨くメリット・始め方と注意点を解説",
    date: "2025.05.14",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=320&q=60&auto=format&fit=crop",
    alt: "副業でスキルを磨くイメージ",
  },
  {
    title: "転職活動の面接でよくある質問と対策",
    date: "2025.05.13",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=320&q=60&auto=format&fit=crop",
    alt: "転職活動の面接イメージ",
  },
  {
    title: "キャリアのモヤモヤを解消する思考のヒント",
    date: "2025.05.12",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=320&q=60&auto=format&fit=crop",
    alt: "キャリアのモヤモヤを解消するイメージ",
  },
];

function ColumnHeading({
  label,
  labelClassName,
  title,
  description,
}: {
  label: string;
  labelClassName?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-end justify-between gap-gutter-sm mb-gutter-lg">
      <div>
        {labelClassName ? (
          <div className="flex items-center gap-gutter-sm mb-1">
            <span className={`font-label text-label-sm uppercase tracking-widest ${labelClassName}`}>{label}</span>
          </div>
        ) : (
          <div className="flex items-center gap-gutter-sm mb-1">
            <span className="w-3.5 h-0.5 bg-brand-amber inline-block" aria-hidden="true"></span>
            <span className={`font-label text-label-sm uppercase tracking-widest ${labelClassName ?? "text-light-primary"}`}>{label}</span>
          </div>
        )}
        <h2 className="font-headline text-headline-lg text-light-on-surface">{title}</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant mt-1">{description}</p>
      </div>
      <a
        href={`#${label.toLowerCase()}-all`}
        className="inline-flex items-center gap-gutter-xs text-light-on-surface font-label text-label-md hover:opacity-75 transition-opacity duration-state-change ease-state-change shrink-0"
      >
        すべて見る
        <span className="material-symbols-outlined text-title-sm" aria-hidden="true">arrow_forward</span>
      </a>
    </div>
  );
}

export default function RankingNewSection() {
  return (
    <section className="max-w-[1140px] mx-auto px-gutter-xl py-gutter-xl pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: RANKING */}
        <div>
          <ColumnHeading
            label="Ranking"
            title="人気記事ランキング"
            description="今、多くの人に読まれている記事をチェック。"
          />
          <div className="flex flex-col divide-y divide-light-outline-variant/70">
            {ranking.map((r, i) => (
              <a key={r.date} href={`#rank-${i + 1}`} className="py-gutter-md flex items-center gap-gutter-md group">
                <span className="w-7 h-7 rounded-full bg-brand-amber text-light-on-primary-container font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                  {i + 1}
                </span>
                <img src={r.image} alt={r.alt} className="w-20 h-12 rounded object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-title text-title-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change ease-state-change">
                    {r.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1 tabular-nums">{r.date}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: NEW */}
        <div>
          <ColumnHeading
            label="New"
            labelClassName="text-badge-teal"
            title="新着記事"
            description="新しく公開されたキャリア情報。"
          />
          <div className="flex flex-col divide-y divide-light-outline-variant/70">
            {latest.map((n, i) => (
              <a key={n.date} href={`#new-${i + 1}`} className="py-gutter-md flex items-center gap-gutter-md group">
                <img src={n.image} alt={n.alt} className="w-20 h-12 rounded object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-title text-title-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change ease-state-change">
                    {n.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1 tabular-nums">{n.date}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

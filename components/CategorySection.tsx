import SectionHeading from "./SectionHeading";

const categories = [
  { icon: "search", filled: false, title: "自己理解", description: "自分の強みや価値観を知る", href: "#self-understanding" },
  { icon: "work", filled: true, title: "仕事・職業", description: "仕事や職種について知る", href: "#jobs" },
  { icon: "trending_up", filled: false, title: "キャリア形成", description: "これからのキャリアを考える", href: "#career-building" },
  { icon: "autorenew", filled: false, title: "転職・就職", description: "新しい働き方を探す", href: "#job-change" },
  { icon: "laptop_mac", filled: false, title: "働き方", description: "自分に合う働き方を知る", href: "#workstyle" },
  { icon: "school", filled: true, title: "学び・スキル", description: "知識やスキルを身につける", href: "#learning" },
  { icon: "rocket_launch", filled: true, title: "副業・独立", description: "新しい可能性に挑戦する", href: "#side-business" },
  { icon: "account_balance_wallet", filled: true, title: "お金・キャリア", description: "収入や将来設計を考える", href: "#money-career" },
];

export default function CategorySection() {
  return (
    <section id="category" className="max-w-[1140px] mx-auto px-gutter-xl py-gutter-xl">
      <SectionHeading
        label="Category"
        title="カテゴリーから探す"
        description="知りたいこと、気になることからキャリアのヒントを見つけよう。"
        linkLabel="すべてのカテゴリを見る"
        linkHref="#category-all"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {categories.map((c) => (
          <a
            key={c.href}
            href={c.href}
            className="rounded-md bg-light-surface border border-light-outline-variant/80 p-gutter-lg flex items-center gap-gutter-md shadow-sm hover:shadow-md transition-shadow duration-state-change ease-state-change"
          >
            <div className="w-11 h-11 rounded bg-cream-tint flex items-center justify-center shrink-0 text-brand-amber-icon">
              <span
                className="material-symbols-outlined text-headline-lg"
                style={c.filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {c.icon}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-title text-title-md text-light-on-surface">{c.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">{c.description}</p>
            </div>
            <span className="material-symbols-outlined text-light-outline text-title-sm shrink-0" aria-hidden="true">chevron_right</span>
          </a>
        ))}
      </div>
    </section>
  );
}

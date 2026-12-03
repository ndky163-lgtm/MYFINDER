import SectionHeading from "./SectionHeading";

const ages = [
  { label: "20代", description: "これからのキャリアを考えたい方へ", href: "#age-20s" },
  { label: "30代", description: "仕事も人生も、次のステージへ", href: "#age-30s" },
  { label: "40代", description: "これまでの経験をこれからに活かす", href: "#age-40s" },
  { label: "50代以上", description: "これからの生き方を見つけたい方へ", href: "#age-50s" },
];

const photos = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=480&q=60&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=480&q=60&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=480&q=60&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=480&q=60&auto=format&fit=crop",
];

export default function AgeSection() {
  return (
    <section id="age" className="max-w-[1140px] mx-auto px-gutter-xl py-gutter-xl">
      <SectionHeading
        label="Age"
        title="年代から探す"
        description="今の自分に合ったキャリアのヒントを見つけよう。"
        linkLabel="すべての記事を見る"
        linkHref="#age-all"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {ages.map((a, i) => (
          <a
            key={a.href}
            href={a.href}
            className="relative h-32 rounded-md bg-sky-card overflow-hidden flex items-center justify-end p-gutter-lg hover:shadow-sm transition-shadow duration-state-change ease-state-change"
          >
            <div className="absolute inset-y-0 left-0 w-1/2 pointer-events-none">
              <img src={photos[i]} alt={`${a.label}の人物`} className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-sky-card"></div>
            </div>
            <div className="relative z-10 w-[56%] flex flex-col gap-1">
              <h3 className="font-headline text-headline-md text-light-on-surface">{a.label}</h3>
              <p className="font-body text-body-sm text-light-on-surface leading-snug">{a.description}</p>
            </div>
            <span className="material-symbols-outlined relative z-10 text-light-on-surface text-title-sm self-end" aria-hidden="true">chevron_right</span>
          </a>
        ))}
      </div>
    </section>
  );
}

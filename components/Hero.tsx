export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-light-secondary-container/70 via-light-surface to-light-surface pt-10 pb-20 md:pt-14 md:pb-24">
      {/* Hero background photo (provided asset) — subject on the right, left side fades into sky */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[right_top]"
        />
        {/* Left soft fade so text stays legible over the sky */}
        <div className="absolute inset-0 bg-gradient-to-r from-light-surface/70 via-transparent to-transparent"></div>
        {/* Bottom fade into page surface */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-light-surface"></div>
      </div>

      {/* Subtle yellow spark rays near subject */}
      <svg
        className="hidden md:block absolute top-14 right-[39%] w-10 h-10 text-brand-amber pointer-events-none"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path d="M10 12L4 8M14 7L12 1M7 18L1 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
      </svg>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1140px] mx-auto px-gutter-xl">
        <div className="max-w-xl flex flex-col items-start gap-gutter-lg">
          <div className="relative inline-block">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface leading-snug">
              自分らしい未来を
              <br />
              <span className="text-light-primary">見つけに行こう。</span>
            </h1>
            {/* Hand-drawn amber underline */}
            <svg className="w-72 md:w-80 h-3 -mt-1" viewBox="0 0 320 12" fill="none" aria-hidden="true">
              <path d="M4 9C85 3 215 2 314 7" stroke="#FEC245" strokeWidth="3.5" strokeLinecap="round"></path>
            </svg>
          </div>

          <p className="font-title text-title-md text-light-on-surface leading-relaxed">
            仕事も、働き方も、これからの人生も。
            <br />
            あなたの選択肢を広げるキャリア情報を。
          </p>

          <a
            href="#category"
            className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3 rounded-full bg-brand-amber text-light-on-primary-container font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change ease-state-change"
          >
            はじめての方へ
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  );
}

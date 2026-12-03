export default function Header() {
  return (
    <header className="w-full bg-light-surface-container-low/95 border-b border-light-outline-variant/60 sticky top-0 z-30">
      <div className="max-w-[1140px] mx-auto px-gutter-xl h-16 flex items-center justify-between gap-gutter-lg">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-gutter-sm shrink-0">
          <svg width="34" height="22" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M2 20L12.5 5L19 14.5L15 20H2Z" fill="#234E5A"></path>
            <path d="M13.5 20L23.5 4L36 20H25.5L23.5 16.5L21 20H13.5Z" fill="#FEC245"></path>
            <path d="M9 12L25 3L17 17" stroke="#FEC245" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <span className="font-headline text-title-lg tracking-wider text-light-on-surface">MY FINDER</span>
        </a>

        {/* Primary Navigation */}
        <nav className="hidden md:flex items-center gap-gutter-xl" aria-label="メインナビゲーション">
          <a href="#category" className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change">
            カテゴリ
            <span className="material-symbols-outlined text-title-sm text-light-on-surface-variant" aria-hidden="true">expand_more</span>
          </a>
          <a href="#age" className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change">
            年代から探す
            <span className="material-symbols-outlined text-title-sm text-light-on-surface-variant" aria-hidden="true">expand_more</span>
          </a>
          <a href="#pickup" className="font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change">
            記事一覧
          </a>
          <a href="#about" className="font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change">
            このメディアについて
          </a>
        </nav>

        {/* Search */}
        <div className="hidden lg:block relative w-56">
          <input
            type="text"
            placeholder="キーワードで検索"
            aria-label="キーワードで検索"
            className="w-full h-10 pl-3 pr-10 rounded-full bg-light-surface border border-light-outline-variant text-body-sm font-body text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-brand-amber/50 transition-shadow duration-state-change ease-state-change"
          />
          <button
            type="button"
            aria-label="検索を実行"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">search</span>
          </button>
        </div>
      </div>
    </header>
  );
}

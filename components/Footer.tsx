export default function Footer() {
  return (
    <footer className="w-full bg-brand-teal text-light-on-secondary">
      <div className="max-w-[1140px] mx-auto px-gutter-xl py-10 flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
        {/* Footer Brand Logo */}
        <a href="#top" className="flex items-center gap-gutter-sm shrink-0">
          <svg width="34" height="22" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M2 20L12.5 5L19 14.5L15 20H2Z" fill="#FFFFFF" fillOpacity="0.85"></path>
            <path d="M13.5 20L23.5 4L36 20H25.5L23.5 16.5L21 20H13.5Z" fill="#FEC245"></path>
            <path d="M9 12L25 3L17 17" stroke="#FEC245" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <span className="font-headline text-title-lg tracking-wider text-light-on-secondary">MY FINDER</span>
        </a>

        {/* Footer Links */}
        <nav
          className="flex flex-wrap items-center justify-center gap-gutter-md text-body-sm font-body text-light-on-secondary/90"
          aria-label="フッターナビゲーション"
        >
          <a href="#category" className="hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">カテゴリー一覧</a>
          <span className="text-light-on-secondary/40" aria-hidden="true">|</span>
          <a href="#age" className="inline-flex items-center gap-0.5 hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">
            年代から探す
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">expand_more</span>
          </a>
          <span className="text-light-on-secondary/40" aria-hidden="true">|</span>
          <a href="#about" className="hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">このメディアについて</a>
          <span className="text-light-on-secondary/40" aria-hidden="true">|</span>
          <a href="#company" className="hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">運営会社情報</a>
          <span className="text-light-on-secondary/40" aria-hidden="true">|</span>
          <a href="#contact" className="hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">お問い合わせ</a>
        </nav>

        {/* Social Icons */}
        <div className="flex items-center gap-gutter-lg shrink-0">
          <a href="#x" aria-label="X" className="text-light-on-secondary/90 hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
            </svg>
          </a>
          <a href="#youtube" aria-label="YouTube" className="text-light-on-secondary/90 hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
            </svg>
          </a>
          <a href="#rss" aria-label="RSS" className="text-light-on-secondary/90 hover:text-light-on-secondary transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">rss_feed</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

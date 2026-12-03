export default function AboutCta() {
  return (
    <section id="about" className="relative w-full bg-cta-cream overflow-hidden">
      {/* Left photo with right fade — provided footer asset already fades into cream */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img src="/images/footer.png" alt="" className="w-full h-full object-cover object-left" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cta-cream/30 to-cta-cream"></div>
      </div>

      <div className="relative z-10 max-w-[1140px] mx-auto px-gutter-xl py-10 flex flex-col md:flex-row items-center justify-between gap-gutter-xl">
        <div className="md:pl-56 text-center md:text-left">
          <h2 className="font-display text-headline-lg text-light-on-surface">
            自分の人生に、自分が一番の味方でいられるように。
          </h2>
          <p className="font-body text-body-sm text-light-on-surface mt-2">
            どんな道を選んでも、どんなふうに進んでも、最後にはきっと笑っていられる。
          </p>
        </div>

        <a
          href="#media-about"
          className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-surface border border-light-on-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-dim transition-colors duration-state-change ease-state-change shrink-0"
        >
          このメディアについて
          <span className="material-symbols-outlined text-title-sm" aria-hidden="true">arrow_forward</span>
        </a>
      </div>
    </section>
  );
}

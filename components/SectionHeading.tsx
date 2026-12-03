type Props = {
  label: string;
  labelClassName?: string;
  title: string;
  description: string;
  descriptionClassName?: string;
  linkLabel: string;
  linkHref: string;
};

export default function SectionHeading({
  label,
  labelClassName = "text-light-primary",
  title,
  description,
  descriptionClassName,
  linkLabel,
  linkHref,
}: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm mb-gutter-xl">
      <div>
        <div className="flex items-center gap-gutter-sm mb-1">
          <span className="w-3.5 h-0.5 bg-brand-amber inline-block" aria-hidden="true"></span>
          <span className={`font-label text-label-sm uppercase tracking-widest ${labelClassName}`}>{label}</span>
        </div>
        <h2 className="font-headline text-headline-lg text-light-on-surface">{title}</h2>
        <p className={`font-body text-body-md text-light-on-surface-variant mt-1 ${descriptionClassName ?? ""}`}>
          {description}
        </p>
      </div>

      <a
        href={linkHref}
        className="inline-flex items-center gap-gutter-xs text-light-on-surface font-label text-label-md hover:opacity-75 transition-opacity duration-state-change ease-state-change shrink-0"
      >
        {linkLabel}
        <span className="material-symbols-outlined text-title-sm" aria-hidden="true">arrow_forward</span>
      </a>
    </div>
  );
}

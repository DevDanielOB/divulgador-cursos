type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  inverted?: boolean;
};

export function SectionHeading({ eyebrow, title, description, inverted = false }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className={`text-sm font-bold uppercase tracking-[0.22em] ${inverted ? 'text-community-amber' : 'text-community-green'}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 text-3xl font-black sm:text-4xl ${inverted ? 'text-white' : 'text-ink'}`}>{title}</h2>
      <p className={`mt-3 text-base leading-7 ${inverted ? 'text-slate-200' : 'text-slate-700'}`}>{description}</p>
    </div>
  );
}

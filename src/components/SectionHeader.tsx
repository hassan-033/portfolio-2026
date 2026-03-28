interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

const SectionHeader = ({ eyebrow, title, subtitle }: SectionHeaderProps) => (
  <div className="mx-auto mb-8 max-w-3xl text-center">
    <p className="mb-2 text-xs uppercase tracking-[0.35em] text-nebula-400">{eyebrow}</p>
    <h2 className="text-3xl font-semibold text-white md:text-4xl">{title}</h2>
    <p className="mt-3 text-sm text-slate-300 md:text-base">{subtitle}</p>
  </div>
);

export default SectionHeader;

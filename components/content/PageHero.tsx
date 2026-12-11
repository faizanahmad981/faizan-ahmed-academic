type Props = {
  eyebrow: string;
  title: string;
  lede: string;
  meta?: string[];
};

export default function PageHero({ eyebrow, title, lede, meta }: Props) {
  return (
    <header className="page-hero">
      <div className="page-hero__glow" aria-hidden="true" />
      <p className="page-hero__eyebrow">{eyebrow}</p>
      <h1 className="page-hero__title">{title}</h1>
      <p className="page-hero__lede">{lede}</p>
      {meta && meta.length > 0 ? (
        <ul className="page-hero__meta">
          {meta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}

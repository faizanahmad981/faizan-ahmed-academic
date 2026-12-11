type Props = {
  id: string;
  eyebrow?: string;
  children: React.ReactNode;
};

export default function SectionHeading({ id, eyebrow, children }: Props) {
  return (
    <div className="section-heading-wrap">
      {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
      <h2 id={id} className="section-heading">
        {children}
      </h2>
    </div>
  );
}

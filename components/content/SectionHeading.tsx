import Reveal from "@/components/ui/Reveal";

type Props = {
  id: string;
  eyebrow?: string;
  children: React.ReactNode;
};

export default function SectionHeading({ id, eyebrow, children }: Props) {
  return (
    <Reveal as="header" className="section-heading">
      {eyebrow ? <p className="section-heading__eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="section-heading__title">
        {children}
      </h2>
    </Reveal>
  );
}

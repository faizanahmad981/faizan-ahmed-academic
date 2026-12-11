type Props = {
  title: string;
  children: React.ReactNode;
};

export default function Callout({ title, children }: Props) {
  return (
    <aside className="callout" aria-label={title}>
      <span className="callout__title">{title}</span>
      <div className="callout__body">{children}</div>
    </aside>
  );
}

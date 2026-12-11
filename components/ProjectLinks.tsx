type ProjectLink = {
  label: string;
  href: string;
};

type Props = {
  links?: readonly ProjectLink[];
  url?: string | null;
  fallbackLabel?: string;
};

export default function ProjectLinks({
  links,
  url,
  fallbackLabel = "Visit site ↗",
}: Props) {
  const items =
    links && links.length > 0
      ? links
      : url
        ? [{ label: fallbackLabel, href: url }]
        : [];

  if (items.length === 0) return null;

  return (
    <div className="resource-links">
      {items.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="resource-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label.includes("↗") ? link.label : `${link.label} ↗`}
        </a>
      ))}
    </div>
  );
}

import Link from "next/link";

type Variant = "primary" | "secondary";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  onClick?: () => void;
};

export default function ButtonLink({
  href,
  children,
  variant = "secondary",
  external = false,
  className = "",
  onClick,
}: Props) {
  const classes = `btn btn-${variant} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "main";
  id?: string;
};

export default function Container({
  children,
  className = "",
  as: Tag = "div",
  id,
}: Props) {
  return (
    <Tag id={id} className={`container ${className}`.trim()}>
      {children}
    </Tag>
  );
}

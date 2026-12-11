import Reveal from "@/components/ui/Reveal";
import type { NewsItem } from "@/lib/types";

type Props = {
  items: NewsItem[];
};

export default function UpdatesList({ items }: Props) {
  return (
    <ol className="updates-list">
      {items.map((item, index) => (
        <Reveal
          key={`${item.date}-${item.text}`}
          as="li"
          className="updates-item"
          delay={index * 50}
        >
          <time className="updates-item__date">{item.date}</time>
          <p className="updates-item__text">{item.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

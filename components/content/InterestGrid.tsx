import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import type { ResearchInterest } from "@/lib/types";

type Props = {
  items: ResearchInterest[];
};

export default function InterestGrid({ items }: Props) {
  return (
    <div className="interest-grid">
      {items.map((item, index) => (
        <Reveal key={item.id} delay={index * 60}>
          <Link href={`/research#${item.id}`} className="interest-card">
            <span className="interest-card__title">{item.title}</span>
            <span className="interest-card__text">{item.question}</span>
            <ul className="interest-card__methods" aria-label="Methods">
              {item.methods.slice(0, 3).map((method) => (
                <li key={method}>{method}</li>
              ))}
              {item.methods.length > 3 ? (
                <li className="interest-card__more">
                  +{item.methods.length - 3} more
                </li>
              ) : null}
            </ul>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

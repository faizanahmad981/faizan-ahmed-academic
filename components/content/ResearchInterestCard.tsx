import Reveal from "@/components/ui/Reveal";
import type { ResearchInterest } from "@/lib/types";

type Props = {
  item: ResearchInterest;
  index: number;
};

export default function ResearchInterestCard({ item, index }: Props) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Reveal
      as="article"
      id={item.id}
      className="research-card"
      delay={index * 70}
    >
      <div className="research-card__top">
        <span className="research-card__index" aria-hidden="true">
          {number}
        </span>
        <div className="research-card__heading">
          <h3 className="research-card__title">{item.title}</h3>
        </div>
      </div>

      <p className="research-card__question">
        <span className="research-card__question-label">Driving question</span>
        {item.question}
      </p>

      <div className="research-card__methods">
        <p className="research-card__methods-label">
          Methods &amp; evaluation
        </p>
        <ul className="research-card__method-list">
          {item.methods.map((method) => (
            <li key={method} className="research-card__method">
              {method}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

import { DrinkIllustration } from "@/components/atoms/DrinkIllustration";
import { formatPrice, cupSizes } from "@/config/business";

export function PriceCard({ cup }: { cup: (typeof cupSizes)[number] }) {
  return (
    <article className={`price-card price-card--${cup.size}`}>
      <div className="cup-stage">
        <DrinkIllustration className="cup-art" />
        <span className="cup-number">
          {cup.size === "small" ? "01" : cup.size === "medium" ? "02" : "03"}
        </span>
      </div>
      <div className="price-card-content">
        <div className="price-line">
          <h3>{cup.name}</h3>
          <p>
            {formatPrice(cup.price)}
            <span>CLP</span>
          </p>
        </div>
        <p className="cup-caption">{cup.caption}</p>
      </div>
    </article>
  );
}

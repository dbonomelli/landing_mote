import { SectionHeading } from "@/components/atoms/SectionHeading";
import { PriceCard } from "@/components/molecules/PriceCard";
import { cupSizes } from "@/config/business";

export function Menu() {
  return (
    <section id="sabores" className="menu-section" aria-labelledby="menu-title">
      <div className="container">
        <div className="menu-intro">
          <SectionHeading eyebrow="PARA TODOS LOS ANTOJOS">
            <span id="menu-title">Tu mote, a tu medida.</span>
          </SectionHeading>
          <p>
            El mismo clásico de siempre.
            <br />
            Tú eliges cuánto disfrutar.
          </p>
        </div>
        <div className="price-grid">
          {cupSizes.map((cup) => (
            <PriceCard key={cup.size} cup={cup} />
          ))}
        </div>
        <p className="price-note">
          Precios referenciales en pesos chilenos (CLP).
        </p>
      </div>
    </section>
  );
}

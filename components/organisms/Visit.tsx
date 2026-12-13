import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Icon } from "@/components/atoms/Icon";
import type { getBusinessConfig } from "@/config/business";

export function Visit({
  business,
}: {
  business: ReturnType<typeof getBusinessConfig>;
}) {
  return (
    <section
      id="visitanos"
      className="visit-section container"
      aria-labelledby="visit-title"
    >
      <div className="visit-copy">
        <SectionHeading eyebrow="AQUÍ TE ESPERAMOS">
          <span id="visit-title">
            Nos vemos
            <br />
            <em>en la plaza.</em>
          </span>
        </SectionHeading>
        <p>
          Haz una pausa en tu día y ven por tu mote
          <br className="desktop-break" /> con huesillo. Siempre es un buen
          plan.
        </p>
        <div className="visit-detail">
          <Icon name="pin" />
          <div>
            <h3>Plaza Arica</h3>
            <p>Cerca de Maipú, Santiago</p>
          </div>
        </div>
        <div className="visit-detail">
          <Icon name="clock" />
          <div>
            <h3>De lunes a domingo</h3>
            <p>11:00 a 19:00 hrs.</p>
          </div>
        </div>
        <a
          className="button button-outline"
          href={business.map.directions}
          target="_blank"
          rel="noopener noreferrer"
        >
          Cómo llegar <Icon name="arrow" />
        </a>
      </div>
      <div className="map-card">
        <iframe
          title="Ubicación de Mote Donde La Tia Nena en Plaza Arica"
          src={business.map.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="map-caption">
          <span>
            <Icon name="pin" /> Mote Donde La Tia Nena
          </span>
          <span>Plaza Arica · Santiago</span>
        </div>
      </div>
    </section>
  );
}

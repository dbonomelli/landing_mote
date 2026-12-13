import { Icon } from "@/components/atoms/Icon";
import { formatPrice, sharingPromotion } from "@/config/business";

export function Promotions({
  instagram,
}: {
  instagram: { url: string; handle: string } | null;
}) {
  const promotion = sharingPromotion;

  return (
    <section
      id="promociones"
      className="container promotions-section"
      aria-labelledby="promotions-title"
    >
      <div className="promotion-card">
        <div className="promotion-intro">
          <p className="eyebrow">SABOR PARA COMPARTIR</p>
          <h2 id="promotions-title">Promociones</h2>
          <p className="promotion-description">
            Tu clásico de la plaza, para llevar a casa.
          </p>
          <p className="promotion-price">
            {formatPrice(promotion.price)} <span>CLP</span>
          </p>
          <p className="promotion-caption">Pack de mote con huesillo</p>
        </div>
        <div className="promotion-details">
          <ul className="promotion-contents" aria-label="El pack incluye">
            <li>
              <strong>{promotion.juiceLiters} L</strong>
              <span>de jugo</span>
            </li>
            <li>
              <strong>{promotion.peachCount}</strong>
              <span>huesillos</span>
            </li>
            <li>
              <strong>{promotion.wheatKilograms} kg</strong>
              <span>de mote</span>
            </li>
          </ul>
          <dl className="promotion-terms">
            <div>
              <dt>Retiro</dt>
              <dd>Solo retiro en {promotion.pickupLocation}.</dd>
            </div>
            <div>
              <dt>Horario de retiro</dt>
              <dd>De {promotion.pickupStart} a {promotion.pickupEnd} hrs.</dd>
            </div>
            <div>
              <dt>Reserva anticipada</dt>
              <dd>
                Reserva con un día de anticipación por mensaje en Instagram.
              </dd>
            </div>
            <div>
              <dt>Abono para reservar</dt>
              <dd>{formatPrice(promotion.deposit)} CLP.</dd>
            </div>
          </dl>
          <div className="promotion-actions">
            {instagram && (
              <a
                className="promotion-link"
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="instagram" />
                <span>Reservar por Instagram ({instagram.handle})</span>
                <Icon name="arrow" />
              </a>
            )}
            <a className="promotion-link" href="#visitanos">
              Ver punto de retiro <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

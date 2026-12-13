import { DrinkIllustration } from "@/components/atoms/DrinkIllustration";
import { Icon } from "@/components/atoms/Icon";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="tiny-star">✳</span> MOTE CON HUESILLO · SANTIAGO
        </p>
        <h1 id="hero-title">
          Una pausa.
          <br />
          Un mote.
          <br />
          <em>Qué rico.</em>
        </h1>
        <p className="hero-description">
          Hay sabores que se sienten como en casa.
          <br className="desktop-break" /> Disfruta el clásico mote con huesillo
          <br className="desktop-break" /> donde la Tia Nena.
        </p>
        <a className="button button-primary" href="#sabores">
          Encuentra tu tamaño <Icon name="arrow" />
        </a>
        <p className="hero-location">
          <Icon name="pin" /> Nos vemos en Plaza Arica, cerca de Maipú
        </p>
      </div>
      <div className="hero-art">
        <div className="hero-orbit" />
        <div className="hero-sun">
          <Icon name="sun" />
        </div>
        <span className="art-note">
          Un poquito de Chile
          <br />
          en cada vaso.
        </span>
        <DrinkIllustration className="hero-drink" />
        <div className="round-seal">
          <span>MOTE + HUESILLO</span>
          <Icon name="sun" />
          <span>EL CLÁSICO CHILENO</span>
        </div>
        <span className="art-caption">DULCE PAUSA, GRAN TRADICIÓN.</span>
      </div>
    </section>
  );
}

import { Brand } from "@/components/molecules/Brand";
import { Icon } from "@/components/atoms/Icon";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <Brand />
        <p>
          Lo simple sabe mejor.
          <br />
          <span>Y con mote, mucho mejor.</span>
        </p>
        <a href="#inicio" className="back-top">
          Volver arriba <Icon name="arrow" />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>Mote Donde La Tia Nena</span>
        <span>Plaza Arica · Santiago, Chile</span>
      </div>
    </footer>
  );
}

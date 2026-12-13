import { Icon } from "@/components/atoms/Icon";

export function Brand() {
  return (
    <a
      className="brand"
      href="#inicio"
      aria-label="Mote Donde La Tia Nena, inicio"
    >
      <span className="brand-mark">
        <Icon name="sun" />
      </span>
      <span>
        <strong>Mote</strong>
        <span>DONDE LA TIA NENA</span>
      </span>
    </a>
  );
}

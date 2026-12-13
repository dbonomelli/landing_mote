import Image from "next/image";

export function Brand() {
  return (
    <a
      className="brand"
      href="#inicio"
      aria-label="Mote Donde La Tia Nena, inicio"
    >
      <Image
        className="brand-logo"
        src="/tia-nena-logo.webp"
        alt="Mote con huesillo Donde la Tía Nena"
        width={112}
        height={112}
      />
    </a>
  );
}

import { Header } from "@/components/organisms/Header";
import { Hero } from "@/components/organisms/Hero";
import { Menu } from "@/components/organisms/Menu";
import { Promotions } from "@/components/organisms/Promotions";
import { Visit } from "@/components/organisms/Visit";
import { Footer } from "@/components/organisms/Footer";
import { ContactButton } from "@/components/molecules/ContactButton";
import { Icon } from "@/components/atoms/Icon";
import { getBusinessConfig } from "@/config/business";
import { connection } from "next/server";

export async function LandingPage() {
  // Read runtime environment values, not image-build-time values.
  await connection();
  const business = getBusinessConfig();
  return (
    <div id="inicio">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <div className="tradition-strip" aria-hidden="true">
          <span>MOTE CON HUESILLO</span>
          <Icon name="sun" />
          <span>UN CLÁSICO NUESTRO</span>
          <Icon name="sun" />
          <span>EL GUSTO DE VOLVER</span>
          <Icon name="sun" />
        </div>
        <Menu />
        <Promotions instagram={business.instagram} />
        <Visit business={business} />
      </main>
      <Footer />
      {business.isContactEnabled && (
        <ContactButton instagram={business.instagram} />
      )}
    </div>
  );
}

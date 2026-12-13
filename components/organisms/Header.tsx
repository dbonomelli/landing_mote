import { Brand } from "@/components/molecules/Brand";
import { Icon } from "@/components/atoms/Icon";
import { ThemeSelect } from "@/components/molecules/ThemeSelect";

export function Header() {
  return (
    <>
      <div className="announcement">
        Un clásico chileno, un gustito de barrio.
      </div>
      <header className="header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Navegación principal">
            <a href="#sabores">Nuestros tamaños</a>
            <a href="#promociones">Promociones</a>
            <a className="nav-visit" href="#visitanos">
              Ven a vernos <Icon name="arrow" />
            </a>
          </nav>
          <ThemeSelect />
        </div>
      </header>
    </>
  );
}

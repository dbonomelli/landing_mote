"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/atoms/Icon";

export function ContactButton({
  instagram,
}: {
  instagram: { url: string; handle: string } | null;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);
  if (instagram)
    return (
      <a
        className="contact-float"
        href={instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escríbenos por Instagram (${instagram.handle})`}
      >
        <Icon name="instagram" />
        <span>Escríbenos</span>
        <Icon name="arrow" />
      </a>
    );
  return (
    <aside className="contact-widget" aria-label="Contacto">
      <button
        ref={triggerRef}
        className="contact-float"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "contact-panel" : undefined}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Icon name="instagram" />
        <span>Escríbenos</span>
        <Icon name="arrow" />
      </button>
      {isOpen && (
        <div className="contact-panel" id="contact-panel">
          <button
            className="close-contact"
            onClick={() => {
              setIsOpen(false);
              triggerRef.current?.focus();
            }}
            aria-label="Cerrar ayuda"
          >
            ×
          </button>
          <div className="contact-panel-content">
            <p className="eyebrow">¡HOLA!</p>
            <h2>¿Nos vemos en la plaza?</h2>
            <p>Pasa a visitarnos de lunes a domingo, de 11:00 a 19:00.</p>
            <a href="#visitanos" onClick={() => setIsOpen(false)}>
              Ver ubicación <Icon name="arrow" />
            </a>
          </div>
        </div>
      )}
    </aside>
  );
}

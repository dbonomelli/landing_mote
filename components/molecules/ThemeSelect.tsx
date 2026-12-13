"use client";

import { useEffect, useState } from "react";
import { normalizeTheme, themeStorageKey, type ThemePreference } from "@/lib/theme";

export function ThemeSelect() {
  const [theme, setTheme] = useState<ThemePreference>("system");

  useEffect(() => {
    setTheme(normalizeTheme(document.documentElement.dataset.theme));
  }, []);

  function changeTheme(value: string) {
    const preference = normalizeTheme(value);
    setTheme(preference);
    if (preference === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = preference;
    }
    try {
      if (preference === "system") localStorage.removeItem(themeStorageKey);
      else localStorage.setItem(themeStorageKey, preference);
    } catch {
      // Theme selection remains usable when browser storage is unavailable.
    }
  }

  return (
    <label className="theme-control">
      <span>Tema</span>
      <select
        aria-label="Tema de color"
        value={theme}
        onChange={(event) => changeTheme(event.target.value)}
      >
        <option value="system">Sistema</option>
        <option value="light">Claro</option>
        <option value="dark">Oscuro</option>
      </select>
    </label>
  );
}

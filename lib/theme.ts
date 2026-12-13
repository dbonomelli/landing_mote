export type ThemePreference = "system" | "light" | "dark";

export const themeStorageKey = "mote-color-theme";

export function normalizeTheme(value: string | null | undefined): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

// Runs before first paint. An absent attribute follows the system via CSS.
// Storage may be blocked; the system theme still works without it or JavaScript.
export const themeInitializationScript = `try{var theme=window.localStorage.getItem("${themeStorageKey}");if(theme==="light"||theme==="dark"){document.documentElement.setAttribute("data-theme",theme);}}catch{}`;

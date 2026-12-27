export const THEMES = {
  blue: "#2f6bff",
  purple: "#9d5ce8",
  green: "#45d68c",
  orange: "#f37021",
  pink: "#ff4d7d",
  lime: "#b5e04a",
} as const;

export type Theme = keyof typeof THEMES;

/** El tema de la portada se decide por la primera etiqueta del artículo. */
const TAG_THEME: Record<string, Theme> = {
  AWS: "blue",
  Cloud: "blue",
  Web: "blue",
  "Gestión de proyectos": "purple",
  Liderazgo: "purple",
  Equipos: "purple",
  DevOps: "green",
  "CI/CD": "green",
  Git: "green",
  Pruebas: "green",
  "Inteligencia Artificial": "orange",
  Gobernanza: "pink",
  Cultura: "pink",
  Serverless: "lime",
  Arquitectura: "lime",
};

export function themeFor(tag = ""): Theme {
  return TAG_THEME[tag] ?? "blue";
}

export function artFor(tag?: string): string {
  return `/images/covers/art/${themeFor(tag)}.jpg`;
}

/** Título corto para la portada: "Tema: subtítulo" se reduce a una sola de las partes. */
export function shortTitle(title: string): string {
  const series = "Gestión de proyectos: ";
  const text = title.startsWith(series) ? title.slice(series.length) : title.split(": ")[0];
  return text.charAt(0).toUpperCase() + text.slice(1);
}

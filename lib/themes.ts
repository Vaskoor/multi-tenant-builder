// Theme registry for tenant site rendering: tokens compile to inline CSS
// variables so the [tenant] SiteRenderer stays dependency-free.

export type Theme = {
  id: string;
  name: string;
  fontHeading: string;
  fontBody: string;
  colors: {
    bg: string;
    surface: string;
    text: string;
    accent: string;
    accentText: string;
  };
  radius: "sharp" | "soft" | "round";
};

export const THEMES: Theme[] = [
  {
    id: "durbar",
    name: "Durbar",
    fontHeading: "Georgia, serif",
    fontBody: "system-ui, sans-serif",
    colors: { bg: "#faf6f0", surface: "#ffffff", text: "#2d2a26", accent: "#8b5e34", accentText: "#ffffff" },
    radius: "soft",
  },
  {
    id: "newa",
    name: "Newa Courtyard",
    fontHeading: "'Iowan Old Style', serif",
    fontBody: "system-ui, sans-serif",
    colors: { bg: "#fdf7ee", surface: "#fffdf8", text: "#33261d", accent: "#b34724", accentText: "#fff" },
    radius: "sharp",
  },
  {
    id: "himali",
    name: "Himali",
    fontHeading: "system-ui, sans-serif",
    fontBody: "system-ui, sans-serif",
    colors: { bg: "#f4f7fa", surface: "#ffffff", text: "#1f2d3d", accent: "#2563eb", accentText: "#ffffff" },
    radius: "round",
  },
  {
    id: "momo",
    name: "Momo Night",
    fontHeading: "system-ui, sans-serif",
    fontBody: "system-ui, sans-serif",
    colors: { bg: "#0f172a", surface: "#1e293b", text: "#e2e8f0", accent: "#f59e0b", accentText: "#0f172a" },
    radius: "round",
  },
];

export function themeById(id: string): Theme {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}

export function cssVariables(theme: Theme): Record<string, string> {
  return {
    "--tf-bg": theme.colors.bg,
    "--tf-surface": theme.colors.surface,
    "--tf-text": theme.colors.text,
    "--tf-accent": theme.colors.accent,
    "--tf-accent-text": theme.colors.accentText,
    "--tf-font-heading": theme.fontHeading,
    "--tf-font-body": theme.fontBody,
    "--tf-radius": theme.radius === "sharp" ? "2px" : theme.radius === "soft" ? "8px" : "16px",
  };
}

export function styleAttr(theme: Theme): string {
  return Object.entries(cssVariables(theme))
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
}

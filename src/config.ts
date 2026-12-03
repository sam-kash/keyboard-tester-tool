// Update SITE_URL to the production domain once it's live.
// shortcut: pages.dev used as placeholder, swap before domain goes live
export const SITE_URL = "https://keyboard-tester-78w.pages.dev";

export const LOCALES = [
  { lang: "en", href: `${SITE_URL}/`, label: "English" },
  { lang: "de", href: `${SITE_URL}/de/`, label: "Deutsch" },
  { lang: "fr", href: `${SITE_URL}/fr/`, label: "Français" },
  { lang: "es", href: `${SITE_URL}/es/`, label: "Español" },
  { lang: "ja", href: `${SITE_URL}/ja/`, label: "日本語" },
  { lang: "pt-BR", href: `${SITE_URL}/pt-br/`, label: "Português" },
] as const;

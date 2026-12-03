// Update SITE_URL to the production domain once it's live.
// shortcut: pages.dev used as placeholder, swap before domain goes live
export const SITE_URL = "https://keyboard-tester-78w.pages.dev";

export const LOCALES = [
  { lang: "en", href: `${SITE_URL}/`, label: "English" },
  { lang: "id", href: `${SITE_URL}/id/`, label: "Bahasa Indonesia" },
  { lang: "hi", href: `${SITE_URL}/hi/`, label: "हिन्दी" },
  { lang: "pt-BR", href: `${SITE_URL}/pt-br/`, label: "Português" },
  { lang: "fil", href: `${SITE_URL}/fil/`, label: "Filipino" },
  { lang: "ur", href: `${SITE_URL}/ur/`, label: "اردو" },
] as const;

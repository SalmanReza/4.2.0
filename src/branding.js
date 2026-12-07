/* Author, copyright and version metadata shown in the interface. */
export const APP_VERSION = '4.2.0';
export const AUTHOR = { en: 'Salman Reza Amit', bn: 'সালমান রেজা অমিত' };
export const COPYRIGHT = {
  en: '© 2026–2027 Salman Reza Amit',
  bn: '© ২০২৬–২০২৭ সালমান রেজা অমিত'
};

export function copyrightText(language = 'en') {
  return language === 'bn' ? COPYRIGHT.bn : COPYRIGHT.en;
}

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
export function versionLabel(language = 'en') {
  const value = `v${APP_VERSION}`;
  return language === 'bn' ? value.replace(/[0-9]/g, d => BN_DIGITS[Number(d)]) : value;
}

/* v2.3.0 logo: a gold crescent and star over fine astrolabe rete rings, inside a brushed-silver ring with degree ticks and a dark enamel face
   (the language of the astrolabe and the clock). The same artwork is src-tauri/icons/icon.svg, public/favicon.svg and the header mark in index.html;
   scripts/gen-logo.mjs regenerates all of them and the Tauri PNG/ICO set from scripts/logo-b.svg. */
/* v4.2.0 mark: a clock (hands at ten past ten) with a small crescent, so the prayer-times logo reads as time.
   Colours follow the active theme. The taskbar icon is src-tauri/icons/icon.svg (same idea, rasterised). */
export const BRAND_MARK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" focusable="false"><circle cx="32" cy="32" r="30" fill="var(--surface,#10161c)" stroke="var(--gold,#e6cf8f)" stroke-width="2.2"/><circle cx="32" cy="32" r="25.2" fill="none" stroke="var(--line,#3d4c5c)" stroke-width="1"/><g stroke="var(--gold,#e6cf8f)" stroke-linecap="round"><path d="M32 8.2v3.6M32 52.2v3.6M8.2 32h3.6M52.2 32h3.6" stroke-width="1.7"/><path d="M14.8 14.8l2.5 2.5M46.7 46.7l2.5 2.5M46.7 17.3l-2.5 2.5M17.3 46.7l-2.5 2.5" stroke-width="1.2" opacity=".75"/></g><path d="M32 33.2 23.4 22.8" stroke="var(--text,#f4efe2)" stroke-width="2.3" stroke-linecap="round"/><path d="M32 33.2 43.6 21.2" stroke="var(--gold,#e6cf8f)" stroke-width="2.1" stroke-linecap="round"/><circle cx="32" cy="33.2" r="2.1" fill="var(--gold,#e6cf8f)"/><path d="M44.6 40.4a5.4 5.4 0 1 0 .2 7.6 4.2 4.2 0 1 1-.2-7.6z" fill="var(--accent,#f3e6bf)"/></svg>';

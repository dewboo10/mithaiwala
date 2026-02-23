/**
 * ============================================================
 *  IMAGE CONFIGURATION  –  Edit this file to add your images
 * ============================================================
 *
 *  HOW TO USE
 *  ----------
 *  1. Drop your image files into  src/assets/images/
 *  2. Import them at the top of this file (examples below)
 *  3. Replace the placeholder strings with your imported variables
 *
 *  PLACEHOLDER BEHAVIOUR
 *  ---------------------
 *  Any value left as an empty string ""  will render a styled
 *  emoji / gradient placeholder so the UI always looks complete.
 *
 *  SUPPORTED FORMATS
 *  -----------------
 *  .jpg  .jpeg  .png  .webp  .avif  .svg
 * ============================================================
 */

// ── Example imports (uncomment & rename as needed) ──────────
// import heroImg        from './images/hero-banner.jpg'
// import aboutShopImg   from './images/about-shop.jpg'
// import mohanthalImg   from './images/mohanthal.jpg'
// import kajuKatliImg   from './images/kaju-katli.jpg'
// ... etc.

// ── HERO SECTION ─────────────────────────────────────────────
export const heroImages = {
  // Full-width background for the hero section.
  // Recommended: 1920×1080 px  |  dark/rich photo of sweets or shop front
  background: '',          // e.g. heroImg
}

// ── ABOUT PAGE ───────────────────────────────────────────────
export const aboutImages = {
  // Main portrait / shop photo shown on the About page
  // Recommended: 800×1000 px  |  portrait orientation
  shopPortrait: '',        // e.g. aboutShopImg

  // Optional: small team / founder photo shown in the story section
  founderPhoto: '',        // e.g. founderImg
}

// ── MENU ITEMS ───────────────────────────────────────────────
// Keys match the `id` field in  src/data/menuData.js
// Recommended size: 400×300 px  |  square or landscape
export const menuItemImages = {
  mohanthal:      '',      // e.g. mohanthalImg
  kaju_katli:     '',
  adadiya_pak:    '',
  basundi:        '',
  sutar_feni:     '',
  shrikhand:      '',
  chocolate_barfi:'',
  gulkand_barfi:  '',
  kala_jamun:     '',
  motichur_ladoo: '',
  besan_ladoo:    '',
  nariyal_ladoo:  '',
  gajar_halwa:    '',
  moong_dal_halwa:'',
  atte_ka_halwa:  '',
  ghevar:         '',
  puran_poli:     '',
  gift_standard:  '',
  gift_diwali:    '',
  gift_corporate: '',
}

// ── HOME – FEATURED SPECIALS ──────────────────────────────────
// Three hero cards on the home page
export const featuredImages = {
  card1: '',               // e.g. mohanthalImg
  card2: '',               // e.g. kajuKatliImg
  card3: '',               // e.g. adadiyaImg
}

// ── GALLERY / BANNER ─────────────────────────────────────────
// Optional decorative images used in strip / banner sections
export const bannerImages = {
  festivalBanner: '',      // Wide banner for Diwali / festival section
  shopInterior:   '',      // Used in contact page
}

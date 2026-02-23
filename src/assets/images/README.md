# 📁 src/assets/images/

Drop your image files in this folder.

## Recommended images to add

| Filename (suggested)       | Used for                            | Recommended size |
|----------------------------|--------------------------------------|-----------------|
| `hero-banner.jpg`          | Hero section background              | 1920 × 1080 px  |
| `about-shop.jpg`           | About page – main portrait           | 800 × 1000 px   |
| `founder.jpg`              | About page – founder photo           | 400 × 400 px    |
| `festival-banner.jpg`      | Diwali / festival banner             | 1920 × 600 px   |
| `shop-interior.jpg`        | Contact page                         | 900 × 600 px    |
| `mohanthal.jpg`            | Menu item                            | 600 × 450 px    |
| `kaju-katli.jpg`           | Menu item                            | 600 × 450 px    |
| `adadiya-pak.jpg`          | Menu item                            | 600 × 450 px    |
| `basundi.jpg`              | Menu item                            | 600 × 450 px    |
| `shrikhand.jpg`            | Menu item                            | 600 × 450 px    |
| `motichur-ladoo.jpg`       | Menu item                            | 600 × 450 px    |
| `gajar-halwa.jpg`          | Menu item                            | 600 × 450 px    |
| `ghevar.jpg`               | Menu item                            | 600 × 450 px    |
| `gift-box.jpg`             | Gift boxes                           | 600 × 450 px    |
| *(add more as needed)*     |                                      |                 |

## How to wire images up

1. Open **`src/data/images.js`**
2. Uncomment / add your import at the top:
   ```js
   import heroImg from './images/hero-banner.jpg'
   ```
3. Assign it to the matching export key:
   ```js
   export const heroImages = {
     background: heroImg,   // ← was ''
   }
   ```
4. Save — Vite hot-reloads instantly.

## Supported formats
`.jpg` · `.jpeg` · `.png` · `.webp` · `.avif` · `.svg`

## No image yet?
Leave the value as `''` and the UI shows a styled emoji placeholder
so the design always looks complete while you gather photos.

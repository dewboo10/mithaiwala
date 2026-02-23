# 🍯 Shree Laxmi Mithaiwala – Website

A production-ready React + Tailwind CSS website for an authentic Gujarati sweets shop.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
mithaiwala/
├── index.html                     # HTML entry point
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind theme (colours, fonts)
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx                   # React entry point
    ├── App.jsx                    # Router + layout shell
    ├── index.css                  # Global styles + Tailwind directives
    │
    ├── assets/
    │   └── images/
    │       └── README.md          # ← Instructions for adding your photos
    │
    ├── data/
    │   ├── images.js              # ← EDIT THIS to plug in your images
    │   └── menuData.js            # ← EDIT THIS to update menu items
    │
    ├── components/
    │   ├── Navbar.jsx             # Sticky navbar with mobile menu
    │   ├── Footer.jsx             # Footer with links & socials
    │   ├── ImageBox.jsx           # Smart image/placeholder component
    │   └── OrnamentDivider.jsx    # Decorative gold divider
    │
    └── pages/
        ├── Home.jsx               # Landing page
        ├── Menu.jsx               # Filterable sweet menu
        ├── About.jsx              # Brand story + timeline
        └── Contact.jsx            # Contact form + info
```

---

## 🖼️ Adding Your Images

1. **Drop your photos** into `src/assets/images/`
2. **Open `src/data/images.js`** and follow the instructions inside
3. Import your file and assign it to the matching key

See `src/assets/images/README.md` for a full table of suggested filenames & sizes.

---

## 🍮 Editing Menu Items

Open **`src/data/menuData.js`** — every sweet listing is here.
Add, remove, or edit entries. Each item has:

- `name` / `nameGuj` – English and Gujarati name
- `category` – used by filter buttons (`gujarati`, `mithai`, `ladoo`, `halwa`, `seasonal`, `gifts`)
- `desc` – description shown on the card
- `price` / `unit` – e.g. `"₹480"` / `"per 500g"`
- `tags` – array of: `veg`, `bestseller`, `premium`, `seasonal`, `festive`, `guj`, `corporate`
- `emoji` – fallback shown when no image is set

---

## 🎨 Theme Customisation

Edit **`tailwind.config.js`** → `theme.extend.colors` to change the colour palette:

```js
colors: {
  saffron:    '#E8821A',  // primary CTA colour
  gold:       '#C8960A',  // accents, borders
  'dark-brown': '#2C1810',// backgrounds
  cream:      '#FFF8EC',  // page background
  rose:       '#C0392B',  // gradient end
}
```

---

## 📦 Build for Production

```bash
npm run build
# Output → dist/
```

---

## 🛠️ Tech Stack

| Tool            | Version |
|-----------------|---------|
| React           | 18      |
| React Router    | 6       |
| Tailwind CSS    | 3       |
| Vite            | 5       |

---

Made with 🍯 & Pure Ghee in Gujarat

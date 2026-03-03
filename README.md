# Verona High School Mutundwe

A modern, multi-page, premium website built for Verona High School Mutundwe (Wakiso District, Uganda). The project features a refined presentation of the school's O-Level and A-Level programs, student life, leadership structure, and campus facilities.

## 🎨 Design System & Theme
The design is built completely from scratch using vanilla CSS and JavaScript, avoiding heavy framework dependencies for maximum performance and a bespoke feel.

* **Colors**: Derived directly from the school uniform:
  * **Olive Green** (`#556B2F`) — Maturity, environment, growth
  * **Vibrant Orange** (`#F05A28`) — Energy, foundation, school badger
  * **Cream/Off-White** (`#F5F1E6`) — Cleanliness, academic tradition
  * **Charcoal** (`#1C1C1C`) — Structure, deep contrast
* **Typography**:
  * Headings: **Cormorant Garamond** (Elegant, classic academic feel)
  * Body: **Inter** (Modern, clean, highly readable)

## 🚀 Features & Pages
1. **Home (`index.html`)**
   Parallax hero banner, animated stat strip, "Why Verona" feature cards, interactive gallery teaser, and Kingdom recognition section.
2. **About Us (`about.html`)**
   The Verona story, interactive history timeline, executive staff profiles, and facility grid.
3. **Academics (`academics.html`)**
   O-Level and A-Level breakdowns, library section, national exam details (Centre U3804), and assembly importance.
4. **Student Life (`student-life.html`)**
   Extracurriculars, Mentorship & Development Day (MDD), and a dynamic sports section.
5. **Gallery (`gallery.html`)**
   A masonry-style gallery featuring all 26 official school images with category filters (Academic, Sports, Events, Campus, Community) and a touch-friendly image lightbox.
6. **Admissions (`admissions.html`)**
   The 4-step enrollment journey and a functional email submission form.
7. **Contact (`contact.html`)**
   Contact details, operating hours, and an embedded Google Maps pointing to the true Mutundwe (Kisigula) location.

## ✨ Technical Highlights
- **Float-In Scroll Animations**: Custom `data-reveal` observer system in `main.js` that orchestrates smooth stagger animations as elements enter the viewport.
- **Dynamic Counters**: Stat numbers that automatically count up from zero when scrolled into view.
- **Seamless Ticker Tape**: A pure CSS/JS infinitely looping news ticker.
- **Custom Lightbox**: Zero-dependency image lightbox with keyboard (ESC/Arrows) and touch swipe support.
- **Fully Responsive**: Carefully tuned breakpoints ensuring a premium experience on smart TVs, laptops, tablets, and phones.

## 📁 File Structure
```text
verona-high-school/
├── css/
│   ├── style.css        # Global variables, typography, buttons, navbar, footer
│   ├── home.css         # Homepage specific layouts (hero, stats, etc.)
│   ├── pages.css        # Layouts for all sub-pages (timelines, forms, grids)
│   └── animations.css   # Keyframes for floats, parallax, glowing lines, ticker
├── js/
│   ├── main.js          # Core logic (scroll observers, mobile menu, counters)
│   └── lightbox.js      # Gallery lightbox engine
├── images/              # 26 high-resolution campus photos
└── *.html               # The 7 core pages
```

## 🛠️ How to View Locally
Simply clone or download the repository, and open `index.html` in any modern web browser. No build steps or local servers are strictly required!

---
*Built with precision for Verona High School.*

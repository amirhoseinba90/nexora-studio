# Nexora Studio

A responsive, RTL-ready corporate and digital product showcase website built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**—with zero framework or build-tool dependencies.

**Live Demo:** [https://amirhoseinba90.github.io/nexora-studio](https://amirhoseinba90.github.io/nexora-studio)

---

## ✨ Key Features & Sections

* **Sticky Header & Mobile Navigation:** Includes a top scroll-progress indicator and active section highlighting while scrolling.
* **Light & Dark Mode:** Instant theme switching persisted in `localStorage`, with fallback support for system color preferences.
* **Hero Section:** Features value proposition messaging, primary CTAs, custom `SVG` artwork, and animated key metrics.
* **Services & About:** Showcases core product engineering and UI/UX offerings alongside delivery principles.
* **Interactive Case Studies:** Filter projects by category and inspect detailed highlights inside an accessible modal dialog.
* **Process & FAQ:** Highlights a four-step execution workflow and an expandable accordion for common questions.
* **Contact Form:** Client-side validation for name, email, and project details with instant status feedback.

---

## 📁 Project Structure

```text
nexora-studio-v2/
├── index.html                  # Main page markup and sections
├── css/
│   └── styles.css              # Design tokens, dark theme, animations, and responsive layout
├── js/
│   └── main.js                 # Theme toggle, navigation, filtering, modal, accordion, and form logic
├── assets/
│   └── images/
│       ├── hero-architecture.svg
│       ├── about-culture.svg
│       ├── case-fintech.svg
│       ├── case-commerce.svg
│       └── case-health.svg
└── README.md

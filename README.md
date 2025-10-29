# 👗 Lucia Clothing Store – Web Project

**Lucia Clothing** is a modern, responsive online clothing store designed with **HTML**, **CSS**, and **JavaScript**. This e-commerce project supports cart, wishlist, dynamic products, profile management, and invoice generation using a structured and scalable codebase.

---

## 📁 Project Folder Structure
/clothing-store/
│
├── index.html
├── about.html
├── shop.html
├── contact.html
├── product.html
├── cart.html
├── wishlist.html
├── profile.html
├── checkout.html
├── invoice.html
│
├── css/
│ ├── style.css ← Main CSS file with @import rules
│ ├── responsive.css ← Responsive design rules
│ └── components/ ← Component-specific CSS
│ ├── navbar.css
│ ├── footer.css
│ ├── card.css
│ └── cart.css
│
├── js/
│ ├── main.js ← Site-wide JS
│ ├── cart.js
│ ├── wishlist.js
│ ├── product.js
│ ├── checkout.js
│ ├── invoice.js
│ ├── auth.js ← Handles login/profile logic
│ ├── about.js ← JS for About page
│ ├── contact.js ← JS for Contact page
│ └── profile.js ← JS for Profile page
│
├── images/
│ ├── logo.png
│ ├── banner1.jpg
│ ├── products/ ← Product images
│ └── icons/ ← Cart, heart, etc.
│
├── data/
│ └── products.json ← External product data
│
├── fonts/ ← Optional: add custom fonts here
│
└── assets/
└── README.md ← Project overview

yaml
Copy code

---

## 🛍️ Features

- ✅ Fully responsive design
- ✅ Product grid loaded from `products.json`
- ✅ Add to Cart / Wishlist functionality
- ✅ Profile & Order History pages
- ✅ Dynamic Checkout and Invoice
- ✅ Modular JavaScript files
- ✅ Organized CSS with components
- ✅ Clean UI and structured codebase

---

## 🔧 Technologies Used

- HTML5
- CSS3 (Component-based with @import)
- JavaScript (Vanilla)
- JSON (for product data)

---

## 💡 How to Run the Project

1. Download or clone the repository.
2. Open `index.html` in your browser.
3. For dynamic JSON (`products.json`) loading, use a local server:

```bash
npx serve
# OR use Live Server extension in VS Code


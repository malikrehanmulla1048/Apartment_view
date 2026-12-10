# 🏢 Apartment View

A modern web application for browsing, viewing, and managing apartment listings, built with **React**, **Vite**, and **Supabase**.

---

## ✨ Features

* **Interactive Apartment Browsing:** Clean, responsive interface to explore available apartments, floor plans, and unit details.
* **Backend & Database Integration:** Powered by [Supabase](https://supabase.com/) for real-time data storage, authentication, and querying.
* **Fast Development & Build:** Bundled with [Vite](https://vitejs.dev/) for instant Hot Module Replacement (HMR) and optimized production builds.
* **Code Quality:** Configured with [Oxlint](https://oxc.rs/) for fast linting and clean code maintenance.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React, HTML5, CSS3, JavaScript |
| **Build Tool** | Vite (`vite.config.js`) |
| **Database & Auth** | Supabase (`supabase-setup.sql`) |
| **Linting** | Oxlint (`.oxlintrc.json`) |

---

## 📂 Project Structure

```text
Apartment_view/
├── public/              # Static assets
├── src/                 # Application source code (components, pages, styles)
├── index.html           # Entry HTML template
├── package.json         # Project dependencies and scripts
├── supabase-setup.sql   # SQL schema and setup queries for Supabase
├── vite.config.js       # Vite configuration
└── .oxlintrc.json        # Oxlint configuration

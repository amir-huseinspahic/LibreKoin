# 🪙 LibreKoin

**LibreKoin** is a lightweight, privacy-focused personal expense tracker built for speed, clean UX, and seamless localization. It features real-time financial tracking, budget analytics, read-only archived periods, and dynamic multi-currency and multi-language support.

Built with a modern decoupled architecture: a **Symfony PHP backend** serving as the foundation, paired with a dedicated **Vue 3 + Vite SPA** in the `/frontend` directory.

---

## ✨ Features

* 📊 **Financial Statistics & Analytics:** View monthly totals, remaining budget, and dynamic surplus/deficit indicators.
* 🗓️ **Daily Expense Logs:** Easily add, edit, and view expenses broken down by day, sorted chronologically with instant visual feedback.
* 🔒 **Archived Month Protection:** Keep historical data safe with read-only locks on past months, alongside a toggle for retroactive editing in settings.
* 💱 **Multi-Currency Support:** Native support for various currencies including **BAM**, **EUR**, **USD**, **GBP**, **CHF**, **RSD**, **CAD**, **AUD**, and **SAR**.
* 🌍 **Full Localization (i18n):** Multi-language UI supporting **English** and **Bosnian (`bs`)** out of the box with safe HTML slot interpolation.
* 🎨 **Theme Engine:** Clean light, dark, and system-matched auto modes.
* ⚙️ **Customizable Preferences:** Configurable primary currency, monthly budget, regional time, and date display formats.
* 🛡️ **Safe Modal Workflows:** Deletion confirmation dialogs that protect user input against XSS vulnerabilities.

---

## 🛠️ Tech Stack

### Backend
* **Framework:** [Symfony](https://symfony.com/) (PHP 8+)
* **Web Server:** nginx

### Frontend
* **Framework:** [Vue 3](https://vuejs.org/) (Composition API with `<script setup>`)
* **Build Tool & Bundler:** [Vite](https://vitejs.dev/) with [Rolldown](https://rolldown.rs/)
* **State Management:** [Pinia](https://pinia.vuejs.org/)
* **Styling & UI:** [Tailwind CSS](https://tailwindcss.com/) & [Shadcn Vue](https://www.shadcn-vue.com/) (built on [Radix Vue](https://www.radix-vue.com/))
* **Internationalization:** [i18n](https://www.i18next.com/)
* **Type System:** TypeScript

---

## 🏗️ Architecture & Deployment

The repository is organized with a separated frontend directory structure. The Vue 3 application lives inside `/frontend`, and Vite compiles production static assets directly into Symfony's public directory (`../public/build`).

### Directory Layout
```text
librekoin/
├── config/             # Symfony configuration files
├── docker/             # Docker Files
├── public/             # Symfony public root
│   └── build/          # Compiled Vite assets (JS, CSS, fonts)
├── src/                # Symfony PHP controllers, entities, and API logic
├── frontend/           # Vue 3 SPA application root
│   ├── src/            # Components, Pinia stores, locales, App.vue
│   ├── vite.config.ts  # Vite & code-splitting configuration
│   └── package.json
└── composer.json
```

---

## 🚀 Getting Started

### Prerequisites
* PHP 8.2+ & Composer
* Node.js (v18+) & `npm`
* Docker & Docker Compose

### Development Setup

#### 1. Environment & Permissions Setup (Linux / macOS ONLY)
To prevent file permission issues between host and container volumes, ensure your User ID (`UID`) and Group ID (`GID`) match:
* Ensure that your `~/.bashrc` (or `~/.zshrc`) exports your `UID` and `GID`:
  ```bash
  export UID=$(id -u)
  export GID=$(id -g)
  ```
* Edit `Dockerfile` and set your `UID` and `GID`.
* If required, set `UID` and `GID` in your `.env.local` file as well.

#### 2. Install Backend Dependencies
Run Composer from the project root:
```bash
composer install
```

#### 3. Start Docker Services
Build and start the application containers:
```bash
docker compose up --build
```

#### 4. Frontend Setup
Frontend should be up and ready when Docker is finished.

---

## 📦 Production Build

To compile and optimize the Vue frontend for production deployment:

```bash
cd frontend
npm run build
```

### Build Highlights
* **Target Output:** Builds directly into `../public/build` for seamless Symfony asset serving.
* **Automated Code Splitting:** Heavy vendor libraries (`node_modules`) are automatically chunked into a separate `vendor.js` asset to keep the main bundle lightweight under 100 kB.
* **Directory Cleaning:** `emptyOutDir: true` wipes outdated build assets prior to compilation.

---

## 🗺️ Product Roadmap

### ~~🎯 Phase 1: v1.0 Stable Release~~
- [x] Core daily expense CRUD operations (Add, Edit, Delete, View).
- [x] Multi-currency support (BAM, EUR, USD, CHF, etc.).
- [x] Full i18n localization engine (English & Bosnian).
- [x] Read-only archived month locks with toggle override.
- [x] Production build optimization & vendor code-splitting.
- [x] Responsive UI refinements and accessibility audit.

### 🔐 Phase 2: Authentication & Multi-User Support
- [ ] **Symfony Security & JWT Auth:** Secure API authentication layer.
- [ ] **User Accounts:** Registration, login, and profile management.
- [ ] **Cloud Sync:** Sync local expenses to user database accounts seamlessly across devices.
- [ ] **Data Privacy:** Option to export and delete all personal user records (GDPR compliance).

### 🚀 Phase 3: Smart Features & Automation
- [ ] **Receipt OCR Scanning:** Snap a photo of a store receipt to auto-extract date, total amount, and vendor.
- [ ] **Recurring Expenses:** Automated scheduling for monthly bills, rent, and subscriptions.
- [ ] **Advanced Categorization:** Custom categories, tags, and quick search/filtering.
- [ ] **Reports & Exporting:** Export monthly financial stats to CSV, JSON, or PDF summaries.
- [ ] **Budget Goal Tracking:** Visual progress bars for monthly savings targets.

---

## 📄 License

Distributed under the **GNU General Public License v3.0 (GPL-3.0)**. See `LICENSE` for more information.

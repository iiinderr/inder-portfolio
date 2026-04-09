# 🚀 Inder Portfolio

A modern, production-ready **personal portfolio website** built with **React, TypeScript, and Vite**, showcasing backend-focused expertise, projects, and a fully functional contact system.

---

## 🌐 Live Demo

👉  https://iiinderr.github.io/inder-portfolio/

---

## 📌 About the Project

This is a **high-performance single-page portfolio** designed to highlight:

* Backend development skills
* Real-world projects
* Resume & contact accessibility
* Clean UI/UX with modern design principles

All dynamic content is centralized, making updates fast and scalable.

---

## 🛠️ Tech Stack

| Category      | Technology           |
| ------------- | -------------------- |
| Frontend      | React 18, TypeScript |
| Build Tool    | Vite                 |
| Styling       | Tailwind CSS         |
| UI Components | shadcn/ui, Radix UI  |
| Routing       | React Router         |
| Testing       | Vitest, Playwright   |
| Deployment    | GitHub Pages         |

---

## ✨ Features

* ⚡ Fast and optimized (Vite-powered)
* 📱 Fully responsive across devices
* 🌙 Light / Dark mode toggle
* 🧭 Smooth scrolling navigation
* 📂 Resume download support
* 🧠 Centralized content management
* 🔗 GitHub project integration
* 📬 Functional contact form (FormSubmit)
* 💾 Local fallback storage (offline-safe submissions)
* 🚀 GitHub Pages deployment with SPA routing fix

---

## 📁 Project Structure

```
src/
  components/      # Reusable UI components
  lib/
    data.ts        # Portfolio content (single source of truth)
    site.ts        # Deployment helpers
  pages/           # Route-level components
  test/            # Unit tests
public/
  resume.pdf
  assets/images/profile.png
scripts/
  prepare-gh-pages.mjs
```

---

## ⚙️ Getting Started

### Prerequisites

* Node.js (v18 or higher)
* npm

### Installation

```
npm ci
```

### Run Development Server

```
npm run dev
```

### Build for Production

```
npm run build
```

### Preview Build

```
npm run preview
```

---

## 🧪 Testing & Linting

Run tests:

```
npm run test
```

Watch mode:

```
npm run test:watch
```

Lint code:

```
npm run lint
```

---

## 🎨 Customization

To personalize the portfolio:

| File                               | Purpose                                |
| ---------------------------------- | -------------------------------------- |
| `src/lib/data.ts`                  | Update personal info, skills, projects |
| `public/resume.pdf`                | Replace resume                         |
| `public/assets/images/profile.png` | Profile image                          |
| `src/assets/*`                     | Project images                         |

---

## 📬 Contact Form

Powered by **FormSubmit**, no backend required.

### How it works:

* Sends submissions directly to: **[gaggisingh5678@gmail.com](mailto:gaggisingh5678@gmail.com)**
* Stores submissions locally as backup (`localStorage`)
* Ensures no data loss even if email fails

### Local Storage Key:

```
portfolio_feedback_entries
```

### Setup (Important):

1. Deploy the site
2. Submit a test message
3. Confirm activation email from FormSubmit

---

## 🚀 Deployment (GitHub Pages)

### Deploy Command

```
npm run deploy
```

### Deployment Flow

* Builds with correct base path (`/inder-portfolio/`)
* Adds:

  * `404.html` → fixes SPA routing
  * `.nojekyll` → prevents GitHub processing issues
* Publishes via `gh-pages`

### ⚠️ Note

If repo name changes → update base path in:

```
package.json → build:gh-pages
```

---

## 📦 Environment

* Uses `import.meta.env.BASE_URL` for proper asset resolution
* `.env.example` included for future scalability (not required currently)

---

## 🧠 Design Philosophy

* Clean, minimal, and professional UI
* Performance-first approach
* Scalable architecture
* Centralized data management
* Production-ready setup

---

## 🔮 Future Improvements

* Backend-powered contact system (Node/Django)
* Admin dashboard for managing content
* Blog section (Markdown or CMS)
* Analytics integration
* SEO optimization

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

---

## 📄 License

This project is open-source and available under the **MIT License**.

---

## 👨‍💻 Author

**Inder Pal Singh**
Backend Developer | JavaScript | Python | Django

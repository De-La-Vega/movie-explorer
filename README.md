# 🎬 Movie Explorer

A modern React + Next.js 15 application to explore movies using a public IMDb-like API.

---

## 🚀 Features & Tech Stack

| Category               | Description                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| 🔍 **Search & Browse** | Search movies by title and browse details including year, actors, poster, and more                     |
| ⚡ **Data Layer**       | Data fetching and caching with **Redux Toolkit + RTK Query**                                           |
| 🎨 **UI / UX**         | Responsive interface built with **TailwindCSS** and **shadcn/ui**                                      |
| 🧱 **Type Safety**     | Fully typed with **TypeScript** and validated via **Zod**                                              |
| 🧪 **Testing**         | Unit-tested with **Vitest** and **React Testing Library**                                              |
| 🔧 **Code Quality**    | Managed with **ESLint**, **Prettier**, and **Husky** pre-commit hooks                                  |
| 💡 **Framework**       | Powered by **Next.js 15 (App Router)**                                                                 |
| ☁️ **Deployment**      | Hosted on **Vercel**                                                                                   |
| 🛠️ **CI/CD**          | Automated checks via **GitHub Actions** (lint → test → build)                                          |
| 🌐 **Open API**        | Movie data fetched from **[https://imdb.iamidiotareyoutoo.com/](https://imdb.iamidiotareyoutoo.com/)** |

---

## 🧠 How it works

* User enters a movie title in the search bar
* Client calls the public API via **RTK Query**
* Movie list is cached and rendered with Tailwind UI
* Clicking a movie navigates to a details page
* Errors, loading states, and empty results are handled gracefully

---

## 🧪 Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deploy

1. Push your repo to GitHub
2. Go to vercel.com → import repo
3. Automatic build and deployment will start

---

## 🧾 License

MIT License
Copyright (c) 2025 Vitaliy Kirenkov
# Portfolio

Personal portfolio built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Edit your content

All content lives in `src/data/`, so you don't need to touch any components:

| File | What's in it |
| --- | --- |
| `src/data/site.ts` | Name, initials, email, social links, photo, CV, domain |
| `src/data/profile.ts` | Experience, leadership, awards, education, skills |
| `src/data/projects.ts` | Case studies (each one becomes `/projects/<slug>`) |

- **Photo:** save it as `public/profile.jpg` and set `avatar: "/profile.jpg"` in `site.ts`.
- **CV:** save it as `public/cv.pdf` and set `cv: "/cv.pdf"`.
- **Project links:** add `links: { live: "https://...", repo: "https://github.com/..." }` to a project.
- **Dates:** add `period: "2022 – 2023"` to experience entries, and `year` to projects.

## Deploy (free) on Vercel

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new, import the repo and click **Deploy**.
3. Update `url` in `src/data/site.ts` to your live domain.

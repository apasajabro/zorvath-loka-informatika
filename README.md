# Zorvath Loka Informatika

English company profile for Android software development and Android game publishing.

## Local preview

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Privacy Policy Center

Add an approved Markdown file to `src/data/policies/<app-slug>.md`. Include `appName`, `description` and an ISO date string, for example `effectiveDate: '2026-01-15'`, in its frontmatter. The resulting page is mounted at `/privacy-center/<app-slug>/` and linked from the center. The list is empty until a policy is added.

Proposed production domain `zorvathloka.my.id`. This repository is a local preview. Confirm the company name, public contact channel and website privacy policy before launch. Set `SITE_URL` to the final HTTPS address to enable canonical URLs and the sitemap.

## Hero artwork

`public/editorial-hero.webp` was generated with the built-in ImageGen tool. Prompt direction: warm editorial imagery of hands testing an Android phone beside a wireframe sketchbook.

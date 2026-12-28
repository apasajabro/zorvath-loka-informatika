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

Proposed production domain `zorvathloka.my.id`. The GitHub Pages preview is at https://apasajabro.github.io/zorvath-loka-informatika/. It asks search engines to skip indexing while company details are pending. Confirm the company name, public contact channel and website privacy policy before launch. GitHub Actions reads the origin and base path from Pages. At launch, disable preview mode in the build workflow to enable indexing and sitemap generation. Use relative links in app policy Markdown to keep links working under the Pages base path.

## Hero artwork

`public/editorial-hero.webp` was generated with the built-in ImageGen tool. Prompt direction: warm editorial imagery of hands testing an Android phone beside a wireframe sketchbook.

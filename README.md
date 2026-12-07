# gilcx-portfolio-next

Modern port of the [gilcx.github.io](https://gilcx.github.io) portfolio site.

## Stack

- **Next.js 16** (App Router, static export via `output: "export"`)
- **TypeScript** — typed content model in `lib/data.ts`, typed route helpers
- **Tailwind CSS v4** — the Nocturne design system lives in `app/globals.css`
  as `@theme` tokens (`bg-paper`, `text-ink`, `border-line`, `font-title`, …)
- **next/font** — Space Grotesk + Inter, self-hosted at build time
- No runtime server required: `next build` emits a fully static `out/` folder

## Project layout

```text
app/
  layout.tsx            # root layout: fonts, metadata
  globals.css           # Tailwind v4 + Nocturne design tokens
  page.tsx              # home page (sidebar shell)
  projects/
    layout.tsx          # case-study shell: header, footer, skip link
    kari-ai/            # one folder per case study
    kvwatch/
    handfluence/
    gil-nas/
    arrow-dynamix/
    game-design-club/
components/
  home/                 # Sidebar, ProjectCard, KvThumb dashboard mock-up
  case/                 # ProjectHeader + CaseHero/Breadcrumb/AwardStrip/ProjectEnd
  shared/               # SkipLink, SiteFooter
lib/
  data.ts               # typed content: site info, projects, experience, education
  ui.ts                 # shared layout constants (WRAP container)
public/
  assets/               # all images/videos (copied from the original site)
```

## Design system

The visual design is a 1:1 port of the original "Nocturne" theme
(deep indigo base, violet accents, amber highlights). Every color and font
from the original CSS custom properties is mapped to a Tailwind theme token
in `app/globals.css`. Page-specific sizing uses Tailwind arbitrary values
(`text-[13px]`, `tracking-[-0.045em]`, …) with the original breakpoints
(760px / 980px / 1050px / 1450px).

## Development

```sh
npm install
npm run dev        # http://localhost:3000
```

## Build & deploy (GitHub Pages)

```sh
npm run build      # emits static site to out/
```

`trailingSlash: true` so `/projects/<slug>/` resolves as a directory on
GitHub Pages. Deploy the contents of `out/` (e.g. with the
`actions/deploy-pages` workflow, or push to a `gh-pages` branch).

## Origin

Ported from the vanilla HTML/CSS site in `../gilcx.github.io`. The original
repository is preserved unchanged; `css/style.css` and `js/main.js` there are
legacy files not used by the live design.
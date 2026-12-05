# Alisa Lamina — portfolio

An editorial archive of creative and technological work. The homepage is a dark typographic room with a physical keychain and a stack of project folders. Each project opens into its own case study.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

The production build is a static App Router site. Set `NEXT_PUBLIC_SITE_URL` to the public origin before building if you want absolute links in the sitemap, robots file and Open Graph metadata. It defaults to `http://localhost:3000`.

## How the files are organised

`raw-assets/` is the untouched source material: photographs, the early portfolio PDF, the Cake & Sip presentation and the two Breathing decks. Nothing in that folder is overwritten by the site.

`references/` holds the visual studies of the reference site. They are not served.

`public/` holds the images the site actually uses, already converted to WebP:

- `public/about/portrait.webp` — the outdoor portrait
- `public/projects/accenture/` — product screens, charts, slides, team photograph
- `public/projects/leaf/` — interface and evaluation figures from the repository
- `public/projects/compliance-radar/` — model figures from the repository
- `public/projects/auction-house/` — architecture and measured charts
- `public/projects/cake-and-sip/` — prototype photograph and selected slides
- `public/projects/tuteme/`, `dgtal/`, `explore-me/` — pages and screens from the 2024 portfolio
- `public/textures/grain.webp` — the paper grain

Originals of the research repositories used to verify the writing are not part of the site. Re-clone them if you need to check a number.

## Update a project

All public copy, links, colours, images and case-study sections live in [`src/data/projects.ts`](src/data/projects.ts). Contact addresses live in [`src/data/site.ts`](src/data/site.ts).

To change a description, edit that project’s `summary`, `intro` or `sections`. The homepage folder, the archive row and the case study all read from the same object.

To add a project:

1. Add an image folder under `public/projects/<slug>/`.
2. Append an object to the `projects` array. Give it the next `number`, a unique `slug`, a `color`, and one or more of `technology`, `design`, `innovation`, `research`.
3. Set `featured: true` only if it should join the homepage stack. Five folders is the intended length.
4. The Works count in the navigation is the length of that array. It currently reads `Works (09)` from the nav component, so update the label in `src/components/chrome/SiteNav.tsx` if the total changes.

## Folder colours

Each project has a `color` field. The homepage folder, the case-study hero and the archive swatch all use it. Text on those surfaces is near-black, so keep the colours light enough to read.

Current colours:

| Project | Colour |
| --- | --- |
| Breathing | `#D8E4EC` |
| LEAF | `#D8E5B8` |
| Compliance Radar | `#FFE52F` |
| The Auction House | `#D6D6D6` |
| Cake & Sip | `#FF91B5` |
| How Opinions Spread | `#DAD5EC` |
| TuteMe | `#B5D8B9` |
| Explore Me | `#F2DFBD` |
| DGTAL | `#C5C9E0` |

## Links

Prototype and source links are the `links` array on each project. A `prototype` link also needs `embedUrl` if the case study should offer an in-page frame. The frame loads only after “Load prototype”.

Email and LinkedIn are blank in `src/data/site.ts`. They stay hidden until `email` is a real address and `linkedin` is an `http` or `https` URL. GitHub is [https://github.com/allisala](https://github.com/allisala).

## What could not be fully captured

- **Breathing prototype** (`sweat-warm-75493187.figma.site`) was opened. The city dashboard and proposal builder were saved. Figures in that prototype are labelled illustrative inside the interface itself.
- **LEAF** interface images are the Figma and Streamlit exports already in the public repository. The live Figma site was not re-photographed for this build.
- **Compliance Radar** and **TuteMe** Figma prototype links are on the case studies. Fresh screenshots of those prototypes were not captured; the pages use the repository charts and the 2024 portfolio boards instead.
- **The Auction House** Figma site is linked. The case study uses the repository’s architecture drawing, lot image and measured charts.
- **Cake & Sip, Explore Me, TuteMe and DGTAL** have no public code repository. They are built from the supplied presentation and the 2024 portfolio.
- The full source PDFs are not offered as downloads. They stay in `raw-assets/`. A few slides were left out on purpose, including any page that looked like private correspondence and the Cake & Sip page that announces a specific partner venue before that name is confirmed.

## Details that still need confirmation

See [CONTENT_REVIEW.md](CONTENT_REVIEW.md). It lists numbers, names and claims that were checked against the repositories and the supplied files, and the places where those sources disagree or where a decision was made not to publish something.

## Deploy

Any host that runs Next.js will do. On Vercel, import the repository, set `NEXT_PUBLIC_SITE_URL` to the production URL, and use the default build command `npm run build`.

The keychain uses WebGL on desktop and a flat canvas on small or low-power screens. The folders, text and links remain available if that canvas fails.

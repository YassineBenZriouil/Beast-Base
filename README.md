<div align="center">

<img src="docs/media/icon.png" alt="Beast Base icon, the ///B claw-scratch mark" width="112" height="112" />

# Beast Base

**A field guide to the animal kingdom.**

Every entry has a catalogue number, a photograph, measurements, range, habitat and IUCN Red List status, set out the same way every time. The live site lists 487 entries.

![React 19](https://img.shields.io/badge/React-19-111111?style=flat-square&logo=react)
![Vite 6](https://img.shields.io/badge/Vite-6-111111?style=flat-square&logo=vite)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-111111?style=flat-square&logo=tailwindcss)
![Firebase Firestore](https://img.shields.io/badge/Firebase-Firestore-111111?style=flat-square&logo=firebase)
![Dark & light themes](https://img.shields.io/badge/themes-dark_%26_light-111111?style=flat-square)
![Hosted on Vercel](https://img.shields.io/badge/hosted_on-Vercel-111111?style=flat-square&logo=vercel)

**[Website](https://ybz-beast-base.vercel.app)** · [Highlights](#highlights) · [Features](#features) · [See it in action](#see-it-in-action) · [Getting started](#getting-started) · [Architecture](#architecture) · [Tech stack](#tech-stack) · [Deploying](#deploying)

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-light.png" />
  <img src="docs/media/hero-dark.png" alt="Beast Base home page: the title, Browse the catalogue and Search buttons, the specimen of the day, and a dome of animal photographs" width="100%" />
</picture>

</div>

<br />

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>A dome of plates</h3>
      The home page opens on a dome of 36 animal photographs you can drag to turn. Click a plate to see its name and open the entry.
    </td>
    <td width="50%" valign="top">
      <h3>One layout for every entry</h3>
      Each animal has the same measurements in the same order, so any two can be compared side by side. Missing figures read "Not recorded".
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Red List status at a glance</h3>
      Conservation status is drawn on the seven-step IUCN scale, from Least concern to Extinct, in steps rather than colour.
    </td>
    <td width="50%" valign="top">
      <h3>Search as you type</h3>
      Find an animal by name, family or habitat. Accents don't matter, so "galapagos" finds "Galápagos".
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <h3>Monochrome field-guide look</h3>
      Black, white and greys from the YBZ Design System, with a dark default and a light theme that switches instantly.
    </td>
  </tr>
</table>

<br />

## Features

### Home
- **Dome gallery hero** built on React Bits' Dome Gallery, loaded in its own chunk after the first paint.
- **Specimen of the day**, picked from the catalogue by date, so it changes at your local midnight.
- **The catalogue, indexed**: counts by conservation status and by diet, each linking to a filtered Discover view.

### Discover
- **The whole catalogue in catalogue order**, loaded 10 entries at a time as you scroll.
- **Filters for diet and conservation status**, kept in the URL (`?diet=`, `?status=`) so a filtered view can be shared.

### Entries
- **Catalogue number and plate**: each animal has a specimen number (No. 001 onwards) and one photograph with its source credited.
- **Measurements**: height, weight, top and average speed, lifespan, gestation and offspring per birth.
- **Natural history**: family, diet, social structure, predators and colour.
- **Range and habitat**, plus previous and next entry links for reading in order.

### Search
- **Name, family or habitat**, ranked: names that start with your query first, then names that contain it, then other fields.
- **250 ms debounce**, with the query kept in `?q=` without filling your history.

### Everywhere
- **Dark and light themes**, stored on the device, applied before the first paint.
- **Photos at display size**: Pexels and Wikimedia images are requested at the width they are shown at, other hosts go through a resizing proxy.
- **Phone layout** with a bottom tab bar below 768 px, a sidebar above it.

<br />

## See it in action

<img src="docs/media/demo.gif" alt="Dragging the dome of photographs, opening Discover, filtering to Endangered, opening the Bengal Tiger entry and going back" width="100%" />

<sub>A short walkthrough: the dome hero, Discover, a status filter, an entry and back. <a href="docs/media/demo.mp4">Watch it as MP4</a>.</sub>

<br />
<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/media/discover-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="docs/media/discover-light.png" />
        <img src="docs/media/discover-dark.png" alt="Discover page with diet and conservation status filters above a grid of endangered animals" width="100%" />
      </picture>
      <br /><b>Discover.</b> The catalogue in order, filtered by diet or status.
    </td>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/media/animal-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="docs/media/animal-light.png" />
        <img src="docs/media/animal-dark.png" alt="The Bengal Tiger entry with its photograph, measurements and the IUCN Red List scale set to Endangered" width="100%" />
      </picture>
      <br /><b>Entry.</b> Plate, measurements and the IUCN Red List scale.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/media/search-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="docs/media/search-light.png" />
        <img src="docs/media/search-dark.png" alt="Search page with tiger typed in and eight matching animals listed below" width="100%" />
      </picture>
      <br /><b>Search.</b> By name, family or habitat, as you type.
    </td>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/media/home-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="docs/media/home-light.png" />
        <img src="docs/media/home-dark.png" alt="Home page index of the catalogue by conservation status and by diet" width="100%" />
      </picture>
      <br /><b>Index.</b> The catalogue counted by status and by diet.
    </td>
  </tr>
</table>

### On a phone

<table>
  <tr>
    <td align="center">
      <img src="docs/media/mobile-dark.png" alt="Beast Base home page on a phone in the dark theme, with the bottom tab bar" width="260" />
    </td>
    <td align="center">
      <img src="docs/media/mobile-light.png" alt="Beast Base home page on a phone in the light theme, with the bottom tab bar" width="260" />
    </td>
  </tr>
</table>

<br />

## Getting started

Or skip all of this and [visit the live site](https://ybz-beast-base.vercel.app).

### Prerequisites

- Node.js 18 or newer (Vite 6) and npm
- A Firebase project with a Firestore collection named `animals`

### Set up

```bash
git clone https://github.com/YassineBenZriouil/Beast-Base.git
cd Beast-Base
npm install
cp .env.example .env
```

Fill in `.env` with your Firebase web app config (Firebase console, Project settings, Your apps):

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

### Run

```bash
npm run dev
```

### Build

```bash
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

### Check

```bash
npm run lint
```

<br />

## Architecture

A single-page React app. All data comes from one Firestore collection, read from the browser; there is no backend of its own and no sign-in.

- **Discover, unfiltered**, pages through Firestore 10 documents at a time, ordered by `id`.
- **Search, filters and the home page** load the whole collection once per session into an in-memory index and work on that. A failed load clears the cache so the next attempt retries.
- **The catalogue count** uses a server-side count query, falling back to loading the collection.
- **The theme** is a `.light` class on `<html>`, stored in `localStorage` under `theme` and applied by a pre-paint script in `index.html` (a `?theme=` query parameter also works).

### Data model

Each document in `animals` is one entry. Fields read by the app:

| Field | Shown as |
| --- | --- |
| `id` | Catalogue number (No. 001) |
| `Animal` | Name |
| `ImgUrl` | Plate photograph |
| `Height (cm)`, `Weight (kg)`, `Top Speed (km/h)`, `Average Speed (km/h)`, `Lifespan (years)`, `Gestation Period (days)`, `Offspring per Birth` | Measurements |
| `Family`, `Diet`, `Social Structure`, `Predators`, `Color` | Natural history |
| `Countries Found`, `Habitat` | Range and habitat |
| `Conservation Status` | IUCN Red List step |

### Routes

| Path | Page |
| --- | --- |
| `/` | Home: dome hero, specimen of the day, catalogue index |
| `/discover` | Catalogue, with `?diet=` and `?status=` filters |
| `/search` | Search, with `?q=` |
| `/animal/:id` | One entry |
| `/about` | Colophon |

### Project structure

```
src/
  App.jsx               shell and routes
  components/
    Home.jsx            cover page, specimen of the day, index
    Discover.jsx        catalogue with diet and status filters
    search.jsx          search page
    About.jsx           colophon
    reactbits/          React Bits Dome Gallery and the home hero around it
    ui/                 entry page, cards, image, data rows, status scale
  data/
    firebase.jsx        Firebase app and Firestore from VITE_FIREBASE_* vars
    fetcher.jsx         paging, single entry, session cache, search, count
  static/               sidebar, tab bar, footer, logo, theme toggle, nav registry
  utility/              catalogue helpers, image sizing, theme, hooks, shared classes
public/                 favicons, app icons, web manifest
vendor/YBZ-Design-System/   vendored design-system CSS and Tailwind preset
scripts/vendor-design-system.sh   refreshes the vendored copy
```

<br />

## Tech stack

- [React](https://react.dev) 19.1 and [React Router](https://reactrouter.com) 7.4
- [Vite](https://vite.dev) 6.2
- [Tailwind CSS](https://tailwindcss.com) 4.0 with the YBZ Design System tokens (vendored, v1.0.0)
- [Firebase](https://firebase.google.com) 11.5 (Cloud Firestore)
- [@use-gesture/react](https://use-gesture.netlify.app) 10.3 for the dome gallery's drag
- [Lucide](https://lucide.dev) icons 0.487
- ESLint 9

<br />

## Deploying

The site is hosted on [Vercel](https://vercel.com) at [ybz-beast-base.vercel.app](https://ybz-beast-base.vercel.app).

1. Import the repo in Vercel. The Vite preset is detected (build `npm run build`, output `dist`).
2. Add the seven `VITE_FIREBASE_*` variables from `.env.example` under Project settings, Environment variables. Vite inlines them at build time, so set them before building and redeploy after changing them.
3. Deploy. `vercel.json` rewrites every path to `index.html`, so deep links like `/animal/42` load.

Firestore security rules must allow public reads of the `animals` collection.

<br />

## Credits

- **[Dome Gallery](https://reactbits.dev/components/dome-gallery)** from React Bits by David Haz (MIT + Commons Clause).
- Photographs mostly from [Wikimedia Commons](https://commons.wikimedia.org) and [Pexels](https://www.pexels.com), credited under each plate.
- Oversized images from other hosts are resized through [wsrv.nl](https://wsrv.nl).
- Conservation categories follow the [IUCN Red List](https://www.iucnredlist.org).

<br />

## License

No open-source license has been chosen. **All rights reserved.** © Yassine Ben Zriouil. You're welcome to read the code; please ask before reusing it.

<br />

## Author

Made by **Yassine Ben Zriouil**: [ybz.vercel.app](https://ybz.vercel.app) · [GitHub @YassineBenZriouil](https://github.com/YassineBenZriouil)

---

<div align="center"><sub>Made with care by <a href="https://ybz.vercel.app">YBZ</a>.</sub></div>

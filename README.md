# فال حافظ | Hafez Fal

A small Persian web app for taking a **Fal-e Hafez** (bibliomancy with the poems of Hafez), made for Yalda night. Make a wish, tap once, and get a ghazal with its interpretation.

## Features

- **One-tap fal:** picks a random ghazal from the collection.
- **Poem and interpretation:** the verses are shown in Nastaliq, followed by a short interpretation.
- **Shareable links:** every fal has its own URL (`/fal/<slug>`), so you can open or send a specific one.
- **Copy to share:** copies a ready-made message (title, first couplet and link) to the clipboard.
- **New fal:** draw again, and the same fal never comes up twice in a row.
- **Custom 404 page** for unknown links.
- **RTL and responsive:** designed for Persian, and works on mobile and desktop.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-icons](https://react-icons.github.io/react-icons/)

## Live Link

https://fale-hafez-app.vercel.app

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm start
```

## Project structure

```
app/
  page.jsx              # Home page
  fal/[slug]/page.jsx   # A single fal
  not-found.jsx         # 404 page
components/
  header.jsx            # Logo and navigation
  fal-actions.jsx       # "New fal" and "Copy" buttons
services/
  fal.js                # getFalBySlug, getRandomSlug
assets/
  index.json            # The fals
```


## Design

The whole app uses three colors: deep red `#540606`, cream `#E9DA9F` and gold `#B7940A`. Headings and poems use a Nastaliq font.
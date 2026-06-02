# Delete Account — Prototype

Interactive prototype for Yahoo account deletion flows, built with the same stack and conventions as [pay-ok](../pay-ok).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for dev/build
- **Yahoo UDS** (`defaultTokensConfig`) for components and tokens
- **Tailwind CSS** with the UDS Tailwind plugin
- **Vercel** for hosting (SPA rewrites)

## Getting Started

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |

## Project Structure

```
delete-account/
├── public/           # Static assets (favicon)
├── src/
│   ├── assets/       # Images, SVGs
│   ├── components/   # Screen and UI components
│   ├── App.tsx       # Root app shell
│   ├── main.tsx      # UDS provider + React mount
│   └── index.css     # Tailwind + global styles
├── index.html
├── tailwind.config.ts
├── vite.config.ts
└── vercel.json
```

Add new screens under `src/components/` and wire them in `App.tsx`.

# Silhou

![Homepage](public/homepage.gif)

A pixel-art password manager where every saved credential lives inside a customizable locker.

---

## Features

- **Locker Wall** — your passwords displayed as a grid of pixel-art lockers, 4 per row, up to 2 rows per page with horizontal scroll
- **Hover to reveal** — hover a locker to see the email, username, password (hidden by default with a reveal toggle), and notes
- **Copy to clipboard** — one-click copy for any credential field
- **Custom lockers** — pick a color, door pattern (plain, stripes, dots), and place pixel-art stickers on each locker
- **Search** — filter lockers by name, email, or username from the bottom bar
- **Create / Edit / Delete** — full CRUD via a centered modal with two tabs: Details and Style
- **Pixel-art design** — Pixelify Sans font, ink border aesthetic, consistent across login, signup, and the locker wall

---

## Tech Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [React Router v7](https://reactrouter.com)
- Cookie-based authentication via a separate backend API

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API URL

Create a `.env` file at the project root:

```env
VITE_API_URL=http://localhost:5000
```

Point this at wherever your backend is running.

### 3. Run the dev server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

---

## Project Structure

```
src/
├── components/
│   └── locker/
│       ├── LockerDoor.tsx      # Pixel-art locker with hover overlay
│       ├── LockerDetail.tsx    # Credential detail panel
│       ├── LockerForm.tsx      # Create/edit form with Details + Style tabs
│       ├── LockerModal.tsx     # Centered modal with backdrop blur
│       ├── StickerArt.tsx      # Pixel-art SVG sticker renderer
│       ├── lockerCss.ts        # All locker wall styles
│       └── lockerMeta.ts       # Color, pattern, sticker types and storage
├── hooks/
│   └── useLockerWall.ts        # API calls and locker wall state
├── pages/
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── LockerWall.tsx
│   └── auth.css
├── services/
│   ├── api.ts
│   ├── auth.ts
│   └── passwords.ts
└── context/
    └── AuthContext.tsx
```

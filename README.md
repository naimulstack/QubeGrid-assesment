# QubeGrid Studio — Theme Customization Interface

A live storefront theme customizer built for the QubeGrid frontend assessment.
Left panel edits the theme, right panel shows the storefront updating instantly.
No backend: all data lives in mock data + `localStorage`.

**Live demo:** https://qubegrid-studio.vercel.app

## Preview

| Desktop editor | Mobile preview |
| --- | --- |
| ![Desktop editor](docs/screenshots/desktop-editor.png) | ![Mobile preview](docs/screenshots/mobile-preview.png) |

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS v4
- lucide-react icons

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run lint     # eslint
npm run build    # production build
npm start        # serve the build
```

## Features

### Customization tabs

| Tab | Options |
| --- | --- |
| General | Store name, primary color, secondary color, font family, quick presets, section order |
| Header | Logo URL/upload, navigation links (add/edit/remove), announcement bar toggle + text |
| Hero | Enable/disable, heading, subheading, background image URL/upload, button text, button URL |
| Products | Enable/disable, section heading, number of products, product picker with search |
| Footer | Description, social links (add/edit/remove), copyright text |

### Live preview

- Every edit is applied straight away — no refresh, no save step.
- Desktop and mobile preview modes with a device frame.
- Disabled sections disappear from the storefront.
- Primary/secondary colors and the font are passed to CSS variables
  (`--primary-color`, `--secondary-color`, `--font-family`) and consumed by
  storefront components, so the whole preview re-themes at once.

### Bonus items implemented

- Undo / redo with history stack (`Ctrl+Z`, `Ctrl+Shift+Z`, `Ctrl+Y`).
- Drag-and-drop (plus arrow buttons) reordering of storefront sections.
- Local image upload with preview; large images are resized/compressed on a
  canvas so they survive a reload and fit inside `localStorage`.
- Hero banner has a crop + zoom modal (3:1). The frame is exactly what the
  banner shows, it can be re-opened anytime from the image preview, and it also
  works with pasted image URLs.
- Smooth transition when switching preview modes.
- Confirmation dialog before resetting the theme, browser warning before
  closing/reloading with unsaved edits, CSS token viewer, JSON export, toast
  feedback.

## Project Structure

```
src/
├── app/
│   ├── page.tsx                  # studio shell: tabs + preview, cart state
│   ├── layout.tsx                # fonts + metadata
│   └── globals.css               # CSS variable defaults
├── components/
│   ├── StudioHeader.tsx          # undo, redo, preview mode, save, export
│   ├── ToastBanner.tsx
│   ├── editor/                   # one component per editor tab
│   │   ├── GeneralSettingsTab.tsx
│   │   ├── HeaderSettingsTab.tsx
│   │   ├── HeroSettingsTab.tsx
│   │   ├── ProductsSettingsTab.tsx
│   │   └── FooterSettingsTab.tsx
│   ├── preview/                  # storefront preview parts
│   │   ├── StorefrontHeader.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── FeaturedProductsGrid.tsx
│   │   ├── StorefrontFooter.tsx
│   │   ├── DeviceFrame.tsx
│   │   ├── QuickViewModal.tsx
│   │   └── CartDrawer.tsx
│   ├── modals/StudioModals.tsx   # reset + CSS token modals
│   └── ui/                       # reusable form pieces
│       ├── ImageUploaderField.tsx
│       ├── ImageCropModal.tsx
│       └── ToggleSwitch.tsx
├── types/theme.ts                # all shared interfaces/types
├── data/mockData.ts              # products, default config, presets, fonts
├── hooks/useThemeHistory.ts      # theme state + undo/redo + localStorage
└── lib/
    ├── utils.ts                  # cn() class merge helper
    └── styles.ts                 # shared input/label classes
```

## State Management

- **`useThemeHistory`** is the single source of truth for the theme.
  It keeps `{ history, index }`, so undo/redo is just moving `index`.
  Each update pushes an immutable copy of `ThemeConfig` (capped at 35 entries),
  which gives undo/redo without any extra library.
- Tabs receive `config` and a single `onUpdate(updater)` callback, so every
  section only patches its own slice of the tree.
- The preview reads the same `config`, which is why edits are instant.
- The saved theme is written to `localStorage` on **Save**; the initial state is
  read lazily from `localStorage` so a reload restores the theme without a
  default-theme flash.
- Cart items are separate local state, also persisted to `localStorage`.
- Primary/secondary colors and the font are applied as CSS variables on the
  storefront wrapper, keeping components theme-agnostic.

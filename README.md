# React Components Practice

A small React + Vite app built around **5 reusable components** with dynamic rendering powered by **props** and **state**.

## Project Structure

```text
src/
├── components/
│   ├── Button.jsx / Button.css
│   ├── Card.jsx / Card.css
│   ├── Footer.jsx / Footer.css
│   ├── Form.jsx / Form.css
│   ├── Header.jsx / Header.css
│   └── index.js
├── data/
│   └── initialData.js
├── App.jsx / App.css
├── index.css
└── main.jsx
```

## Reusable Components

| Component | Key Props | Dynamic Features |
| --- | --- | --- |
| `Header` | `title`, `subtitle`, `logo`, `navItems`, `activeNav`, `onNavChange`, `actions` | Maps navigation items with active states and live count badges, renders action slot (theme toggle), and collapses into a mobile menu. |
| `Footer` | `brandName`, `description`, `links`, `meta`, `year`, `showBackToTop` | Renders clickable nav links, live status metadata (`cards`, `likes`, `theme`), and a smooth back-to-top `Button`. |
| `Card` | `title`, `subtitle`, `description`, `badge`, `badgeTone`, `imageUrl`, `metadata`, `featured`, `footer`, `children`, `onClick` | Conditionally renders optional media, badges, featured highlight styling, key-value metadata, children, and footer actions. |
| `Button` | `children`, `variant`, `size`, `type`, `disabled`, `loading`, `fullWidth`, `leftIcon`, `rightIcon`, `onClick` | Supports 5 variants (`primary`, `secondary`, `outline`, `danger`, `ghost`), 3 sizes (`sm`, `md`, `lg`), icons, and loading spinner state. |
| `Form` | `title`, `description`, `fields`, `initialValues`, `submitLabel`, `resetLabel`, `cancelLabel`, `onSubmit`, `onCancel`, `isSubmitting`, `resetOnSubmit` | Dynamically renders `text`, `email`, `textarea`, `select`, and `checkbox` fields from a schema array with controlled state and live validation. |

## Dynamic State & Props Highlights

- **Card Board**: Add new cards, edit existing cards (syncing `initialValues` into `Form`), filter by category/search/featured status, like cards, toggle featured state, and delete cards.
- **Button Lab**: Toggle `variant`, `size`, `disabled`, `loading`, and `fullWidth` props live with a click counter and generated JSX preview.
- **Feedback Form**: Reuses the exact same `Form` component with a different `fields` schema (`FEEDBACK_FORM_FIELDS`) and renders submitted entries as `Card` components.
- **Theme Switcher**: Toggles light/dark theme via `Header`'s `actions` slot and reflects active theme in `Footer`'s `meta` prop.

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

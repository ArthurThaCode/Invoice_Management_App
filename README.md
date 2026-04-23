# Invoice Management App

This is a frontend application for managing invoices, built as part of the HNG Stage 2 (Frontend) challenge. It closely follows the design provided in the Figma file, offering a premium and responsive user experience.

## 🚀 Setup Instructions

To run this project locally, follow these steps:

1. Make sure you have Node.js installed.
2. Clone this repository.
3. Install the dependencies with `npm install`.
4. Start the development server with `npm run dev`.
5. Open `http://localhost:5173/` in your browser.

To generate a production build, use `npm run build`.

## 🏗️ Architecture Overview

The application is built exclusively with **React** (via Vite) and vanilla CSS, without any heavy component library, to ensure optimal performance and full pixel-perfect control over the design.

- **Context API**: Used for global state management.
  - `InvoiceContext`: Handles invoice CRUD operations, statuses, and synchronization with `LocalStorage`.
  - `ThemeContext`: Manages toggling between light and dark modes, with persistence.
- **Components**:
  - `/UI`: Isolated, reusable components (`Button`, `Input`, `Select`, `Modal`, `StatusBadge`).
  - `/Layout`: Handles the responsive navigation bar (Sidebar on Desktop, top Navbar on Mobile).
  - `/InvoiceForm`: A full-featured form handling dynamic item addition with strict validation.
- **Pages**:
  - `InvoiceList`: The home page with filtering and empty state.
  - `InvoiceDetail`: The full display page, allowing editing, deletion, or marking as paid.

## ⚖️ Technical Trade-offs

- **Vanilla CSS vs Tailwind/SCSS**: Vanilla CSS with CSS Variables (`var(--color-primary)`) was chosen over a solution like Tailwind, in order to keep the source code close to traditional CSS methodology and simplify Dark/Light mode switching directly via a `[data-theme='dark']` attribute on the `:root`.
- **Native Form Handling**: The complex form validation (particularly the dynamic item list) was developed from scratch using custom state, rather than libraries like `React Hook Form` or `Formik`. This keeps dependencies minimal, though it does result in more verbose form code.
- **Generated IDs (UUID)**: To simulate database-like behavior with short IDs in the format `#RT3080`, a UUID-based generator was used with a simplified hashing method, sufficient for a LocalStorage environment.

## ♿ Accessibility Notes

- **Modals & Focus**: The delete modal uses `createPortal` to inject itself at the DOM root. It closes automatically on outside click or via the `Escape` key.
- **HTML Semantics**: Strict use of semantic tags (`<header>`, `<main>`, `<section>`, `<label>`, `<button>`).
- **Contrast**: Badge colors (e.g., pale green for Paid) maintain readable contrast, suited for both dark and light modes.

## ✨ Enhancements Beyond Requirements

1. **CSS Animations & Transitions**: Smooth animations (`0.3s ease`) added to interactions (buttons, custom filter checkboxes, Select menu opening, arrow rotation).
2. **Dynamic Item List**: Full implementation of the dynamic Item List in the form, with real-time calculation of the per-line total and the overall invoice total.
3. **Custom Select**: The browser's native `<select>` element replaced by a styled `Select.jsx` component to perfectly match the premium UI, handling outside clicks (ClickOutside) to close automatically.
4. **Responsive Table**: On the detail page, the full item table transforms into an elegantly stacked card list on mobile to avoid any horizontal scrolling.
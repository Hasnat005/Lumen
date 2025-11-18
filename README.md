# Page Distribution Modal

A pixel-perfect recreation of the checklist modal from the provided Figma exploration. The component is implemented with React, TypeScript, and Vite, and mirrors the spacing, typography, shadows, and interactions from the design reference.

## Highlights

- **Reusable checkbox core:** `src/components/Checkbox.jsx` + `checkbox.css` expose the rounded-square control with pop animation, glow, and indeterminate support.
- **Faithful UI:** Divider spacing, elevation, and typography match the Figma reference.
- **Interactive logic:** Selecting “All pages” cascades to every page, and individual toggles set the checkbox into an indeterminate state.
- **Accessible by default:** Semantic labels, keyboard focus states, and aria wiring keep the component inclusive.

## Tech Stack

- React + TypeScript (Vite)
- Modern CSS with custom properties and gradients
- ESLint configuration provided by Vite for consistent formatting

## Getting Started

```powershell
npm install
npm run dev
```

The development server runs on `http://localhost:5173`. For a production build:

```powershell
npm run build
```

## Project Structure

- `src/components/Checkbox.jsx` / `src/components/Checkbox.ts` – Production-ready checkbox UI plus TypeScript-friendly wrapper.
- `src/examples/PageSelectionExample.tsx` – Demonstrates the checkbox inside the All pages flow.
- `src/App.tsx` – Hosts the artboard shell and renders the example component.
- `src/App.css` – Layout, artboard, and component-level styling tailored to the Figma spec.

## Design Reference

- Original mock: [Figma file](https://www.figma.com/design/dwBFtlKY933OJWWSrGPs5q/Frontend?node-id=0-1)

Feel free to adjust copy or add API hooks depending on interview needs—the component is entirely framework-ready.

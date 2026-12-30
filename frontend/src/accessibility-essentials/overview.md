# Accessibility essentials

- **Night mode switch:** a switch fixed in the top-right corner, visible on every page and during the opening flag screen. It toggles a dark palette and updates `color-scheme`. Files: `AccessibilityControls.tsx`, `AccessibilityProvider.tsx`, `../App.tsx`.
- **Reveal on hover, focus or touch:** the extra controls appear when the switch is hovered, receives keyboard focus, or is tapped on a touch screen. Files: `AccessibilityControls.tsx`.
- **Colour picker and reset:** the Colours button opens background and text colour pickers plus a Reset button. Files: `AccessibilityControls.tsx`, `AccessibilityProvider.tsx`, `contrast.ts`.
- **Contrast warning:** the selected background and text colours are checked against the WCAG AA 4.5:1 minimum; a warning is shown below that threshold. Files: `AccessibilityControls.tsx`, `contrast.ts`.
- **Language switch:** EN | FR buttons with the active language in bold. Files: `AccessibilityControls.tsx`, `translations.ts`.
- **Translated text and labels:** all visible text and `aria-label` values in App, About, the footer and the controls are translated (EN/FR), and `document.documentElement.lang` and `document.title` are updated. Files: `translations.ts`, `AccessibilityProvider.tsx`, `AccessibilityControls.tsx`, `Footer.tsx`, `../App.tsx`, `../About.tsx`, `../main.tsx`.
- **Footer:** fixed footer with "© 2026 Sequoya. All rights reserved." on the left and an empty 40px circle on the right. Files: `Footer.tsx`, `../App.tsx`.
- **Saved choices:** night mode, language and custom colours are persisted to `localStorage` under `accessibility-essentials:*` keys. Files: `AccessibilityProvider.tsx`.

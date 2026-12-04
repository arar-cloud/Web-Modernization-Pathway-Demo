# Web Modernization Pathway Demo

Vite + TypeScript workspace application (`TaskBoard Studio`) built to demonstrate Swayashin's `modern-web@1.0.0` Tier-1 modernization rules across all four pillars (`reliability_ux`, `security_safety`, `modern_platform`, `ui_styling`).

## Seeded Modernization Opportunities
- **Wave 1 (Reliability & Security):**
  - `ime-safe-enter-submit` in `src/components/searchBar.ts`
  - `validate-input-after-interaction` in `src/styles/forms.css`
  - `autofill-sign-in-form` & `autofill-address-form` in `index.html`
  - `secure-external-subresources` CDN stylesheet link in `index.html`
- **Wave 2 (Modern Platform APIs):**
  - `js/replace-children-innerhtml`, `js/replace-children`, `js/create-event` in `src/utils/dom.ts`
  - `js/copying-array-methods`, `js/object-group-by`, `js/structured-clone`, `js/url-search-params` in `src/utils/data.ts`
  - `js/promise-with-resolvers`, `js/abort-signal-timeout`, `js/error-cause`, `js/text-decoder` in `src/utils/network.ts`
- **Wave 3 (UI & Styling Craft):**
  - `dark-mode-toggle` in `src/components/themeToggle.ts`
  - `customize-scrollbar-color-and-thickness`, `icons` in `src/styles/theme.css`
  - `select-menu-interaction/css-select-invalid` in `src/styles/forms.css`

## Local Verification

```bash
npm install
npm run build
npm test
```

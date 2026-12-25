# NutsForConnecting

The NutsForConnecting website and platform.

## Current build

The site uses semantic HTML, CSS and a small amount of JavaScript. It currently includes a responsive homepage and a separate Touch It experience page. It is deliberately dependency-free so the visual direction and messaging can be reviewed before choosing a larger application framework or adding backend services.

### Files
- `index.html` — homepage structure and content
- `touch-it.html` — Touch It experience page and product-discovery introduction
- `styles.css` — shared visual system and responsive layouts
- `script.js` — mobile navigation and current-year footer

## Run locally

Open `index.html` in a browser. The Google Fonts stylesheet requires an internet connection; system sans-serif fallbacks are provided.

## Important implementation notes

- The homepage introduces NutsForConnecting as a broad physical-to-digital solutions business, not a single-product shop.
- Touch It is one discovery route within the wider business, not the definition of the whole venture.
- The Touch It page currently establishes the experience and discovery direction; a verified product catalogue still needs to be populated from the approved product inventory.
- “Know It” and “Touch It” are presented as complementary experience types, not mutually exclusive product categories.
- Contact details have intentionally been left out until the correct business contact channel is confirmed.
- No customer data, authentication, payments, NFC provisioning or backend services are implemented yet.

## Next steps

Review the visual direction and copy, confirm brand/contact details, then decide the production application and hosting architecture before adding platform features.


Touch It catalogue
- The Touch It route is a browseable catalogue prototype with eight concept placeholders drawn from the recorded opportunity inventory and the user's requested necklace and flip-in keychain examples.
- Search and category filters are client-side prototype interactions. Product detail previews are concept-only; no pricing, checkout, stock, fulfilment or production claims are made.
- Product illustrations are authored SVG/CSS placeholders, not photographs of manufactured stock.

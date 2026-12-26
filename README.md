# HOVER storefront and connected-product prototype

HOVER is a physical-products business with connected digital experiences. The public site is organised as an online shop; Touch It and Know It are product-experience collections, not separate businesses or mutually exclusive product types.

## Current storefront
- `index.html` — shop-first homepage, collection routes, searchable/filterable idea shelf and how HOVER works.
- `help.html` — dedicated Help and FAQ destination, also reachable from the shared navigation.
- `touch-it.html` — Touch It collection and product concept previews.
- `know-it.html` — Know It collection introduction.
- `miss-me.html` and `sticker-config.html` — existing If You Miss Me product exploration and configurator prototype.
- `basket.html` — basket entry/empty state.
- `account.html` — account area prototype.
- `my-things.html` — customer product-management prototype.
- `recipient.html`, `order-confirmation.html`, `orders.html` — recipient and order-flow demonstrations.
- `styles.css` — original layout and component foundations.
- `hover-premium.css` — homepage premium visual direction.
- `hover-system.css` — shared HOVER palette, typography, controls, page surfaces and responsive overrides for every secondary page.
- `script.js` — shared navigation and configurator/catalogue interactions.
- `order-flow.js` — local-only demonstration order flow.

## Brand and navigation
- Brand: HOVER.
- Tagline: “A little tap. A lot more.”
- Existing circular two-stroke emblem is retained.
- Warm paper, charcoal and restrained tangerine; Space Grotesk display, DM Sans interface/body and Instrument Serif editorial accents.
- Shared global navigation: Shop, Touch It, Know It, About, Help, Account and Basket.
- My Things lives inside Account; it is not a global navigation destination.

## Important current status
This is a frontend prototype, not a production transactional shop. The product tiles on the homepage are existing concepts and are explicitly labelled in development/future concept. No unapproved prices, stock levels or product specifications have been invented.

The current account, basket and order flows are presentation/prototype screens. Authentication, shared customer database, production basket persistence, payment processing, order creation, media hosting and NFC provisioning are not connected. The local IndexedDB demonstration data must not be represented as cross-device customer data or migrated/deleted without an explicit data review.

Production commerce and connected-product services must be selected and implemented before HOVER accepts real customer orders or personal content.

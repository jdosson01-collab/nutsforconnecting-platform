# HOVER Commerce & Customer Platform Architecture

Status: Proposed implementation baseline
Date: 25 December 2026
Purpose: Replace page-by-page thinking with one coherent commercial and customer platform.

## 1. Product and business model

HOVER is a business that designs and sells physical products and solutions. A digital experience may be included with a physical product, but the digital experience does not replace the product or the sale.

The website must support a real commercial journey: discover a product, understand its specifications, select options, configure the included experience where applicable, add to a basket, pay, receive fulfilment, and then manage the connected product through a customer account.

Touch It and Know It describe the intended product experience:
- Touch It: the physical product opens a hosted online experience.
- Know It: the product provides useful information, potentially including a limited offline-readable payload.
- A product may combine both.

They are not the complete business taxonomy and must not be used to force every product into a mutually exclusive technical category. The catalogue must also support the business's wider product categories/umbrellas. A product can be classified by its commercial category, business umbrella, and Touch It / Know It experience attributes independently.

## 2. Three connected platform areas

### A. Commerce storefront — public discovery and sales

Public pages:
- Home / shop landing page
- Shop all
- Product categories and collections
- Touch It collection
- Know It collection
- Search and filtered results
- Product detail pages
- Product configuration / personalisation
- Basket
- Checkout
- Order confirmation
- About, delivery, returns, FAQs and contact/help

Browsing and product research remain public. Visitors must be able to inspect product information, specifications, available choices, indicative/actual pricing and previews without first creating an account.

The shop must support:
- Search, category navigation, filters and sorting
- Product cards with real product status and price
- Product detail pages with images, description, specifications, what's included, options/variants, availability, delivery information and related products
- Configurable products with validated option dependencies
- Clear separation between physical-product choices and digital-experience choices
- Basket persistence for returning customers
- Quantity, variant and configuration editing in the basket
- Discount/promotion support where commercially required
- Checkout, payment status, order creation and customer communications
- Order status and fulfilment tracking when integrations are available

Do not show invented prices, stock, shipping promises, reviews or availability. Concepts remain labelled as concepts and cannot be represented as purchasable products until approved and commercially configured.

### B. Customer account — relationship, purchases and management

Account is the customer's identity and control area, the single customer destination; all personal product management lives inside Account.

Account entry points:
- Header Account link/icon
- Checkout sign-in/create-account step
- Basket save/restore prompt where needed
- Post-purchase account invitation or activation flow

Customer account sections:
- Overview / dashboard
- My Orders
- Your products
- My Profile and addresses
- Saved basket / saved items (where supported)
- Sharing and permissions
- Security, password and sessions
- Support / help requests

Your products is the account section containing the customer's owned or managed connected products and experiences. Account is the only customer destination and the only sign-in entry point.

Purchaser, owner, administrator, contributor and recipient may be different people. The account model must preserve those roles. A recipient must not be forced to register merely to view an ordinary gift experience. A recipient may later be invited to contribute or accept ownership through a deliberate flow.

### C. Connected product experience — what the tap opens

Each physical product with a digital component has a stable experience address linked to its tag or other access method.

The tap experience:
- Is mobile-first and recipient-facing
- Shows only content and actions appropriate to the visitor's permissions
- Does not expose owner editing or account controls to ordinary recipients
- Must remain available at the same address when the owner updates content
- May have product-specific page structures, content types and presentation themes
- Must support access rules where content is private or restricted

Owners manage the experience from Account > Your products. Editing is not embedded as an accidental public link on the recipient page.

## 3. Primary customer journeys

### Browse and buy
Shop → category/collection → product detail → choose physical options → configure digital experience (if included) → preview → basket → sign in/create account as required → customer details and delivery address → courier quote → payment → order confirmation.

### Delivery, payment and order release

The checkout sequence is deliberately staged:
1. Basket review and confirmation of product configurations and quantities.
2. Customer contact details and a clearly labelled delivery address (not a residential-address question).
3. Courier quote based on the delivery destination, with the fee added to the order total and shown before payment.
4. Payment using the selected South African payment provider.
5. Payment-provider confirmation verified server-side.
6. Only a verified successful payment releases the order to HOVER's production, provisioning and fulfilment workflow.

An order/checkout record may be retained before payment with an explicit status such as `awaiting_payment`. Failed, abandoned or unverified payments must not trigger production, provisioning or dispatch. The basket must persist across refreshes and return visits on the same browser/device; cross-device synchronisation requires the eventual customer account and server-side cart service. A local-browser prototype may retain a checkout draft for demonstration, but it is not a secure production store for personal information.

### Return customer
Shop or Account → sign in → restore basket / view orders / continue configuration / manage their products.

### Gift purchaser and recipient
Purchaser buys and configures the product → HOVER provisions the product and stable tap address → recipient taps and views the experience without needing an account → purchaser/owner can later update it through Account > Your products.

### Information-led product
Customer selects a Know It product → product detail explains what is stored on-tag and what requires a hosted page → selects required options → basket and checkout → owner/admin manages hosted information where applicable. Offline capability must be technically tested and stated accurately per product.

## 4. Global navigation and page consistency

Use one shared site header and footer across all public shop pages and all customer account pages.

Desktop header (current prototype):
- HOVER logo → home
- Home
- Touch It
- Know It
- About
- Help
- Account
- Basket with item count

Mobile header:
- HOVER logo
- Basket icon
- Accessible menu toggle
- The same navigation destinations in the same order

The active destination may be highlighted, but pages must not invent their own navigation menus. Product detail/configurator pages retain the shared global header. Account pages may add a secondary account navigation inside the account area, not replace the global navigation.

Account is the only customer destination. Product ownership, editing and connected-experience management are handled inside Account; there is no separate product-management page. Remove page-specific navigation variations and inconsistent promotional/banner systems. Each page uses the same global structure; page-specific hero copy and calls to action may vary according to the page's job.

## 5. Product information model

A product record must separate:
- Commercial identity: name, slug, description, category, business umbrella, status
- Media: gallery images, diagrams, video where available
- Commercial data: price, tax treatment, SKU, stock/lead time, shipping class
- Physical specification: materials, dimensions, finish, included components, care, compatibility
- Variants/options: size, colour, finish, personalisation, quantities and dependencies
- Digital experience: Touch It / Know It / combination; included experience; content types; themes; storage allowance; privacy; ownership and permissions
- NFC/connection: tag or connection method, encoding/provisioning status, stable destination
- Operations: production method, supplier, quality checks, fulfilment and support policy
- Lifecycle: idea, validation, approved, active, paused, retired

The catalogue must not be hard-coded as unrelated cards in each page. Product listings, filters, detail pages, basket lines and order records should all use the same product data source.

## 6. Core data entities

At minimum, the production platform will need related records for:
- Customer accounts and authentication identities
- Customer profiles and addresses
- Products, SKUs, variants and configurable options
- Carts and cart lines
- Orders, order lines, payments, refunds and fulfilment events
- Product configurations and customer-submitted content
- Connected experiences and stable public identifiers/URLs
- NFC tags / serialised physical units and provisioning records
- Media files and storage accounting
- Owners, administrators, contributors, recipients and invitations
- Support requests, audit events and consent records

A product order line must preserve the exact product/variant/configuration purchased at that time. Later catalogue changes must not silently rewrite an existing customer's order or product entitlement.

## 7. Technical boundaries and implementation rules

The current repository is a static HTML/CSS/JavaScript prototype. Its IndexedDB order flow and sessionStorage email check are local demonstrations, not shared commerce, authentication or customer data services.

Do not present these prototypes as real:
- Login or registration
- Password reset or account security
- Shared baskets
- Payment processing
- Order submission or fulfilment
- Customer-wide product management inside Account
- Online media hosting
- NFC provisioning or stable production URLs

The production architecture must select and verify:
- Commerce/order engine
- Authentication and account service
- Database and data access rules
- Media/object storage and delivery
- Payment provider suitable for South African commerce
- Email/SMS notifications
- Hosting/runtime and deployment configuration
- NFC provisioning and URL resolution
- Backups, monitoring, audit and recovery

Cloudflare is currently part of the hosting/deployment workflow, but repository access alone does not establish which Cloudflare products, databases, storage buckets or bindings are configured. Verify the actual account resources before designing integrations around assumed services.

Security requirements:
- Never store raw passwords.
- Enforce server-side authorisation for every owner/admin/contributor action.
- Do not trust a browser-stored email address or client-side session flag as identity.
- Validate product configurations and prices on the server before checkout.
- Verify payment provider callbacks server-side.
- Keep recipient/public access separate from owner management access.
- Protect uploaded media and private experiences with explicit access rules.
- Keep an audit trail for ownership, permission and content changes.

## 8. Implementation sequence

1. Approve this information architecture and navigation model.
2. Refactor the existing prototype into a consistent storefront shell: shared header/footer, shop landing, collection pages, product cards and product detail structure. Keep concept products visibly non-purchasable until approved.
3. Define the product catalogue schema and configuration rules so Touch It, Know It and other business umbrellas can coexist without duplicating product logic.
4. Select and verify the production commerce, authentication, database, storage and payment architecture before implementing real accounts or checkout.
5. Build the basket and checkout against server-validated product data and real order/payment services.
6. Build customer Account with Orders and Your products as sections.
7. Build the connected experience runtime, owner editor, sharing/permissions and NFC provisioning.
8. Test the complete purchaser, owner, contributor and recipient journeys on mobile and desktop before launch.

## 9. Existing prototype assets to preserve and reassess

- The HOVER brand system and emblem direction
- The product-specific configurator work in sticker-config.html
- The recipient experience templates and preview work
- The existing product/concept descriptions as an opportunity inventory, not as approved live products
- The current mobile navigation work, subject to replacing page-specific navigation with the shared system

Do not delete local IndexedDB demo data or imply it has been migrated. Do not remove existing product ideas merely because they are not part of the first launch.

## 10. Current known limitations

- No production authentication, commerce backend, payment integration, shared customer database, online media hosting or NFC provisioning is implemented.
- Current product cards are concept placeholders and some interactions are preview-only.
- The the former separate product-management page has been retired; its product-management functions belong inside Account.
- The shared navigation is present across the current pages, but page-level link targets still need checking. At inspection, `delivery-details.html` labelled a link "About" while pointing it to `help.html`; this must point to `about.html`.
- This architecture is a proposed implementation document, not the authority for business decisions. Reconcile it against the latest user-confirmed HOVER decisions and current Business Bible in the Library. Do not hard-code an assumed Bible version here; later explicit user decisions take precedence over older document wording.

## 11. Commercial impact of the e-commerce storefront

This section records the comparison between the e-commerce storefront and the existing HOVER business model. It prevents ordinary costs and responsibilities that already existed in the connected-product business from being incorrectly described as new costs caused by e-commerce.

### Existing HOVER costs and functions — not incremental e-commerce costs

The following are already required by HOVER's original model and remain part of the same operating model:

- Domain, website hosting, application runtime, database and media storage: required for customer accounts and hosted product experiences whether or not the public website has a shop.
- Payment processing: required for initial product purchases and for later paid additions, upgrades or extra content/storage.
- Product production, packaging, dispatch and courier delivery: required whenever HOVER sells and supplies a physical product.
- Refunds, returns, replacements and handling damaged/defective goods: part of supplying physical products and customer service.
- Bookkeeping, payment reconciliation, order records and tax administration: part of operating the business and receiving customer payments.
- Customer support, security, backups, privacy controls and the five-year hosting commitment: already required by the connected-product service and its customer data.

These must remain in HOVER's existing product and operating cost calculations. They must not be counted again as a new cost layer merely because the public website now supports a conventional shop journey.

### What the storefront changes technically

The shop makes the existing commercial process visible and transactional online. It requires the platform to connect existing product and customer functions through:

- A public catalogue using the same structured product records as product detail pages and configurations.
- Product options and configuration carried accurately into the basket and order.
- A persistent basket and customer account relationship.
- Server-created orders and verified payment status.
- An order record that connects the purchased physical item to its configuration, production/dispatch work and, where applicable, its connected digital experience.
- Customer access to order history and management of owned products and connected experiences through Account.

These are platform capabilities and integration work. They are not, by themselves, new recurring operating-cost categories. Any chosen third-party platform or provider must be assessed for its actual fee, but no additional subscription or service is assumed until a provider is selected.

### Current launch-stage business position

- HOVER's initial operating structure is a sole proprietorship.
- First-year planning is below the compulsory VAT-registration turnover threshold currently applicable in South Africa. Turnover must be monitored as the business grows.
- Terms and conditions, privacy, customer-content security, returns/refunds and product-specific access controls are existing requirements to be implemented in the shop and connected-product flows.
- The existing product-tier and content-allowance model remains the control against including more storage, media, hosting or support than the product price can sustain.
- The five-year hosting commitment remains part of the product economics. The storefront does not create that commitment; it must present and sell products whose allowances already account for it.

### Cost treatment

Do not create a separate generic “e-commerce costs” bucket for costs HOVER already incurs. For each product/tier, retain one joined-up contribution calculation using the existing cost model: physical item and components, tag, production, packaging, fulfilment, payment processing, configuration/provisioning, included digital allowance and its five-year hosting/storage burden, and expected support/returns. Add a provider fee only when a real selected provider introduces a fee not already represented in that model.

The relevant financial test is whether the product's price and tier allowance cover the total promise made to the customer over the product's defined service period—not whether the business has labelled the sales channel “e-commerce”.

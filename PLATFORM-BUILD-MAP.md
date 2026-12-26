# HOVER Platform Build Map
Version: 0.1
Date: 25 December 2026
Status: Working implementation map — structure and integration first

## Build principle

HOVER is one integrated platform, not a collection of disconnected microsites. Shared records and services must carry information between the public site, product configuration, checkout, customer account, recipient pages and business administration. A single source of truth must own each record.

Current build order:
1. Apply the already-approved HOVER visual identity consistently across every existing page and remove conflicting legacy presentation rules.
2. Complete the standard Buy and Customize journeys for the one selected product, through basket, delivery details, delivery-cost confirmation, payment state and order confirmation.
3. Verify those journeys end to end before expanding the product catalogue.
4. Define and implement shared data, authentication, permissions and production services needed to replace local prototype behaviour.
5. Integrate account ownership, recipient experiences and business fulfilment, then test across separate devices and roles.

The visual direction is already decided; it is not a future discovery task. The one-product scope is intentional and is the test case for completing commerce, not a request to populate the whole catalogue first.

Do not spend build time polishing colours, fonts or decorative artwork while core journeys are incomplete. Keep layouts usable and consistent enough to test.

## Roles and access boundaries

- **Purchaser:** selects/configures a product, supplies purchaser and recipient details, pays when payments are implemented, and receives order confirmation.
- **Owner:** controls the digital item after purchase or transfer; manages its content, sharing and permitted settings through their HOVER Account.
- **Administrator:** manages platform/business settings and authorised operational records.
- **Contributor:** adds or updates content only where the owner has granted specific permissions.
- **Recipient:** opens the experience through the stable NFC URL. No account should be required merely to enjoy a gift.
- **Visitor:** sees public or explicitly shared information only.
- **Business staff:** access business-specific records and tools according to assigned roles; must not automatically see unrelated customer/private content.

A person may hold more than one role. Roles and permissions attach to the relevant account, item or business relationship, not just to a page.

## Screen inventory

### Public HOVER site
- Home / overview
- Touch It discovery and catalogue
- Know It discovery and use-case catalogue
- Quick answers / NFC information
- Contact and support entry points
- Sign in / create account entry points

### Product discovery and configuration
- Product/category listing
- Product detail / concept or live-product detail
- Product options and personalisation
- Digital content package selection
- Recipient experience template selection
- Content entry and media upload
- Live preview of the recipient experience
- Configuration review
- Cart / checkout
- Order confirmation and next steps

The current "If You Miss Me, Tap This" configurator is a useful prototype to audit and reuse selectively. Do not assume its local preview/storage implementation is production-ready.

### Customer account
- Account overview / dashboard
- Your products (all owned items and connected experiences)
- Individual item detail
- Edit digital experience/content
- Add media to an existing item
- Share item / invite contributor
- Manage contributors and permissions
- Transfer ownership (controlled workflow)
- Account profile and contact details
- **Password and sign-in security**
  - Change password (requires current password or re-authentication)
  - Forgot password / reset password by verified email
  - Password reset confirmation
  - Sign out of current session
  - View/revoke active sessions where supported
  - Security notifications for material account changes
- Account recovery and support route

A recipient should not be forced to create an account to view a gift. A recipient who later wants to contribute or own an item can accept an invitation or ownership transfer deliberately.

### Recipient experience
- Stable public recipient URL opened by NFC
- Experience landing page
- Text/message content
- Photo gallery
- Audio playback (user-initiated playback; do not promise browser autoplay)
- Video playback
- Collection experience for multiple related physical objects
- Unavailable/expired/removed content states with clear support guidance

Recipient pages must not expose owner edit controls, private account data, internal order details or admin functions.

### Business operations
- Secure staff sign-in
- Business dashboard
- Orders and order detail
- Order status / fulfilment workflow
- Product and NFC tag assignment
- Stable recipient URL provisioning and tag programming status
- Customer support / issue handling
- Staff accounts, roles and permissions
- Business configuration and audit history

The current orders page is a local demonstration and is not an authenticated business portal.

### Platform administration
- Secure administrator sign-in
- User/account lookup and support tools
- Product and experience configuration
- Business/customer access administration
- Permission and ownership support
- Data retention and deletion controls
- Operational audit log
- System health / storage / integration status

## Shared data model — initial entities

Design a canonical model before wiring individual pages. Initial entities:
- User
- Authentication credential / session / password-reset token
- Business
- Business membership and role
- Product type / product instance
- Physical tag / NFC identifier
- Digital experience
- Experience content item (text, image, audio, video)
- Collection / collection membership
- Order / order line
- Purchaser and recipient contact records
- Ownership record / ownership transfer
- Contributor invitation / permission grant
- Share/access policy
- Media asset and storage metadata
- Support case
- Audit event

Use stable internal IDs. The public NFC URL must remain stable when content is edited, media is added, or the underlying experience layout changes. Avoid embedding mutable customer information directly in the NFC tag.

## Information flow

1. Product catalogue reads product definitions from the shared product source.
2. Configurator reads available options/packages/templates from those definitions.
3. Checkout creates an order and its associated purchaser, recipient, configuration and payment state.
4. Successful payment/approved test order creates or activates the product instance and digital experience.
5. The experience receives a stable public identifier/URL; the physical NFC tag is assigned that URL.
6. The purchaser is linked to the relevant account and ownership rules are applied.
7. Account > Your products reads owned product instances and experiences from the same records.
8. Owner edits inside Account update the canonical experience; recipient view reads the published/permitted version of that same experience.
9. Contributor invitations create scoped permission grants against a specific item or collection.
10. Business operations reads order/fulfilment/tag status from the same order and product records, subject to staff permissions.

No page should maintain its own separate copy of an order, owner, product or experience as its authoritative record.

## Security and privacy requirements

- Passwords must be stored only as strong salted password hashes by a trusted authentication implementation; never as plaintext or reversible values.
- Password reset must use short-lived, single-use tokens delivered to a verified channel.
- Enforce server-side authorisation on every private read/write; hiding a button is not access control.
- Use least-privilege roles and item-specific contributor permissions.
- Keep recipient access separate from account access. Public recipient links should expose only content explicitly intended for recipients.
- Validate uploads by file type, size and safe handling rules; store media outside the relational database.
- Keep secrets and service credentials out of client-side code and Git.
- Record sensitive ownership, permission, password and administrative changes in an audit trail.
- Define retention, export, deletion and account recovery behaviour before production launch.

## Existing prototype audit — known issues to resolve

These are confirmed from the current repository files inspected for this map:
- The project is primarily static HTML/CSS/JavaScript; README states authentication, payments, NFC provisioning and backend services are not implemented.
- `order-flow.js` stores demo orders and uploaded media in browser IndexedDB. This is browser/device/origin-local, not a shared customer database.
- The retired standalone product-management page relied on browser-local data and a sessionStorage email marker; this was not secure authentication.
- `orders.html` is a local demo order list and is not password protected.
- Recipient pages currently retrieve locally stored order/media data, so the recipient link is not yet a durable cross-device hosted experience.
- Some Touch It concept actions are placeholders rather than complete product journeys.
- The home page Touch It illustration currently depicts a gift box with a bow; replace it with a product-neutral physical-to-digital visual (for example, a real keepsake/object and a phone interaction), not another gift-box variation.
- Know It is linked as a home-page section, but a complete Know It discovery/layout journey is not yet present.
- The recipient shell currently loads a different heading font family from the main HOVER typography; consolidate typography during the later design-system pass, not as a priority now.
- Current CSS has accumulated overrides. Before adding more overrides, inspect and consolidate duplicated/conflicting selectors in a deliberate CSS cleanup pass.

Do not delete or overwrite local demo records as part of the migration. If legacy browser-local orders matter, investigate an export/recovery path from the original browser and exact origin before retiring the prototype.

## Technical architecture direction

The current repository does not contain a Worker application entry point, package manifest or Wrangler configuration at the root. Do not assume the static Cloudflare deployment already has a backend API.

Before implementation, verify the actual Cloudflare deployment configuration and available bindings. A likely Cloudflare-native architecture is:
- Cloudflare Worker/API for server-side application logic
- D1 for relational records
- R2 for uploaded media
- A proper authentication/session implementation (or a vetted identity provider)
- Stable HOVER-owned URLs for recipient experiences

Confirm current Cloudflare account capabilities, domain routing, environment bindings, backups and deployment method before provisioning resources or changing production routing. Never put secrets in the repository.

## Build checkpoints

### Checkpoint A — layouts and navigation
Create all screens in the inventory with shared navigation and realistic empty/loading/error/success states. Use mock data only where clearly labelled. No false claims that a prototype is a live service.

### Checkpoint B — architecture and data contracts
Define entities, relationships, permissions, API contracts and storage boundaries. Map every screen to the records it reads/writes.

### Checkpoint C — authentication and account security
Implement registration, login, logout, password change, password reset and server-side sessions. Add role and permission enforcement.

### Checkpoint D — integrated product journey
Connect catalogue → configurator → checkout/order → product instance → Account product management → recipient URL → business fulfilment.

### Checkpoint E — content and collaboration
Connect owner editing, additional media, contributors, invitations, collection experiences and ownership transfer.

### Checkpoint F — verification
Test complete journeys across separate browsers/devices and user roles, including access-denied cases, expired links, failed uploads, password reset and content updates.

### Checkpoint G — visual refinement
Only after the above is stable, consolidate CSS and apply the finished HOVER identity and page-specific experience styling.

## Current agreed implementation decisions — 26 December 2026

- Apply the approved HOVER design system to all pages now: charcoal, warm off-white and tangerine; Space Grotesk display, DM Sans body/interface and Instrument Serif editorial accents.
- Do not retain page-specific legacy themes, old font families, inline style overrides or conflicting duplicate visual systems. Keep necessary layout/interaction structure while consolidating presentation into the shared stylesheets.
- The homepage's premium visual direction is the reference. Secondary pages should share its identity while retaining page-appropriate layouts and content hierarchy.
- Complete the selected product's ordinary Buy path as well as its Customize path before broadening the catalogue. A single active product is deliberate for end-to-end validation.

## Working review rule

For every meaningful code change:
1. Inspect the existing implementation and dependencies.
2. Identify duplicate, obsolete, conflicting or unsafe code.
3. Make the smallest coherent change that supports the shared architecture.
4. Review the resulting files for regressions and dead code.
5. Test the affected journey and connected journeys.
6. Record what changed, what remains incomplete and whether deployment is required.

Do not add another AI or external developer just for the sake of it. Bring in specialist help when a concrete capability, security review, Cloudflare account action or independent verification is genuinely beyond the tools available in this workflow.

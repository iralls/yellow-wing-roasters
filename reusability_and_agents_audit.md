# Codebase Reusability & `AGENTS.md` Compliance Audit

## 1. `AGENTS.md` Compliance Audit

| Rule | Status | Findings |
| :--- | :--- | :--- |
| **1. Config-Driven Over Hardcoded (Fail Rather Than Guess)** | ⚠️ Partial Violations | Several pages and scripts still hardcode prices, `'12oz'`, or `'Whole Bean'` fallbacks instead of reading from `_data/` or frontmatter (details below). |
| **2. Simple & Direct Lookups (No Defensive Guessing / Phantom Vars)** | ⚠️ Partial Violations | No `priceVal` phantom variables remain, but fallback chains for `defaultGrind` (`\|\| 'Whole Bean'`) and `let size = "12oz"` still exist. |
| **3. Natural Runtime Exceptions (No Manual Guard Boilerplate)** | ✅ Mostly Met | Inline custom forms (`_custom/*.md`, `gift.markdown`, `_flights/peck-your-own.md`) read DOM inputs directly. A few legacy `if (!display) return;` guards remain in `_layouts/menu-item.html`. |
| **4. Missing Data (Ask Rather Than Guess Defaults)** | ⚠️ Needs Review | See hardcoded prices in `shop.markdown` and `_custom/build-your-own-blend.md` below. |
| **5. Blend Component Order (Descending by Percentage)** | ❌ 4 Files Violate | `_roasts/chimney-sweep.md` has unsorted component percentages; 3 blends have `origins:` order reversed relative to `history -> components:`. |

### Detailed `AGENTS.md` Violations

1. **Blend Component & Origin Ordering ([AGENTS.md](file:///Users/ianr/Documents/yellow-wing-roasters/AGENTS.md#L8))**
   - [chimney-sweep.md](file:///Users/ianr/Documents/yellow-wing-roasters/_roasts/chimney-sweep.md#L22-L35): `history -> components` is ordered `25%, 25%, 30%, 20%` (`Guatemala Antigua Washed` at `30%` is listed 3rd instead of 1st, and `Brazil Brazil Legender...` has a duplicated word `"Brazil"`). Its `origins:` list (`Brazil Natural`, `Guatemala Washed`, `Ethiopia Natural`) also does not start with Guatemala (`30%`).
   - [feather-soot.md](file:///Users/ianr/Documents/yellow-wing-roasters/_roasts/feather-soot.md#L15-L29), [stillwater-steep.md](file:///Users/ianr/Documents/yellow-wing-roasters/_roasts/stillwater-steep.md#L17-L31), and [talon-pull.md](file:///Users/ianr/Documents/yellow-wing-roasters/_roasts/talon-pull.md#L16-L30): `origins:` lists the two 50%/50% origins in the reverse order of `history -> components`.

2. **Hardcoded Prices, Sizes, and Grind Fallbacks ([AGENTS.md](file:///Users/ianr/Documents/yellow-wing-roasters/AGENTS.md#L4-L5))**
   - [shop.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/shop.markdown#L121-L217): Hardcodes Tasting Flights (`$38.00`, `$10.00 / bag`), BYOB Custom Roastery (`$32.00`, `Quote`, `Bean Cost`, `$30 + $15/guest`), and Digital Gift Card (`$15 – $90`) titles, prices, and descriptions in HTML instead of iterating over `site.flights`, `site.custom`, and `gift.markdown` frontmatter.
   - [build-your-own-blend.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/build-your-own-blend.md#L230-L239): Hardcodes `size: "12oz"` and `price: 32` in JS instead of reading `{{ page.price }}` and `site.data.bag_sizes`.
   - [menu-item.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/menu-item.html#L347-L367): Initializes `let price = 0; let size = "12oz";` before checking `sizeEl`, and hardcodes `"12oz"` in [menu-item.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/menu-item.html#L106-L115) instead of using the default entry from `site.data.bag_sizes`.
   - `'Whole Bean'` fallback chains in JS:
     - [order-checkout.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/order-checkout.js#L183): `window.YWR_DEFAULT_GRIND || 'Whole Bean'`
     - [atelier-admin.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/atelier-admin.js#L506) & [atelier-admin.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/atelier-admin.js#L2869): `defaultGrind || 'Whole Bean'`
     - [manage-orders.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/manage-orders.js#L265) & [manage-orders.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/manage-orders.js#L349): `options.defaultGrind || ... || 'Whole Bean'`

---

## 2. Layouts, Pages & Liquid Includes Reusability

### A. Repeated Menu Item Row Markup Across 3 Listing Pages
The `<a class="menu-item">...</a>` leader-dot row pattern is copy-pasted **13 times** across:
- [shop.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/shop.markdown#L24-L216) (3 identical `for r in ...` roast loops + 7 static blocks)
- [archive.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/archive.markdown#L26-L74) (2 identical `for r in ...` roast loops)
- [subscriptions.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/subscriptions.markdown#L24-L93) (2 identical `for sub in all_subs` loops + 2 static blocks)

> [!TIP]
> Extracting a single `_includes/menu-listing-item.html` partial (accepting `url`, `title`, `price_html`, `notes`, `meta`) and driving Flights/BYOB from `site.flights` and `site.custom` would eliminate ~180 lines of duplicated Liquid/HTML.

### B. Duplicated Self-Service Portal Pages (`order/manage` & `subscriptions/manage`)
- [order/manage.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/order/manage.markdown#L13-L63) and [subscriptions/manage.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/subscriptions/manage.markdown#L13-L59) share the exact same two-phase structure (Phase 1 magic-link email/ID form, Phase 2 results header + content container + "Look Up Different..." button, and bottom `.hst-drawers` FAQ).

### C. Unused / Redundant Layouts & Includes
1. **Redundant pass-through layouts**:
   - [detail-page.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/detail-page.html), [roast.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/roast.html), and [subscription.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/subscription.html) all contain only `layout: menu-item` + `{{ content }}` (because `_config.yml` sets defaults for `roasts` -> `roast` and `subscriptions` -> `subscription`). Pointing `_config.yml` defaults directly to `menu-item` makes all three wrapper files unnecessary.
2. **Unused `_includes/` partials**:
   - [bag-size-options.html](file:///Users/ianr/Documents/yellow-wing-roasters/_includes/bag-size-options.html) and [grind-options.html](file:///Users/ianr/Documents/yellow-wing-roasters/_includes/grind-options.html) exist specifically to render config-driven `<option>` tags from `site.data.bag_sizes` and `site.data.grind_levels`, but **no template includes them** — instead, [menu-item.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/menu-item.html#L138-L140), [peck-your-own.md](file:///Users/ianr/Documents/yellow-wing-roasters/_flights/peck-your-own.md#L48-L50), [bank-your-own-burner.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/bank-your-own-burner.md#L47-L59), [bring-your-own-beans.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/bring-your-own-beans.md#L33-L35), and [build-your-own-blend.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/build-your-own-blend.md#L103-L105) each write out their own `for g in site.data.grind_levels` loops.
   - [admin-shell-top.html](file:///Users/ianr/Documents/yellow-wing-roasters/_includes/admin-shell-top.html), [admin-shell-bottom.html](file:///Users/ianr/Documents/yellow-wing-roasters/_includes/admin-shell-bottom.html), and [admin-workspace.html](file:///Users/ianr/Documents/yellow-wing-roasters/_includes/admin-workspace.html) are legacy includes not referenced anywhere.
   - [roast-dots.html](file:///Users/ianr/Documents/yellow-wing-roasters/_includes/roast-dots.html) is only referenced in excluded preview files (`shop-feathers.markdown`, `shop-grid.markdown`).
3. **Orphaned / Empty Category Pages**:
   - [blends.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/blends.markdown), [seasonals.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/seasonals.markdown), [single-origins.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/single-origins.markdown), [custom.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/custom.markdown), and [flights/index.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/flights/index.markdown) all use [category.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/category.html) with **empty body content**, rendering blank pages with only an `<h1>` title if visited.

---

## 3. JavaScript Reusability & Dead Code

### A. Dead / Unused JS Files (172 KB Total)
1. **[admin-roasts.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/admin-roasts.js) (127.6 KB, 2,733 lines)**: Loaded via `<script>` in [atelier-admin-console.html](file:///Users/ianr/Documents/yellow-wing-roasters/_includes/atelier-admin-console.html#L94), but its entrypoints (`initAdminRoasts` / `initAdminPortal`) are never called — [atelier-admin.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/atelier-admin.js) handles all 8 tabs independently.
2. **[cart.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/cart.js) (19.6 KB, 527 lines)**: Legacy flyout cart drawer script; not loaded by any active layout or page.
3. **[byob-mixer.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/byob-mixer.js) (25.5 KB, 675 lines)**: Legacy BYOB slider mixer script; replaced by the inline script in [build-your-own-blend.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/build-your-own-blend.md#L140-L256) and no longer loaded anywhere.

### B. Duplicated JS Functions Across Active Scripts
1. **`escapeHtml(str)` duplicated 5 times**:
   - [atelier-admin.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/atelier-admin.js#L127-L135)
   - [manage-orders.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/manage-orders.js#L198-L206)
   - [manage-subscriptions.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/manage-subscriptions.js#L32-L40)
   - [pigeon-post-email.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/pigeon-post-email.js#L17-L24)
   - [admin-roasts.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/admin-roasts.js#L36-L44)
2. **`formatPrice(val)` & `getStatusBadgeClass(status)` duplicated in Customer Portals**:
   - Identical implementations in [manage-orders.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/manage-orders.js#L208-L230) and [manage-subscriptions.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/manage-subscriptions.js#L42-L61) (and status badge mapping in [atelier-admin.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/atelier-admin.js#L137-L150)).
3. **`setAddressFieldsState(isPickup)` & `updateDeliveryNote(isPickup)` duplicated**:
   - Identical functions in [form-submit.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/form-submit.js#L26-L43) and [order-checkout.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/order-checkout.js#L49-L64).
4. **"Added to Cart!" Button Feedback Boilerplate duplicated 7 times**:
   - The 10-line pattern (`const added = window.ywrAddToCart(item, 1); if (added) { const origText = btn.textContent; btn.textContent = "Added to Cart!"; btn.disabled = true; setTimeout(..., 1400); } else { console.error(...); }`) is repeated in:
     - [menu-item.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/menu-item.html#L386-L397)
     - [gift.markdown](file:///Users/ianr/Documents/yellow-wing-roasters/gift.markdown#L124-L135)
     - [peck-your-own.md](file:///Users/ianr/Documents/yellow-wing-roasters/_flights/peck-your-own.md#L189-L200)
     - [bank-your-own-burner.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/bank-your-own-burner.md#L143-L154)
     - [book-your-own-bootcamp.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/book-your-own-bootcamp.md#L140-L151)
     - [bring-your-own-beans.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/bring-your-own-beans.md#L135-L146)
     - [build-your-own-blend.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/build-your-own-blend.md#L242-L253)
   - Extracting a helper `window.ywrAddToCartWithFeedback(item, qty, buttonEl)` in `menu-item.html` (or a shared utility) would replace all 7 blocks with a single call.
5. **Origins Price Map Generation Duplicated in BYOB Pages**:
   - [bank-your-own-burner.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/bank-your-own-burner.md#L79-L97) and [book-your-own-bootcamp.md](file:///Users/ianr/Documents/yellow-wing-roasters/_custom/book-your-own-bootcamp.md#L82-L92) generate their own inline `originsData` object in Liquid instead of reading `window.YWR_ROASTS_DATA` from [cart-data.js](file:///Users/ianr/Documents/yellow-wing-roasters/js/cart-data.js).

---

## 4. CSS / SCSS Consolidation Opportunities

1. **Duplicate Font Loading ([default.html](file:///Users/ianr/Documents/yellow-wing-roasters/_layouts/default.html#L14-L17) vs [main.scss](file:///Users/ianr/Documents/yellow-wing-roasters/css/main.scss#L5-L40))**:
   - `default.html` loads `Figtree` from `https://fonts.googleapis.com` while `css/main.scss` already self-hosts `@font-face` rules for `Figtree` from `/fonts/figtree-*.woff2`. Removing the external Google Fonts `<link>` tags in `default.html` saves an external blocking CSS request.
2. **Identical Card & Header Selectors in [_account-manage.scss](file:///Users/ianr/Documents/yellow-wing-roasters/_sass/_account-manage.scss)**:
   - `.sub-card` (lines 2–8) and `.order-card` (lines 79–85) are 100% identical.
   - `.sub-header` (lines 10–16) and `.order-header` (lines 87–93) are 100% identical.
   - `.sub-title` (lines 18–24) and `.order-title` (lines 95–101) are 100% identical.
   - `.order-delay-box`, `.order-ready-box`, `.order-roasted-box`, `.order-delivered-box`, and `.order-cancelled-box` (lines 109–192) repeat the same 14 lines of box layout and `strong` rules 5 times; consolidating shared properties into `.order-delay-box, .order-ready-box, ...` (or a base `.order-status-box` class) removes ~55 lines.
3. **Account Portal Pill Buttons Living in `_cart-checkout.scss`**:
   - `.sub-actions`, `.action-pill-btn`, `.btn-primary-pill`, `.btn-danger-pill`, `.btn-secondary-pill`, `.cancel-reason-container`, and `.cancel-textarea` are defined at the bottom of [_cart-checkout.scss](file:///Users/ianr/Documents/yellow-wing-roasters/_sass/_cart-checkout.scss#L240-L324) even though they belong to the Order/Subscription management portals in `_account-manage.scss`.
4. **Legacy `.order-admin-*` & `.roast-admin-*` Rules in [_admin.scss](file:///Users/ianr/Documents/yellow-wing-roasters/_sass/_admin.scss)**:
   - Lines 980–1160 of `_admin.scss` define ~180 lines of legacy `.order-admin-*` and `.roast-admin-*` classes that were only used by the retired `admin-roasts.js` UI.

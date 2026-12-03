---
layout: default
title: Cart
permalink: /cart/
---

<main class="ywr-cart-wrap">
  <header class="ywr-cart-head">
    <h1 id="order-page-title">Cart</h1>
    <p class="ywr-kicker">Checkout &amp; Delivery</p>
  </header>

  <div id="order-cart-empty" class="ctd-wrap" style="padding-top:1rem;">
    <div class="ctd-plate"><img src="{{ '/images/empty-nest-transparent.png' | relative_url }}" alt="Empty Nest"></div>
    <h2 class="ctd-title">Your nest is empty.</h2>
    <p class="ctd-intro">Discover our small-batch coffees, custom roasts, and subscription offerings.</p>
    <div class="ywr-actions" style="justify-content:center;">
      <a href="{{ '/shop/' | relative_url }}" class="ywr-btn">Browse Coffees</a>
      <a href="{{ '/order/manage/' | relative_url }}" class="ywr-btn ywr-btn--ghost">Manage Order</a>
    </div>
  </div>

  <form action="{{ site.google_forms.order.url }}" data-sub-action="{{ site.google_forms.subscription.url }}" method="POST" id="order-form">
    <input type="hidden" name="{{ site.google_forms.order.entries.items }}" id="order-items-hidden" value="">
    <input type="hidden" name="{{ site.google_forms.order.entries.total }}" id="order-total-hidden" value="">
    <input type="hidden" id="sub-price-hidden" value="">
    <input type="hidden" id="sub-status-hidden" value="Active">
    <input type="hidden" id="sub-status-details-hidden" value="">
    <input type="hidden" id="sub-size-hidden" value="">
    <input type="hidden" id="sub-freq-hidden" value="">

    <div class="ywr-cart-grid">
      <div class="ywr-form-stack" style="max-width:none; margin:0;">
        <div>
          <label for="order-name" class="rd-label" style="margin-top:0;">Full Name</label>
          <input id="order-name" type="text" class="ywr-form-input" name="{{ site.google_forms.order.entries.name }}" required autocomplete="name" placeholder="Your name">
        </div>

        <div>
          <label for="order-email" class="rd-label">Email Address</label>
          <input id="order-email" type="email" class="ywr-form-input" name="{{ site.google_forms.order.entries.email }}" required autocomplete="email" placeholder="you@example.com">
        </div>

        <div>
          <label for="order-phone" class="rd-label">Phone Number (optional)</label>
          <input id="order-phone" type="tel" class="ywr-form-input" name="{{ site.google_forms.order.entries.phone }}" autocomplete="tel" placeholder="123-456-7890" maxlength="12" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" title="Please enter a 10-digit phone number (e.g. 123-456-7890)">
        </div>

        <fieldset class="ywr-fieldset order-delivery">
          <legend class="rd-label">Delivery Method</legend>
          <div class="ywr-radio-row">
            <label class="order-radio-label">
              <input type="radio" name="{{ site.google_forms.order.entries.delivery }}" value="Pickup" checked>
              <span>Pickup</span>
            </label>
            <label class="order-radio-label">
              <input type="radio" name="{{ site.google_forms.order.entries.delivery }}" value="Hand delivery">
              <span>Hand delivery</span>
            </label>
          </div>
          <p id="order-delivery-note" class="order-delivery-note" data-pickup-msg="Please specify in the notes how you want to coordinate pickup." data-delivery-msg="Available in {{ site.local_delivery_towns | join: ', ' }}.">Please specify in the notes how you want to coordinate pickup.</p>
        </fieldset>

        <div id="order-address-fields" class="order-shipping">
          <div>
            <label for="order-address" class="rd-label">Street Address</label>
            <input id="order-address" type="text" class="ywr-form-input" name="{{ site.google_forms.order.entries.address }}" autocomplete="street-address" placeholder="123 Main St">
          </div>
          <div>
            <label for="order-city" class="rd-label">City</label>
            <input id="order-city" type="text" class="ywr-form-input" name="{{ site.google_forms.order.entries.city }}" autocomplete="address-level2" placeholder="Guilford">
          </div>
          <div class="ywr-form-grid">
            <div>
              <label for="order-state" class="rd-label">State</label>
              <select id="order-state" class="ywr-form-input" name="{{ site.google_forms.order.entries.state }}" autocomplete="address-level1">
                {% include state-options.html %}
              </select>
            </div>
            <div>
              <label for="order-zip" class="rd-label">ZIP Code</label>
              <input id="order-zip" type="text" class="ywr-form-input" name="{{ site.google_forms.order.entries.zip }}" autocomplete="postal-code" placeholder="06437">
            </div>
          </div>
        </div>

        <div>
          <label for="order-notes" class="rd-label">Notes (optional)</label>
          <textarea id="order-notes" class="ywr-form-textarea" name="{{ site.google_forms.order.entries.notes }}" rows="3" placeholder="Special delivery instructions, pickup preferences, or notes..."></textarea>
        </div>

        <div style="margin-top:0.75rem;">
          <button type="submit" class="ywr-btn" id="order-submit-btn">Place Order</button>
        </div>
        <p class="order-status" role="status" aria-live="polite"></p>
      </div>

      <aside class="ywr-cart-card">
        <div class="ywr-cart-card__head">
          <h2 id="order-summary-title">Order Summary</h2>
          <span class="ywr-cart-card__count" id="order-summary-count"></span>
        </div>

        <div class="order-cart-items" id="order-cart-items"></div>

        <div class="order-summary-discount" id="discount-code-section">
          <label for="discount-code-input" class="rd-label" style="margin-top:0;">Discount Code or Gift Card</label>
          <div class="discount-input-row">
            <input id="discount-code-input" type="text" class="ywr-form-input" placeholder="Promo or GIFT-..." autocomplete="off">
            <button id="apply-discount-btn" type="button" class="ywr-btn ywr-btn--ghost" style="padding:0.55rem 1rem;">Apply</button>
          </div>
          <span id="discount-status" class="discount-status"></span>
        </div>

        <div id="order-summary-totals"></div>
      </aside>
    </div>
  </form>
</main>

<script src="{{ '/js/cart-data.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
<script src="{{ '/js/order-checkout.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
<script>
  document.addEventListener('DOMContentLoaded', function () {
    initOrderCheckout({
      discountApiUrl: {{ site.discount_codes_api_url | jsonify }},
      thanksUrl: {{ '/thanks/' | relative_url | jsonify }},
      orderEntries: {{ site.google_forms.order.entries | jsonify }},
      subscriptionEntries: {{ site.google_forms.subscription.entries | jsonify }},
      digitalGiftUrl: {{ site.google_forms.digital_gift.url | jsonify }},
      digitalGiftEntries: {{ site.google_forms.digital_gift.entries | jsonify }}
    });
  });
</script>

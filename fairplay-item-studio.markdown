---
layout: default
title: Fair Play Item Preview 3 — Parchment Studio
permalink: /fairplay-item-studio/
---

{% assign r = site.roasts | where: "slug", "morning-ease" | first %}
{% assign default_bag_size = site.data.bag_sizes | where: "default", true | map: "id" | first %}
{% assign default_grind = site.data.grind_levels | where: "default", true | map: "value" | first %}
{% assign level_info = site.data.roast_levels[r.roast_level] %}

<style>
  .fpst-app {
    background: var(--ywr-bg, #fcfbfa);
    color: var(--ywr-ink, #1d1d1b);
    font-family: 'Figtree', var(--font-sans, sans-serif);
    min-height: 100dvh;
    padding-bottom: 6.5rem;
  }

  .fpst-shell {
    max-width: 480px;
    margin: 0 auto;
    padding: 0.9rem 1.1rem 0;
  }

  .fpst-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .fpst-back {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    text-decoration: none;
  }

  .fpst-suit {
    font-size: 0.7rem;
    font-weight: 900;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ywr-sale, #a63a2b);
  }

  .fpst-hero-card {
    background: var(--ywr-surface, #f6f3ef);
    border: 1px solid var(--ywr-surface2, #e8e4db);
    border-radius: 20px;
    padding: 1.25rem;
    display: grid;
    grid-template-columns: 112px 1fr;
    gap: 1rem;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .fpst-hero-img {
    width: 112px;
    height: 112px;
    object-fit: contain;
    filter: sepia(0.16) saturate(0.82) contrast(0.97);
  }

  .fpst-title {
    font-family: 'Amatic SC', var(--ywr-display, cursive, sans-serif);
    font-weight: 700;
    font-size: 2.15rem;
    line-height: 1;
    text-transform: uppercase;
    margin: 0 0 0.25rem;
  }

  .fpst-roast {
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--color-accent, #9c6d12);
    margin: 0 0 0.35rem;
  }

  .fpst-notes {
    font-size: 0.82rem;
    line-height: 1.35;
    color: var(--ywr-muted, #7a7974);
    margin: 0;
  }

  .fpst-desc {
    font-size: 0.94rem;
    line-height: 1.55;
    margin: 0 0 1.25rem;
  }

  .fpst-label {
    display: block;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ywr-muted, #7a7974);
    margin: 0 0 0.5rem;
  }

  .fpst-size-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.55rem;
    margin-bottom: 1.2rem;
  }

  .fpst-size-tile {
    appearance: none;
    background: var(--ywr-surface, #f6f3ef);
    border: 1.5px solid var(--ywr-surface2, #e8e4db);
    border-radius: 14px;
    padding: 0.75rem 0.9rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    min-height: 48px;
    cursor: pointer;
  }

  .fpst-size-tile.is-active {
    background: #efe9dd;
    border-color: var(--color-accent, #9c6d12);
    color: var(--color-text, #2c1e14);
  }

  .fpst-grind-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 1.25rem;
  }

  .fpst-grind-pill {
    appearance: none;
    background: transparent;
    border: 1.5px solid var(--ywr-surface2, #e8e4db);
    border-radius: 9999px;
    padding: 0.5rem 0.9rem;
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    min-height: 40px;
    cursor: pointer;
  }

  .fpst-grind-pill.is-active {
    background: var(--ywr-ink, #1d1d1b);
    border-color: var(--ywr-ink, #1d1d1b);
    color: #ffffff;
  }

  .fpst-field-note {
    background: #efe9dd;
    border: 1px solid #dfd7c7;
    border-radius: 16px;
    padding: 0.95rem 1rem;
    font-size: 0.84rem;
    line-height: 1.45;
    color: var(--color-text, #2c1e14);
  }

  .fpst-field-note strong {
    display: block;
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-accent, #9c6d12);
    margin-bottom: 0.25rem;
  }

  /* Sticky Bottom Checkout Bar with Qty Stepper */
  .fpst-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    background: rgba(252, 251, 250, 0.96);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid var(--ywr-surface2, #e8e4db);
    padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
  }

  .fpst-bar-inner {
    max-width: 480px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .fpst-stepper {
    display: inline-flex;
    align-items: center;
    border: 1.5px solid var(--ywr-surface2, #e8e4db);
    border-radius: 9999px;
    background: var(--ywr-surface, #f6f3ef);
    height: 48px;
  }

  .fpst-step-btn {
    appearance: none;
    border: none;
    background: transparent;
    width: 38px;
    height: 100%;
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    cursor: pointer;
  }

  .fpst-step-val {
    min-width: 20px;
    text-align: center;
    font-size: 0.92rem;
    font-weight: 800;
  }

  .fpst-cta {
    flex: 1;
    appearance: none;
    border: none;
    border-radius: 9999px;
    background: var(--ywr-ink, #1d1d1b);
    color: #ffffff;
    font-family: inherit;
    font-size: 0.94rem;
    font-weight: 700;
    min-height: 48px;
    padding: 0.8rem 1.15rem;
    cursor: pointer;
  }

  .fpst-cta:disabled {
    background: var(--color-success, #1e824c);
  }
</style>

<div class="fpst-app">
  <div class="fpst-shell">
    <div class="fpst-header">
      <a href="{{ '/shop-fairplay/' | relative_url }}" class="fpst-back">&larr; Fair Play Deck</a>
      <span class="fpst-suit">{{ r.category }}</span>
    </div>

    <div class="fpst-hero-card">
      <img src="{{ '/images/fairplay-birds/' | append: r.mascot | append: '-transparent.png' | relative_url }}" alt="{{ r.title }}" class="fpst-hero-img">
      <div>
        <h1 class="fpst-title">{{ r.title }}</h1>
        <p class="fpst-roast">{{ level_info.layman }} &middot; {{ r.processing_method }}</p>
        <p class="fpst-notes">{{ r.tasting_notes }}</p>
      </div>
    </div>

    <p class="fpst-desc">{{ r.description }}</p>

    <span class="fpst-label">Choose Bag Size</span>
    <div class="fpst-size-grid" id="fpstSizes">
      {% for sz in site.data.bag_sizes %}
        {% if r.price[sz.id] %}
          <button type="button"
                  class="fpst-size-tile{% if sz.id == default_bag_size %} is-active{% endif %}"
                  data-size="{{ sz.id }}"
                  data-price="{{ r.temporary_price[sz.id] | default: r.price[sz.id] }}">
            <span>{{ sz.label }}</span>
            <span>${{ r.temporary_price[sz.id] | default: r.price[sz.id] }}</span>
          </button>
        {% endif %}
      {% endfor %}
    </div>

    <span class="fpst-label">Choose Grind</span>
    <div class="fpst-grind-row" id="fpstGrinds">
      {% for gr in site.data.grind_levels %}
        <button type="button"
                class="fpst-grind-pill{% if gr.value == default_grind %} is-active{% endif %}"
                data-grind="{{ gr.value }}">
          {{ gr.label }}
        </button>
      {% endfor %}
    </div>

    {% if r.fun_fact %}
      <div class="fpst-field-note">
        <strong>Ornithology Field Note</strong>
        {{ r.fun_fact }}
      </div>
    {% endif %}
  </div>

  <div class="fpst-bar">
    <div class="fpst-bar-inner">
      <div class="fpst-stepper">
        <button type="button" class="fpst-step-btn" id="fpstMinus" aria-label="Decrease quantity">&minus;</button>
        <span class="fpst-step-val" id="fpstQty">1</span>
        <button type="button" class="fpst-step-btn" id="fpstPlus" aria-label="Increase quantity">+</button>
      </div>
      <button type="button" class="fpst-cta" id="fpstAtc">
        Add to Cart &middot; ${{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] }}
      </button>
    </div>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var activeSize = {{ default_bag_size | jsonify }};
  var activeGrind = {{ default_grind | jsonify }};
  var activePrice = {{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] | jsonify }};
  var qty = 1;
  var qtyEl = document.getElementById('fpstQty');
  var atcBtn = document.getElementById('fpstAtc');

  function syncBar() {
    qtyEl.textContent = qty;
    atcBtn.textContent = 'Add to Cart · $' + (activePrice * qty);
  }

  document.querySelectorAll('#fpstSizes .fpst-size-tile').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpstSizes .fpst-size-tile').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeSize = btn.dataset.size;
      activePrice = parseFloat(btn.dataset.price);
      syncBar();
    });
  });

  document.querySelectorAll('#fpstGrinds .fpst-grind-pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpstGrinds .fpst-grind-pill').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeGrind = btn.dataset.grind;
    });
  });

  document.getElementById('fpstMinus').addEventListener('click', function () {
    if (qty > 1) {
      qty -= 1;
      syncBar();
    }
  });

  document.getElementById('fpstPlus').addEventListener('click', function () {
    qty += 1;
    syncBar();
  });

  atcBtn.addEventListener('click', function () {
    var added = window.ywrAddToCart({
      type: {{ r.category | jsonify }},
      slug: {{ r.slug | jsonify }},
      title: {{ r.title | jsonify }},
      size: activeSize,
      grind: activeGrind,
      price: activePrice,
      mascot: {{ r.mascot_file | jsonify }}
    }, qty);
    if (added) {
      atcBtn.textContent = 'Added to Cart!';
      atcBtn.disabled = true;
      setTimeout(function () {
        syncBar();
        atcBtn.disabled = false;
      }, 1400);
    } else {
      console.error('ywrAddToCart failed for Morning Ease');
    }
  });
});
</script>

---
layout: default
title: Fair Play Item Preview 1 — Card-First Sheet
permalink: /fairplay-item-sheet/
---

{% assign r = site.roasts | where: "slug", "morning-ease" | first %}
{% assign default_bag_size = site.data.bag_sizes | where: "default", true | map: "id" | first %}
{% assign default_grind = site.data.grind_levels | where: "default", true | map: "value" | first %}
{% assign level_info = site.data.roast_levels[r.roast_level] %}

<style>
  .fps-app {
    background: var(--ywr-surface, #f6f3ef);
    color: var(--ywr-ink, #1d1d1b);
    font-family: 'Figtree', var(--font-sans, sans-serif);
    min-height: 100dvh;
    padding-bottom: 6.5rem;
  }

  .fps-shell {
    max-width: 480px;
    margin: 0 auto;
    background: var(--ywr-surface, #f6f3ef);
  }

  /* Sticky App Top Bar */
  .fps-topbar {
    position: sticky;
    top: 0;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1rem;
    background: rgba(246, 243, 239, 0.92);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--ywr-surface2, #e8e4db);
  }

  .fps-back {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    text-decoration: none;
    padding: 0.35rem 0.65rem;
    border-radius: 9999px;
    background: var(--ywr-bg, #fcfbfa);
    border: 1px solid var(--ywr-surface2, #e8e4db);
  }

  .fps-top-tag {
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ywr-sale, #a63a2b);
  }

  /* Compact Hero Stage */
  .fps-stage {
    padding: 1.25rem 1.25rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .fps-bird-frame {
    width: 190px;
    height: 190px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.75rem;
  }

  .fps-bird-frame img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: sepia(0.16) saturate(0.82) contrast(0.97);
  }

  .fps-title {
    font-family: 'Amatic SC', var(--ywr-display, cursive, sans-serif);
    font-weight: 700;
    font-size: 2.35rem;
    line-height: 1.02;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    margin: 0 0 0.25rem;
  }

  .fps-sub {
    font-size: 0.88rem;
    color: var(--ywr-muted, #7a7974);
    margin: 0 0 0.65rem;
  }

  .fps-pills {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.4rem;
  }

  .fps-pill {
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.25rem 0.65rem;
    border-radius: 9999px;
    background: #efe9dd;
    color: var(--color-text, #2c1e14);
    border: 1px solid #dfd7c7;
  }

  /* Pull-Up Bottom Sheet */
  .fps-sheet {
    background: var(--ywr-bg, #fcfbfa);
    border-radius: 24px 24px 0 0;
    border-top: 1px solid var(--ywr-surface2, #e8e4db);
    padding: 1.25rem 1.25rem 1.5rem;
    box-shadow: 0 -6px 24px rgba(29, 29, 27, 0.05);
  }

  .fps-handle {
    width: 36px;
    height: 4px;
    border-radius: 9999px;
    background: var(--ywr-surface2, #e8e4db);
    margin: 0 auto 1.1rem;
  }

  .fps-desc {
    font-size: 0.94rem;
    line-height: 1.55;
    color: var(--ywr-ink, #1d1d1b);
    margin: 0 0 1.25rem;
  }

  .fps-label {
    display: block;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ywr-muted, #7a7974);
    margin: 0 0 0.5rem;
  }

  .fps-seg {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));
    gap: 0.5rem;
    margin-bottom: 1.2rem;
  }

  .fps-opt {
    appearance: none;
    background: var(--ywr-surface, #f6f3ef);
    border: 1.5px solid var(--ywr-surface2, #e8e4db);
    border-radius: 12px;
    padding: 0.65rem 0.5rem;
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    cursor: pointer;
    min-height: 44px;
    transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
  }

  .fps-opt.is-active {
    background: var(--color-accent, #9c6d12);
    border-color: var(--color-accent, #9c6d12);
    color: #ffffff;
  }

  .fps-accordions {
    margin-top: 1.25rem;
    border-top: 1px solid var(--ywr-surface2, #e8e4db);
  }

  .fps-acc-item {
    border-bottom: 1px solid var(--ywr-surface2, #e8e4db);
  }

  .fps-acc-item summary {
    list-style: none;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 0;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
  }

  .fps-acc-item summary::-webkit-details-marker {
    display: none;
  }

  .fps-acc-body {
    padding: 0 0 0.9rem;
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--ywr-muted, #7a7974);
  }

  /* Sticky Bottom App Dock */
  .fps-dock {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    background: rgba(252, 251, 250, 0.95);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid var(--ywr-surface2, #e8e4db);
    padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
  }

  .fps-dock-inner {
    max-width: 480px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .fps-dock-price {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
  }

  .fps-dock-amt {
    font-size: 1.25rem;
    font-weight: 800;
  }

  .fps-dock-meta {
    font-size: 0.75rem;
    color: var(--ywr-muted, #7a7974);
  }

  .fps-cta {
    flex: 1;
    appearance: none;
    border: none;
    border-radius: 9999px;
    background: var(--ywr-ink, #1d1d1b);
    color: #ffffff;
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 700;
    padding: 0.85rem 1.25rem;
    min-height: 48px;
    cursor: pointer;
  }

  .fps-cta:disabled {
    background: var(--color-success, #1e824c);
  }
</style>

<div class="fps-app">
  <div class="fps-shell">
    <div class="fps-topbar">
      <a href="{{ '/shop-fairplay/' | relative_url }}" class="fps-back">&larr; Deck</a>
      <span class="fps-top-tag">{{ r.category }} &middot; {{ level_info.layman }}</span>
    </div>

    <div class="fps-stage">
      <div class="fps-bird-frame">
        <img src="{{ '/images/fairplay-birds/' | append: r.mascot | append: '-transparent.png' | relative_url }}" alt="{{ r.title }}">
      </div>
      <h1 class="fps-title">{{ r.title }}</h1>
      <p class="fps-sub">{{ r.region }} &middot; {{ r.processing_method }}</p>
      <div class="fps-pills">
        {% assign notes = r.tasting_notes | split: ", " %}
        {% for note in notes %}
          <span class="fps-pill">{{ note }}</span>
        {% endfor %}
      </div>
    </div>

    <div class="fps-sheet">
      <div class="fps-handle" aria-hidden="true"></div>
      <p class="fps-desc">{{ r.description }}</p>

      <span class="fps-label">Bag Size</span>
      <div class="fps-seg" id="fpsSizes">
        {% for sz in site.data.bag_sizes %}
          {% if r.price[sz.id] %}
            <button type="button"
                    class="fps-opt{% if sz.id == default_bag_size %} is-active{% endif %}"
                    data-size="{{ sz.id }}"
                    data-price="{{ r.temporary_price[sz.id] | default: r.price[sz.id] }}">
              {{ sz.label }} &middot; ${{ r.temporary_price[sz.id] | default: r.price[sz.id] }}
            </button>
          {% endif %}
        {% endfor %}
      </div>

      <span class="fps-label">Grind</span>
      <div class="fps-seg" id="fpsGrinds">
        {% for gr in site.data.grind_levels %}
          <button type="button"
                  class="fps-opt{% if gr.value == default_grind %} is-active{% endif %}"
                  data-grind="{{ gr.value }}">
            {{ gr.label }}
          </button>
        {% endfor %}
      </div>

      <div class="fps-accordions">
        <details class="fps-acc-item" open>
          <summary>Roast &amp; Brewing Specs <span>+</span></summary>
          <div class="fps-acc-body">
            <strong>Origins:</strong> {{ r.origins | join: ", " }}<br>
            <strong>Brewing:</strong> {{ r.brewing_method }}
          </div>
        </details>
        {% if r.fun_fact %}
          <details class="fps-acc-item">
            <summary>Bird Field Note <span>+</span></summary>
            <div class="fps-acc-body">{{ r.fun_fact }}</div>
          </details>
        {% endif %}
      </div>
    </div>
  </div>

  <div class="fps-dock">
    <div class="fps-dock-inner">
      <div class="fps-dock-price">
        <span class="fps-dock-amt" id="fpsPrice">${{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] }}</span>
        <span class="fps-dock-meta" id="fpsMeta">{{ default_bag_size }} &middot; {{ default_grind }}</span>
      </div>
      <button type="button" class="fps-cta" id="fpsAtc">Add to Cart</button>
    </div>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var activeSize = {{ default_bag_size | jsonify }};
  var activeGrind = {{ default_grind | jsonify }};
  var activePrice = {{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] | jsonify }};
  var priceEl = document.getElementById('fpsPrice');
  var metaEl = document.getElementById('fpsMeta');
  var atcBtn = document.getElementById('fpsAtc');

  function syncDock() {
    priceEl.textContent = '$' + activePrice;
    metaEl.textContent = activeSize + ' · ' + activeGrind;
  }

  document.querySelectorAll('#fpsSizes .fps-opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpsSizes .fps-opt').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeSize = btn.dataset.size;
      activePrice = parseFloat(btn.dataset.price);
      syncDock();
    });
  });

  document.querySelectorAll('#fpsGrinds .fps-opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpsGrinds .fps-opt').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeGrind = btn.dataset.grind;
      syncDock();
    });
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
    }, 1);
    if (added) {
      atcBtn.textContent = 'Added to Cart!';
      atcBtn.disabled = true;
      setTimeout(function () {
        atcBtn.textContent = 'Add to Cart';
        atcBtn.disabled = false;
      }, 1400);
    } else {
      console.error('ywrAddToCart failed for Morning Ease');
    }
  });
});
</script>

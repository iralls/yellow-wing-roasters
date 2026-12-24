---
layout: default
title: Fair Play Item Preview 2 — Swipeable Story Deck
permalink: /fairplay-item-deck/
---

{% assign r = site.roasts | where: "slug", "morning-ease" | first %}
{% assign default_bag_size = site.data.bag_sizes | where: "default", true | map: "id" | first %}
{% assign default_grind = site.data.grind_levels | where: "default", true | map: "value" | first %}
{% assign level_info = site.data.roast_levels[r.roast_level] %}

<style>
  .fpd-app {
    background: var(--ywr-bg, #fcfbfa);
    color: var(--ywr-ink, #1d1d1b);
    font-family: 'Figtree', var(--font-sans, sans-serif);
    min-height: 100dvh;
    padding: 0 0 6rem;
  }

  .fpd-shell {
    max-width: 480px;
    margin: 0 auto;
    padding: 0.75rem 1rem 0;
  }

  .fpd-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.9rem;
  }

  .fpd-back {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    text-decoration: none;
  }

  .fpd-badge {
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 0.25rem 0.65rem;
    border-radius: 9999px;
    background: var(--ywr-surface, #f6f3ef);
    border: 1px solid var(--ywr-surface2, #e8e4db);
    color: var(--color-accent, #9c6d12);
  }

  /* Horizontal Snap Carousel */
  .fpd-carousel {
    display: flex;
    gap: 0.85rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 0.5rem;
  }

  .fpd-carousel::-webkit-scrollbar {
    display: none;
  }

  .fpd-slide {
    flex: 0 0 92%;
    scroll-snap-align: center;
    border-radius: 18px;
    padding: 1.35rem 1.25rem;
    min-height: 310px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    border: 1px solid var(--ywr-surface2, #e8e4db);
    background: var(--ywr-surface, #f6f3ef);
  }

  .fpd-slide--kraft {
    background: #efe9dd;
    border-color: #dfd7c7;
  }

  .fpd-slide-kicker {
    font-size: 0.68rem;
    font-weight: 900;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ywr-sale, #a63a2b);
    margin: 0 0 0.25rem;
  }

  .fpd-slide--kraft .fpd-slide-kicker {
    color: var(--color-accent, #9c6d12);
  }

  .fpd-slide-title {
    font-family: 'Amatic SC', var(--ywr-display, cursive, sans-serif);
    font-weight: 700;
    font-size: 2.1rem;
    line-height: 1.02;
    text-transform: uppercase;
    margin: 0;
  }

  .fpd-slide-art {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.75rem 0;
  }

  .fpd-slide-art img {
    width: 170px;
    height: 170px;
    object-fit: contain;
    filter: sepia(0.16) saturate(0.82) contrast(0.97);
  }

  .fpd-slide-foot {
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--ywr-muted, #7a7974);
    margin: 0;
  }

  .fpd-slide-body {
    font-size: 0.94rem;
    line-height: 1.55;
    color: var(--ywr-ink, #1d1d1b);
    margin: 0.75rem 0;
  }

  .fpd-spec-list {
    display: grid;
    gap: 0.45rem;
    font-size: 0.84rem;
    margin: 0;
  }

  .fpd-spec-row {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    padding-top: 0.4rem;
    border-top: 1px solid rgba(29, 29, 27, 0.08);
  }

  .fpd-spec-row span:first-child {
    color: var(--ywr-muted, #7a7974);
    font-weight: 700;
  }

  .fpd-dots {
    display: flex;
    justify-content: center;
    gap: 0.4rem;
    margin: 0.65rem 0 1.25rem;
  }

  .fpd-dot {
    width: 7px;
    height: 7px;
    border-radius: 9999px;
    background: var(--ywr-surface2, #e8e4db);
    transition: width 0.2s ease, background-color 0.2s ease;
  }

  .fpd-dot.is-active {
    width: 18px;
    background: var(--ywr-ink, #1d1d1b);
  }

  /* Compact App Controls */
  .fpd-label {
    display: block;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ywr-muted, #7a7974);
    margin: 0 0 0.45rem;
  }

  .fpd-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 1.1rem;
  }

  .fpd-chip {
    appearance: none;
    background: var(--ywr-surface, #f6f3ef);
    border: 1.5px solid var(--ywr-surface2, #e8e4db);
    border-radius: 9999px;
    padding: 0.55rem 0.95rem;
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    min-height: 42px;
    cursor: pointer;
  }

  .fpd-chip.is-active {
    background: var(--ywr-ink, #1d1d1b);
    border-color: var(--ywr-ink, #1d1d1b);
    color: #ffffff;
  }

  /* Floating Pill CTA */
  .fpd-float-bar {
    position: fixed;
    left: 1rem;
    right: 1rem;
    bottom: calc(1rem + env(safe-area-inset-bottom));
    z-index: 30;
    max-width: 448px;
    margin: 0 auto;
  }

  .fpd-float-btn {
    width: 100%;
    appearance: none;
    border: none;
    border-radius: 9999px;
    background: var(--color-accent, #9c6d12);
    color: #ffffff;
    font-family: inherit;
    font-size: 0.96rem;
    font-weight: 800;
    padding: 0.95rem 1.4rem;
    box-shadow: 0 10px 24px rgba(44, 30, 20, 0.22);
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
  }

  .fpd-float-btn:disabled {
    background: var(--color-success, #1e824c);
  }
</style>

<div class="fpd-app">
  <div class="fpd-shell">
    <div class="fpd-nav">
      <a href="{{ '/shop-fairplay/' | relative_url }}" class="fpd-back">&larr; All Cards</a>
      <span class="fpd-badge">Swipe Cards &harr;</span>
    </div>

    <div class="fpd-carousel" id="fpdCarousel">
      <article class="fpd-slide">
        <div>
          <p class="fpd-slide-kicker">{{ r.category }} &middot; {{ level_info.layman }}</p>
          <h1 class="fpd-slide-title">{{ r.title }}</h1>
        </div>
        <div class="fpd-slide-art">
          <img src="{{ '/images/fairplay-birds/' | append: r.mascot | append: '-transparent.png' | relative_url }}" alt="{{ r.title }}">
        </div>
        <p class="fpd-slide-foot">{{ r.tasting_notes }}</p>
      </article>

      <article class="fpd-slide fpd-slide--kraft">
        <div>
          <p class="fpd-slide-kicker">Origin &amp; Roast</p>
          <h2 class="fpd-slide-title">{{ r.region }}</h2>
          <p class="fpd-slide-body">{{ r.description }}</p>
        </div>
        <div class="fpd-spec-list">
          <div class="fpd-spec-row"><span>Process</span><span>{{ r.processing_method }}</span></div>
          <div class="fpd-spec-row"><span>Origins</span><span>{{ r.origins | join: ", " }}</span></div>
          <div class="fpd-spec-row"><span>Brew</span><span>{{ r.brewing_method }}</span></div>
        </div>
      </article>

      {% if r.fun_fact %}
        <article class="fpd-slide">
          <div>
            <p class="fpd-slide-kicker">Ornithology Field Note</p>
            <h2 class="fpd-slide-title">Mourning Dove</h2>
            <p class="fpd-slide-body">{{ r.fun_fact }}</p>
          </div>
          <p class="fpd-slide-foot">{{ r.title }} &middot; {{ level_info.layman }}</p>
        </article>
      {% endif %}
    </div>

    <div class="fpd-dots" id="fpdDots" aria-hidden="true">
      <span class="fpd-dot is-active"></span>
      <span class="fpd-dot"></span>
      {% if r.fun_fact %}<span class="fpd-dot"></span>{% endif %}
    </div>

    <span class="fpd-label">Bag Size</span>
    <div class="fpd-chips" id="fpdSizes">
      {% for sz in site.data.bag_sizes %}
        {% if r.price[sz.id] %}
          <button type="button"
                  class="fpd-chip{% if sz.id == default_bag_size %} is-active{% endif %}"
                  data-size="{{ sz.id }}"
                  data-price="{{ r.temporary_price[sz.id] | default: r.price[sz.id] }}">
            {{ sz.label }} &middot; ${{ r.temporary_price[sz.id] | default: r.price[sz.id] }}
          </button>
        {% endif %}
      {% endfor %}
    </div>

    <span class="fpd-label">Grind</span>
    <div class="fpd-chips" id="fpdGrinds">
      {% for gr in site.data.grind_levels %}
        <button type="button"
                class="fpd-chip{% if gr.value == default_grind %} is-active{% endif %}"
                data-grind="{{ gr.value }}">
          {{ gr.label }}
        </button>
      {% endfor %}
    </div>
  </div>

  <div class="fpd-float-bar">
    <button type="button" class="fpd-float-btn" id="fpdAtc">
      <span id="fpdAtcLabel">Add {{ default_bag_size }} &middot; {{ default_grind }}</span>
      <span id="fpdAtcPrice">${{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] }}</span>
    </button>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var carousel = document.getElementById('fpdCarousel');
  var dots = document.querySelectorAll('#fpdDots .fpd-dot');
  var activeSize = {{ default_bag_size | jsonify }};
  var activeGrind = {{ default_grind | jsonify }};
  var activePrice = {{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] | jsonify }};
  var atcBtn = document.getElementById('fpdAtc');
  var labelEl = document.getElementById('fpdAtcLabel');
  var priceEl = document.getElementById('fpdAtcPrice');

  carousel.addEventListener('scroll', function () {
    var idx = Math.round(carousel.scrollLeft / (carousel.clientWidth * 0.92));
    dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
  }, { passive: true });

  function syncBtn() {
    labelEl.textContent = 'Add ' + activeSize + ' · ' + activeGrind;
    priceEl.textContent = '$' + activePrice;
  }

  document.querySelectorAll('#fpdSizes .fpd-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpdSizes .fpd-chip').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeSize = btn.dataset.size;
      activePrice = parseFloat(btn.dataset.price);
      syncBtn();
    });
  });

  document.querySelectorAll('#fpdGrinds .fpd-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpdGrinds .fpd-chip').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeGrind = btn.dataset.grind;
      syncBtn();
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
      labelEl.textContent = 'Added to Cart!';
      atcBtn.disabled = true;
      setTimeout(function () {
        syncBtn();
        atcBtn.disabled = false;
      }, 1400);
    } else {
      console.error('ywrAddToCart failed for Morning Ease');
    }
  });
});
</script>

---
layout: default
title: Fair Play Item Preview — Player
permalink: /fairplay-item-yoto/
---

{% assign r = site.roasts | where: "slug", "morning-ease" | first %}
{% assign default_bag_size = site.data.bag_sizes | where: "default", true | map: "id" | first %}
{% assign default_grind = site.data.grind_levels | where: "default", true | map: "value" | first %}
{% assign level_info = site.data.roast_levels[r.roast_level] %}
{% assign roast_pct = r.roast_level | times: 20 %}

<style>
  .fpy-shell {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    color: var(--ywr-ink, #1d1d1b);
    background: var(--ywr-bg, #fcfbfa);
  }

  /* Desktop Frame */
  @media (min-width: 721px) {
    .fpy-shell {
      padding: 2rem 1.5rem 4rem;
    }

    .fpy-player {
      max-width: 960px;
      margin: 0 auto;
      border-radius: 22px;
      overflow: hidden;
      border: 1px solid var(--ywr-surface2, #e8e4db);
      box-shadow: 0 18px 44px rgba(29, 29, 27, 0.1);
      background: var(--ywr-bg, #fcfbfa);
    }

    .fpy-stage {
      display: grid;
      grid-template-columns: 330px 1fr;
      gap: 2.5rem;
      align-items: center;
      padding: 1.75rem 2.5rem 2.5rem;
      background: linear-gradient(
        to bottom,
        var(--ywr-bg, #fcfbfa) 0%,
        var(--ywr-bg, #fcfbfa) 54%,
        var(--ywr-surface2, #e8e4db) 54%,
        var(--ywr-surface2, #e8e4db) 100%
      );
    }

    .fpy-info-btn,
    .fpy-foot-note {
      display: none !important;
    }

    .fpy-card-wrap.is-flipped .fpy-card-inner {
      transform: none;
    }

    .fpy-desktop-details {
      display: block;
      margin-bottom: 2rem;
    }

    .fpy-desktop-desc {
      font-size: 0.96rem;
      line-height: 1.55;
      color: var(--ywr-ink, #1d1d1b);
      margin: 0 0 0.85rem;
    }

    .fpy-desktop-specs {
      display: grid;
      gap: 0.35rem;
      margin: 0;
      font-size: 0.82rem;
      line-height: 1.4;
      color: var(--ywr-muted, #7a7974);
    }

    .fpy-desktop-specs div {
      display: flex;
      gap: 0.45rem;
    }

    .fpy-desktop-specs dt {
      font-weight: 800;
      color: var(--ywr-ink, #1d1d1b);
      flex-shrink: 0;
    }

    .fpy-desktop-specs dd {
      margin: 0;
    }

    .fpy-pill-row {
      justify-content: flex-start;
    }

    .fpy-transport {
      justify-content: flex-start;
    }

    .fpy-foot-note {
      text-align: left;
    }
  }

  /* Mobile-Only Full-Screen App Mode */
  @media (max-width: 720px) {
    .ywr-header,
    .ywr-band-wrap--promo,
    .ywr-footer {
      display: none !important;
    }

    .fpy-player {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
      background: var(--ywr-bg, #fcfbfa);
      overflow-x: hidden;
    }

    .fpy-stage {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: linear-gradient(
        to bottom,
        var(--ywr-bg, #fcfbfa) 0%,
        var(--ywr-bg, #fcfbfa) 34%,
        var(--ywr-surface2, #e8e4db) 34%,
        var(--ywr-surface2, #e8e4db) 100%
      );
      padding: 0.5rem 1.35rem calc(1.25rem + env(safe-area-inset-bottom));
    }

    .fpy-desktop-details {
      display: none;
    }

    .fpy-pill-row {
      justify-content: center;
    }

    .fpy-transport {
      justify-content: center;
    }

    .fpy-foot-note {
      text-align: center;
    }
  }

  /* Shared Top Bar & Roast-Level Scrubber */
  .fpy-top {
    background: var(--ywr-bg, #fcfbfa);
    padding: 0.85rem 1.25rem 0.7rem;
  }

  .fpy-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .fpy-top-item {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    min-width: 0;
  }

  .fpy-thumb {
    width: 38px;
    height: 38px;
    border-radius: 8px;
    background: var(--ywr-surface, #f6f3ef);
    border: 1px solid var(--ywr-surface2, #e8e4db);
    padding: 4px;
    object-fit: contain;
    flex-shrink: 0;
  }

  .fpy-top-meta {
    min-width: 0;
  }

  .fpy-top-title {
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin: 0;
  }

  .fpy-top-sub {
    font-size: 0.75rem;
    color: var(--ywr-muted, #7a7974);
    margin: 0.1rem 0 0;
  }

  .fpy-collapse {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.65rem;
    border-radius: 9999px;
    color: var(--ywr-ink, #1d1d1b);
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: 700;
    flex-shrink: 0;
  }

  .fpy-collapse:hover {
    background: var(--ywr-surface, #f6f3ef);
  }

  .fpy-rule {
    position: relative;
    height: 3px;
    background: var(--ywr-surface2, #e8e4db);
    margin-top: 0.75rem;
    border-radius: 9999px;
  }

  .fpy-rule-fill {
    position: relative;
    height: 100%;
    border-radius: 9999px;
    background: var(--ywr-ink, #1d1d1b);
  }

  .fpy-rule-fill::after {
    content: "";
    position: absolute;
    right: -5px;
    top: 50%;
    transform: translateY(-50%);
    width: 10px;
    height: 10px;
    border-radius: 9999px;
    background: var(--ywr-ink, #1d1d1b);
    box-shadow: 0 0 0 2px var(--ywr-bg, #fcfbfa);
  }

  .fpy-roast-scale {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.35rem;
    font-size: 0.68rem;
    font-weight: 700;
    color: var(--ywr-muted, #7a7974);
  }

  .fpy-roast-scale strong {
    color: var(--ywr-ink, #1d1d1b);
    font-weight: 800;
  }

  .fpy-top-actions {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    flex-shrink: 0;
  }

  .fpy-quick-cart {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--ywr-ink, #1d1d1b);
    text-decoration: none;
    padding: 0.3rem 0.6rem;
    border-radius: 9999px;
    background: var(--ywr-surface, #f6f3ef);
    border: 1px solid var(--ywr-surface2, #e8e4db);
  }

  /* Floating 5:7 Fair Play Card */
  .fpy-card-wrap {
    width: 100%;
    max-width: 330px;
    margin: 0 auto 1.15rem;
    aspect-ratio: 5 / 7;
    perspective: 1100px;
    touch-action: pan-y;
  }

  @media (min-width: 721px) {
    .fpy-card-wrap {
      margin: 0;
    }
  }

  .fpy-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .fpy-card-wrap.is-flipped .fpy-card-inner {
    transform: rotateY(180deg);
  }

  .fpy-face {
    position: absolute;
    inset: 0;
    border-radius: 16px;
    padding: 1.25rem 1.15rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: var(--ywr-surface, #f6f3ef);
    border: 1px solid var(--ywr-surface2, #e8e4db);
    box-shadow: 0 14px 32px rgba(29, 29, 27, 0.16), 0 4px 10px rgba(29, 29, 27, 0.08);
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    box-sizing: border-box;
  }

  .fpy-face--front {
    transform: rotateY(0deg);
  }

  .fpy-face--back {
    transform: rotateY(180deg);
    background: var(--ywr-bg, #fcfbfa);
  }

  .fpy-info-btn {
    position: absolute;
    top: 0.85rem;
    right: 0.85rem;
    z-index: 3;
    width: 30px;
    height: 30px;
    border-radius: 9999px;
    border: 1.5px solid var(--ywr-muted, #7a7974);
    background: rgba(252, 251, 250, 0.92);
    color: var(--ywr-ink, #1d1d1b);
    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .fpy-card-head {
    text-align: center;
    padding: 0.35rem 1.75rem 0;
  }

  .fpy-card-kicker {
    font-size: 0.68rem;
    font-weight: 900;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--ywr-sale, #a63a2b);
    margin: 0 0 0.25rem;
  }

  .fpy-card-title {
    font-family: 'Amatic SC', var(--ywr-display, cursive, sans-serif);
    font-size: 2.35rem;
    font-weight: 700;
    line-height: 1;
    text-transform: uppercase;
    margin: 0;
  }

  .fpy-card-sub {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--ywr-muted, #7a7974);
    margin: 0.25rem 0 0;
  }

  .fpy-card-art {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 0;
    padding: 0.5rem 0;
  }

  .fpy-card-art img {
    width: 82%;
    height: 82%;
    object-fit: contain;
  }

  .fpy-card-foot {
    text-align: center;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--ywr-muted, #7a7974);
  }

  .fpy-back-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    padding: 0.5rem 0;
    overflow-y: auto;
  }

  .fpy-back-desc {
    font-size: 0.88rem;
    line-height: 1.5;
    margin: 0;
  }

  .fpy-back-specs {
    display: grid;
    gap: 0.35rem;
    margin: 0;
    font-size: 0.78rem;
    border-top: 1px solid var(--ywr-surface2, #e8e4db);
    padding-top: 0.55rem;
  }

  .fpy-back-specs div {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .fpy-back-specs dt {
    font-weight: 800;
    color: var(--ywr-muted, #7a7974);
  }

  .fpy-back-specs dd {
    margin: 0;
    text-align: right;
  }

  /* Right / Bottom Controls */
  .fpy-right-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
  }

  .fpy-controls {
    color: var(--ywr-ink, #1d1d1b);
  }

  .fpy-pill-row {
    display: flex;
    gap: 0.4rem;
    padding-bottom: 0.6rem;
    flex-wrap: wrap;
  }

  .fpy-ctrl-pill {
    appearance: none;
    border: 1px solid rgba(29, 29, 27, 0.2);
    background: var(--ywr-bg, #fcfbfa);
    color: var(--ywr-ink, #1d1d1b);
    border-radius: 9999px;
    padding: 0.38rem 0.78rem;
    font-family: inherit;
    font-size: 0.78rem;
    font-weight: 700;
    cursor: pointer;
  }

  .fpy-ctrl-pill.is-active {
    background: var(--ywr-ink, #1d1d1b);
    border-color: var(--ywr-ink, #1d1d1b);
    color: var(--ywr-bg, #fcfbfa);
  }

  .fpy-transport {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 0.4rem 0 0.75rem;
  }

  .fpy-qty-btn {
    appearance: none;
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    border: 1.5px solid rgba(29, 29, 27, 0.28);
    background: var(--ywr-bg, #fcfbfa);
    color: var(--ywr-ink, #1d1d1b);
    font-size: 1.2rem;
    font-weight: 700;
    cursor: pointer;
  }

  .fpy-play-cta {
    appearance: none;
    min-width: 175px;
    height: 54px;
    border-radius: 9999px;
    border: none;
    background: var(--ywr-ink, #1d1d1b);
    color: var(--ywr-bg, #fcfbfa);
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 800;
    padding: 0 1.35rem;
    box-shadow: 0 6px 18px rgba(29, 29, 27, 0.16);
    cursor: pointer;
  }

  .fpy-play-cta:disabled {
    background: var(--color-success, #1e824c);
    color: #ffffff;
  }

  .fpy-foot-note {
    font-size: 0.74rem;
    color: var(--ywr-muted, #7a7974);
    margin: 0;
  }
</style>

<div class="fpy-shell">
  <div class="fpy-player">
    <div class="fpy-top">
      <div class="fpy-top-row">
        <div class="fpy-top-item">
          <img src="{{ '/images/ywr-birds/' | append: r.mascot | append: '-transparent.png' | relative_url }}" alt="" class="fpy-thumb">
          <div class="fpy-top-meta">
            <p class="fpy-top-title">{{ r.title }}</p>
            <p class="fpy-top-sub">{{ r.region }} &middot; {{ level_info.layman }}</p>
          </div>
        </div>
        <div class="fpy-top-actions">
          <a href="{{ '/cart/' | relative_url }}" class="fpy-quick-cart">Cart (<span class="ywr-cart-count">0</span>)</a>
          <a href="{{ '/shop-fairplay/' | relative_url }}" class="fpy-collapse" aria-label="Back to Fair Play Deck">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="4 14 10 14 10 20"/>
              <polyline points="20 10 14 10 14 4"/>
              <line x1="14" y1="10" x2="21" y2="3"/>
              <line x1="3" y1="21" x2="10" y2="14"/>
            </svg>
          </a>
        </div>
      </div>

      <div class="fpy-rule" role="img" aria-label="Roast level {{ r.roast_level }} of 5: {{ level_info.layman }}">
        <div class="fpy-rule-fill" style="width: {{ roast_pct }}%;"></div>
      </div>
      <div class="fpy-roast-scale">
        <span>Light</span>
        <strong>{{ level_info.layman }} ({{ r.roast_level }}/5)</strong>
        <span>Dark</span>
      </div>
    </div>

    <div class="fpy-stage">
      <div class="fpy-card-wrap" id="fpyCard">
        <div class="fpy-card-inner">
          <div class="fpy-face fpy-face--front">
            <button type="button" class="fpy-info-btn" data-flip-btn aria-label="Flip card for roast details">i</button>
            <div class="fpy-card-head">
              <p class="fpy-card-kicker">{{ r.category }}</p>
              <h1 class="fpy-card-title">{{ r.title }}</h1>
              <p class="fpy-card-sub">{{ level_info.layman }} &middot; {{ r.processing_method }}</p>
            </div>
            <div class="fpy-card-art">
              <img src="{{ '/images/ywr-birds/' | append: r.mascot | append: '-transparent.png' | relative_url }}" alt="{{ r.title }}">
            </div>
            <div class="fpy-card-foot">{{ r.tasting_notes }}</div>
          </div>

          <div class="fpy-face fpy-face--back">
            <button type="button" class="fpy-info-btn" data-flip-btn aria-label="Flip card to front">&times;</button>
            <div class="fpy-card-head">
              <p class="fpy-card-kicker">{{ r.category }} &middot; {{ level_info.layman }}</p>
              <h2 class="fpy-card-title">{{ r.title }}</h2>
            </div>
            <div class="fpy-back-body">
              <p class="fpy-back-desc">{{ r.description }}</p>
              <dl class="fpy-back-specs">
                <div><dt>Origins</dt><dd>{{ r.origins | join: ", " }}</dd></div>
                <div><dt>Process</dt><dd>{{ r.processing_method }}</dd></div>
                <div><dt>Brew</dt><dd>{{ r.brewing_method }}</dd></div>
                {% if r.fun_fact %}
                  <div><dt>Bird</dt><dd>{{ r.fun_fact }}</dd></div>
                {% endif %}
              </dl>
            </div>
            <div class="fpy-card-foot">Click &times; or swipe to flip back</div>
          </div>
        </div>
      </div>

      <div class="fpy-right-col">
        <div class="fpy-desktop-details">
          <p class="fpy-desktop-desc">{{ r.description }}</p>
          <dl class="fpy-desktop-specs">
            <div><dt>Origins:</dt><dd>{{ r.origins | join: ", " }}</dd></div>
            <div><dt>Process:</dt><dd>{{ r.processing_method }}</dd></div>
            <div><dt>Brewing:</dt><dd>{{ r.brewing_method }}</dd></div>
            {% if r.fun_fact %}
              <div><dt>Field Note:</dt><dd>{{ r.fun_fact }}</dd></div>
            {% endif %}
          </dl>
        </div>

        <div class="fpy-controls">
          <div class="fpy-pill-row" id="fpySizes" role="group" aria-label="Bag size">
            {% for sz in site.data.bag_sizes %}
              {% if r.price[sz.id] %}
                <button type="button"
                        class="fpy-ctrl-pill{% if sz.id == default_bag_size %} is-active{% endif %}"
                        data-size="{{ sz.id }}"
                        data-price="{{ r.temporary_price[sz.id] | default: r.price[sz.id] }}">
                  {{ sz.label }} &middot; ${{ r.temporary_price[sz.id] | default: r.price[sz.id] }}
                </button>
              {% endif %}
            {% endfor %}
          </div>

          <div class="fpy-pill-row" id="fpyGrinds" role="group" aria-label="Grind">
            {% for gr in site.data.grind_levels %}
              <button type="button"
                      class="fpy-ctrl-pill{% if gr.value == default_grind %} is-active{% endif %}"
                      data-grind="{{ gr.value }}">
                {{ gr.label }}
              </button>
            {% endfor %}
          </div>

          <div class="fpy-transport">
            <button type="button" class="fpy-qty-btn" id="fpyMinus" aria-label="Decrease quantity">&minus;</button>
            <button type="button" class="fpy-play-cta" id="fpyAtc">
              Add <span id="fpyQtyLabel">1</span> &middot; $<span id="fpyPriceLabel">{{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] }}</span>
            </button>
            <button type="button" class="fpy-qty-btn" id="fpyPlus" aria-label="Increase quantity">+</button>
          </div>

          <p class="fpy-foot-note">Click (i) or swipe the card for roast details</p>
        </div>
      </div>
    </div>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var card = document.getElementById('fpyCard');
  var activeSize = {{ default_bag_size | jsonify }};
  var activeGrind = {{ default_grind | jsonify }};
  var activePrice = {{ r.temporary_price[default_bag_size] | default: r.price[default_bag_size] | jsonify }};
  var qty = 1;
  var atcBtn = document.getElementById('fpyAtc');
  var qtyLabel = document.getElementById('fpyQtyLabel');
  var priceLabel = document.getElementById('fpyPriceLabel');

  function syncPlayer() {
    qtyLabel.textContent = qty;
    priceLabel.textContent = activePrice * qty;
  }

  document.querySelectorAll('[data-flip-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      card.classList.toggle('is-flipped');
    });
  });

  var startX = 0;
  var startY = 0;
  card.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  card.addEventListener('touchend', function (e) {
    if (e.changedTouches.length !== 1) return;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      card.classList.toggle('is-flipped');
    }
  }, { passive: true });

  document.querySelectorAll('#fpySizes .fpy-ctrl-pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpySizes .fpy-ctrl-pill').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeSize = btn.dataset.size;
      activePrice = parseFloat(btn.dataset.price);
      syncPlayer();
    });
  });

  document.querySelectorAll('#fpyGrinds .fpy-ctrl-pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fpyGrinds .fpy-ctrl-pill').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeGrind = btn.dataset.grind;
      syncPlayer();
    });
  });

  document.getElementById('fpyMinus').addEventListener('click', function () {
    if (qty > 1) {
      qty -= 1;
      syncPlayer();
    }
  });

  document.getElementById('fpyPlus').addEventListener('click', function () {
    qty += 1;
    syncPlayer();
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
      var origHtml = atcBtn.innerHTML;
      atcBtn.textContent = 'Added to Cart!';
      atcBtn.disabled = true;
      setTimeout(function () {
        atcBtn.innerHTML = origHtml;
        atcBtn.disabled = false;
        qtyLabel = document.getElementById('fpyQtyLabel');
        priceLabel = document.getElementById('fpyPriceLabel');
        syncPlayer();
      }, 1400);
    } else {
      console.error('ywrAddToCart failed for Morning Ease');
    }
  });
});
</script>

---
layout: default
title: Shop (Retro Diner)
permalink: /shop-diner/
---

<style>
  .diner-wrap {
    max-width: 78rem;
    margin: 0 auto;
    padding: 1.5rem 1.25rem 5rem;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    color: #261812;
  }

  .diner-sign {
    background: #d9381e;
    color: #fff9ed;
    border: 3px solid #261812;
    border-radius: 20px;
    padding: 2rem 1.5rem;
    text-align: center;
    box-shadow: 6px 6px 0 #261812;
    margin-bottom: 2.25rem;
    position: relative;
  }

  .diner-sign-badge {
    display: inline-block;
    background: #eab308;
    color: #261812;
    border: 2px solid #261812;
    border-radius: 999px;
    padding: 0.22rem 0.85rem;
    font-size: 0.75rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 0.75rem;
  }

  .diner-title {
    font-size: clamp(2.2rem, 5.5vw, 3.8rem);
    font-weight: 900;
    letter-spacing: -0.03em;
    line-height: 1.05;
    margin: 0 0 0.5rem 0;
    text-shadow: 3px 3px 0 #261812;
  }

  .diner-subtitle {
    font-size: 1rem;
    color: #ffe8d6;
    max-width: 34rem;
    margin: 0 auto;
    font-weight: 500;
  }

  .diner-filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.6rem;
    margin-bottom: 2.5rem;
  }

  .diner-filter-btn {
    appearance: none;
    background: #fff9ed;
    color: #261812;
    border: 2.5px solid #261812;
    border-radius: 10px;
    padding: 0.45rem 1rem;
    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 800;
    cursor: pointer;
    box-shadow: 3px 3px 0 #261812;
    transition: transform 0.12s ease, background-color 0.12s ease;
  }

  .diner-filter-btn:hover {
    background: #fef08a;
    transform: translate(-1px, -1px);
  }

  .diner-filter-btn.is-active {
    background: #0f766e;
    color: #fff9ed;
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 #261812;
  }

  .diner-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem 1.75rem;
  }

  @media (max-width: 960px) {
    .diner-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 620px) {
    .diner-grid { grid-template-columns: 1fr; }
  }

  .diner-card {
    background: #fff9ed;
    border: 2.5px solid #261812;
    border-radius: 18px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    box-shadow: 5px 5px 0 #261812;
    transition: transform 0.18s ease, box-shadow 0.18s ease;
  }

  .diner-card:hover {
    transform: translate(-2px, -4px);
    box-shadow: 8px 8px 0 #0f766e;
    text-decoration: none;
    color: inherit;
  }

  .diner-card[hidden] {
    display: none;
  }

  .diner-card-band {
    background: #0f766e;
    color: #fff9ed;
    padding: 0.5rem 1.1rem;
    border-bottom: 2.5px solid #261812;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .diner-card-band--blend { background: #b45309; }
  .diner-card-band--seasonal { background: #d9381e; }

  .diner-stage {
    height: 162px;
    background: #ffffff;
    border-bottom: 2px dashed rgba(38, 24, 18, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .diner-bird-svg {
    width: 140px;
    height: 140px;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .diner-card:hover .diner-bird-svg {
    transform: scale(1.07) rotate(2deg);
  }

  .diner-body {
    padding: 1.2rem 1.25rem 1.25rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .diner-title-card {
    font-size: 1.28rem;
    font-weight: 900;
    letter-spacing: -0.02em;
    margin: 0 0 0.35rem 0;
  }

  .diner-desc {
    font-size: 0.9rem;
    color: #5c463b;
    line-height: 1.45;
    margin: 0 0 0.85rem 0;
  }

  .diner-notes {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-bottom: 1.15rem;
  }

  .diner-note {
    font-size: 0.74rem;
    font-weight: 700;
    color: #261812;
    background: #fde68a;
    border: 1.5px solid #261812;
    padding: 0.16rem 0.5rem;
    border-radius: 6px;
  }

  .diner-footer {
    margin-top: auto;
    padding-top: 0.85rem;
    border-top: 2px solid #261812;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .diner-price {
    font-size: 1.2rem;
    font-weight: 900;
  }

  .diner-price s {
    color: #9c8678;
    font-weight: 500;
    font-size: 0.92rem;
    margin-right: 0.3rem;
  }

  .diner-price-sale {
    color: #d9381e;
  }

  .diner-cta {
    font-size: 0.8rem;
    font-weight: 800;
    text-transform: uppercase;
    background: #eab308;
    color: #261812;
    border: 2px solid #261812;
    border-radius: 8px;
    padding: 0.28rem 0.7rem;
  }
</style>

<div class="diner-wrap">
  <header class="diner-sign">
    <span class="diner-sign-badge">Hot &amp; Fresh Daily</span>
    <h1 class="diner-title">Early Bird Coffee Bar</h1>
    <p class="diner-subtitle">Mid-century matchbook birds, diner mugs, and small-batch roasts.</p>
  </header>

  <div class="diner-filters" role="group" aria-label="Filter coffees by category">
    <button type="button" class="diner-filter-btn is-active" data-filter="all">All Specials</button>
    <button type="button" class="diner-filter-btn" data-filter="single origin">Single Origin</button>
    <button type="button" class="diner-filter-btn" data-filter="blend">Blends</button>
    <button type="button" class="diner-filter-btn" data-filter="seasonal">Seasonal</button>
  </div>

  {% assign all_roasts = site.roasts | sort: "order" %}
  {% assign visible_index = 0 %}

  <div class="diner-grid" id="diner-shop-grid">
    {% for r in all_roasts %}
      {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}
        {% continue %}
      {% endif %}

      {% assign bird_variant = visible_index | modulo: 4 %}
      {% assign visible_index = visible_index | plus: 1 %}
      {% assign level_info = site.data.roast_levels[r.roast_level] %}
      {% assign cat_slug = r.category | downcase %}

      <a href="{{ r.url | relative_url }}" class="diner-card" data-category="{{ cat_slug }}">
        <div class="diner-card-band {% if cat_slug == 'blend' %}diner-card-band--blend{% elsif cat_slug == 'seasonal' %}diner-card-band--seasonal{% endif %}">
          <span>{{ r.category }}</span>
          {% if r.status == "low_stock" %}
            <span>Low Stock!</span>
          {% elsif level_info %}
            <span>{{ level_info.layman }}</span>
          {% endif %}
        </div>

        <div class="diner-stage">
          {% case bird_variant %}
            {% when 0 %}
              <!-- Mid-century Atomic Teal Bird with Diner Mug -->
              <svg class="diner-bird-svg" viewBox="0 0 140 140" fill="none" aria-hidden="true">
                <!-- Starburst -->
                <path d="M24 30 L27 38 L35 41 L27 44 L24 52 L21 44 L13 41 L21 38 Z" fill="#EAB308"/>
                <!-- Tail -->
                <path d="M34 86 L12 72 L24 94 Z" fill="#D9381E" stroke="#261812" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Geometric body -->
                <path d="M34 84 C34 50, 74 36, 98 58 C108 68, 96 98, 66 98 C48 98, 34 92, 34 84 Z" fill="#0F766E" stroke="#261812" stroke-width="2.8"/>
                <!-- Cream breast -->
                <path d="M72 50 C88 54, 98 68, 92 86 C78 90, 68 82, 72 50 Z" fill="#FFF9ED" stroke="#261812" stroke-width="2"/>
                <!-- Wing -->
                <path d="M44 74 C44 58, 68 58, 68 78 C60 86, 46 84, 44 74 Z" fill="#EAB308" stroke="#261812" stroke-width="2.5"/>
                <!-- Eye & Beak -->
                <circle cx="84" cy="60" r="4.5" fill="#FFFFFF" stroke="#261812" stroke-width="2"/>
                <circle cx="85" cy="60" r="2" fill="#261812"/>
                <path d="M98 58 L116 62 L98 68 Z" fill="#D9381E" stroke="#261812" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Legs & Diner Mug -->
                <path d="M58 98 L56 116 M51 116 L61 116 M74 98 L76 116 M71 116 L81 116" stroke="#261812" stroke-width="2.6" stroke-linecap="round"/>
                <rect x="98" y="96" width="18" height="20" rx="3" fill="#FFF9ED" stroke="#261812" stroke-width="2.5"/>
                <path d="M116 101 C122 101, 122 111, 116 111" stroke="#261812" stroke-width="2.5"/>
                <path d="M103 91 Q101 86 104 82 M110 91 Q108 86 111 82" stroke="#D9381E" stroke-width="2" stroke-linecap="round"/>
              </svg>

            {% when 1 %}
              <!-- Mid-century Cherry Red Rooster/Finch -->
              <svg class="diner-bird-svg" viewBox="0 0 140 140" fill="none" aria-hidden="true">
                <circle cx="110" cy="34" r="5" fill="#0F766E" opacity="0.25"/>
                <!-- Comb -->
                <path d="M68 42 C66 32, 74 30, 76 38 C78 28, 88 30, 86 42 Z" fill="#EAB308" stroke="#261812" stroke-width="2.4" stroke-linejoin="round"/>
                <!-- Tail -->
                <path d="M36 82 L14 66 L26 88 L16 98 L40 94 Z" fill="#0F766E" stroke="#261812" stroke-width="2.5" stroke-linejoin="round"/>
                <ellipse cx="68" cy="76" rx="30" ry="26" fill="#D9381E" stroke="#261812" stroke-width="2.8"/>
                <path d="M52 72 C52 56, 74 58, 74 78 C66 88, 52 84, 52 72 Z" fill="#FFF9ED" stroke="#261812" stroke-width="2.4"/>
                <circle cx="83" cy="60" r="4.5" fill="#FFFFFF" stroke="#261812" stroke-width="2"/>
                <circle cx="84" cy="60" r="2" fill="#261812"/>
                <path d="M97 60 L114 63 L97 69 Z" fill="#EAB308" stroke="#261812" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M62 101 L60 118 M55 118 L65 118 M76 101 L78 118 M73 118 L83 118" stroke="#261812" stroke-width="2.6" stroke-linecap="round"/>
              </svg>

            {% when 2 %}
              <!-- Mid-century Mustard Roadrunner/Songbird -->
              <svg class="diner-bird-svg" viewBox="0 0 140 140" fill="none" aria-hidden="true">
                <path d="M30 84 L12 74 L24 94 Z" fill="#0F766E" stroke="#261812" stroke-width="2.5" stroke-linejoin="round"/>
                <ellipse cx="68" cy="78" rx="31" ry="25" fill="#EAB308" stroke="#261812" stroke-width="2.8"/>
                <path d="M46 72 C46 56, 70 58, 70 78 C62 86, 48 84, 46 72 Z" fill="#D9381E" stroke="#261812" stroke-width="2.4"/>
                <path d="M72 48 L66 32 L78 40 L84 30 L84 48" fill="#0F766E" stroke="#261812" stroke-width="2.4" stroke-linejoin="round"/>
                <circle cx="84" cy="61" r="4.5" fill="#FFFFFF" stroke="#261812" stroke-width="2"/>
                <circle cx="85" cy="61" r="2" fill="#261812"/>
                <path d="M98 61 L115 58 L99 69 Z" fill="#261812"/>
                <path d="M62 102 L60 118 M55 118 L65 118 M76 102 L78 118 M73 118 L83 118" stroke="#261812" stroke-width="2.6" stroke-linecap="round"/>
              </svg>

            {% else %}
              <!-- Mid-century Espresso Owl -->
              <svg class="diner-bird-svg" viewBox="0 0 140 140" fill="none" aria-hidden="true">
                <path d="M44 46 L36 28 L56 38 Z" fill="#D9381E" stroke="#261812" stroke-width="2.4" stroke-linejoin="round"/>
                <path d="M96 46 L104 28 L84 38 Z" fill="#D9381E" stroke="#261812" stroke-width="2.4" stroke-linejoin="round"/>
                <ellipse cx="70" cy="76" rx="30" ry="32" fill="#5C3A28" stroke="#261812" stroke-width="2.8"/>
                <ellipse cx="70" cy="88" rx="18" ry="15" fill="#FFF9ED" stroke="#261812" stroke-width="2"/>
                <circle cx="58" cy="58" r="10" fill="#EAB308" stroke="#261812" stroke-width="2.4"/>
                <circle cx="82" cy="58" r="10" fill="#EAB308" stroke="#261812" stroke-width="2.4"/>
                <circle cx="58" cy="58" r="4" fill="#261812"/>
                <circle cx="82" cy="58" r="4" fill="#261812"/>
                <path d="M66 64 L74 64 L70 72 Z" fill="#D9381E" stroke="#261812" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M60 107 L58 118 M80 107 L82 118" stroke="#EAB308" stroke-width="3" stroke-linecap="round"/>
              </svg>
          {% endcase %}
        </div>

        <div class="diner-body">
          <h2 class="diner-title-card">{{ r.card_title | default: r.title }}</h2>
          {% if r.descriptor %}
            <p class="diner-desc">{{ r.descriptor }}</p>
          {% endif %}

          {% if r.tasting_notes %}
            {% assign notes_list = r.tasting_notes | split: ", " %}
            <div class="diner-notes">
              {% for note in notes_list limit:3 %}
                <span class="diner-note">{{ note }}</span>
              {% endfor %}
            </div>
          {% endif %}

          <div class="diner-footer">
            <div class="diner-price">
              {% if r.temporary_price and r.temporary_price["12oz"] %}
                <s>${{ r.price["12oz"] }}</s>
                <span class="diner-price-sale">${{ r.temporary_price["12oz"] }}</span>
              {% else %}
                <span>${{ r.price["12oz"] }}</span>
              {% endif %}
            </div>
            <span class="diner-cta">Order Up &rarr;</span>
          </div>
        </div>
      </a>
    {% endfor %}
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.diner-filter-btn');
    var cards = document.querySelectorAll('#diner-shop-grid .diner-card');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        cards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          if (filter === 'all' || cat === filter) card.removeAttribute('hidden');
          else card.setAttribute('hidden', '');
        });
      });
    });
  });
</script>

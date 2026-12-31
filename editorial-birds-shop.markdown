---
layout: default
title: Shop (Editorial Cut-Paper Birds)
permalink: /shop-editorial-birds/
---

<style>
  .ed-wrap {
    max-width: 74rem;
    margin: 0 auto;
    padding: 2rem 1.5rem 6rem;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    color: #2c1e16;
  }

  .ed-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    border-bottom: 1px solid rgba(44, 30, 22, 0.14);
    padding-bottom: 2rem;
    margin-bottom: 2.25rem;
  }

  .ed-kicker {
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #9a6b2f;
    margin-bottom: 0.65rem;
  }

  .ed-title-row {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .ed-title {
    font-family: var(--font-serif, Georgia, serif);
    font-size: clamp(2.4rem, 5vw, 3.75rem);
    font-weight: 400;
    letter-spacing: -0.02em;
    line-height: 1.05;
    margin: 0;
    color: #2c1e16;
  }

  .ed-subtitle {
    font-size: 0.98rem;
    color: #6d5b4f;
    max-width: 26rem;
    margin: 0;
    line-height: 1.55;
  }

  .ed-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    margin-bottom: 3rem;
  }

  .ed-filter-btn {
    appearance: none;
    background: none;
    border: none;
    border-bottom: 1.5px solid transparent;
    padding: 0.25rem 0;
    font-family: inherit;
    font-size: 0.88rem;
    font-weight: 500;
    color: #7c695c;
    cursor: pointer;
    transition: color 0.15s ease, border-color 0.15s ease;
  }

  .ed-filter-btn:hover {
    color: #2c1e16;
  }

  .ed-filter-btn.is-active {
    color: #2c1e16;
    font-weight: 600;
    border-bottom-color: #c85a3b;
  }

  .ed-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3.25rem 2.5rem;
  }

  @media (max-width: 960px) {
    .ed-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 2.75rem 2rem;
    }
  }

  @media (max-width: 600px) {
    .ed-grid {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }
  }

  .ed-card {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid rgba(44, 30, 22, 0.12);
    transition: border-color 0.2s ease;
  }

  .ed-card:hover {
    border-bottom-color: rgba(44, 30, 22, 0.45);
    text-decoration: none;
    color: inherit;
  }

  .ed-card[hidden] {
    display: none;
  }

  .ed-illustration {
    height: 150px;
    display: flex;
    align-items: flex-end;
    justify-content: flex-start;
    margin-bottom: 1.1rem;
    position: relative;
  }

  .ed-bird-svg {
    width: 144px;
    height: 144px;
    overflow: visible;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .ed-card:hover .ed-bird-svg {
    transform: translateY(-3px);
  }

  .ed-meta {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #8c7666;
    margin-bottom: 0.45rem;
  }

  .ed-meta-dot {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: #c2b2a4;
  }

  .ed-stock {
    color: #b84a2d;
  }

  .ed-card-title {
    font-family: var(--font-serif, Georgia, serif);
    font-size: 1.45rem;
    font-weight: 400;
    line-height: 1.2;
    letter-spacing: -0.01em;
    margin: 0 0 0.45rem 0;
    color: #2c1e16;
  }

  .ed-desc {
    font-size: 0.92rem;
    color: #6d5b4f;
    line-height: 1.5;
    margin: 0 0 0.65rem 0;
  }

  .ed-notes {
    font-size: 0.82rem;
    color: #8a7567;
    font-style: italic;
    margin: 0 0 1.25rem 0;
  }

  .ed-footer {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }

  .ed-price {
    font-size: 1.05rem;
    font-weight: 600;
    color: #2c1e16;
  }

  .ed-price s {
    color: #a69588;
    font-weight: 400;
    font-size: 0.9rem;
    margin-right: 0.35rem;
  }

  .ed-price-sale {
    color: #b84a2d;
  }

  .ed-arrow {
    font-size: 0.84rem;
    font-weight: 500;
    color: #8c7666;
    transition: transform 0.2s ease, color 0.2s ease;
  }

  .ed-card:hover .ed-arrow {
    color: #2c1e16;
    transform: translateX(3px);
  }
</style>

<div class="ed-wrap">
  <header class="ed-header">
    <span class="ed-kicker">Roasted to Order &bull; Cut-Paper Flock</span>
    <div class="ed-title-row">
      <h1 class="ed-title">Current Coffees</h1>
      <p class="ed-subtitle">Lineless, mid-century paper-cut birds—playful in posture, quiet on the page.</p>
    </div>
  </header>

  <nav class="ed-filters" aria-label="Filter coffees by category">
    <button type="button" class="ed-filter-btn is-active" data-filter="all">All</button>
    <button type="button" class="ed-filter-btn" data-filter="single origin">Single Origin</button>
    <button type="button" class="ed-filter-btn" data-filter="blend">Blends</button>
    <button type="button" class="ed-filter-btn" data-filter="seasonal">Seasonal</button>
  </nav>

  {% assign all_roasts = site.roasts | sort: "order" %}
  {% assign visible_index = 0 %}

  <div class="ed-grid" id="ed-shop-grid">
    {% for r in all_roasts %}
      {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}
        {% continue %}
      {% endif %}

      {% assign bird_variant = visible_index | modulo: 6 %}
      {% assign visible_index = visible_index | plus: 1 %}
      {% assign level_info = site.data.roast_levels[r.roast_level] %}
      {% assign cat_slug = r.category | downcase %}

      <a href="{{ r.url | relative_url }}" class="ed-card" data-category="{{ cat_slug }}">
        <div class="ed-illustration">
          {% case bird_variant %}
            {% when 0 %}
              <!-- Bird 0: Lineless Charley-Harper-style Yellow-Winged Bird eyeing a coffee bean -->
              <svg class="ed-bird-svg" viewBox="0 0 150 140" fill="none" aria-hidden="true">
                <!-- Soft paper backdrop -->
                <circle cx="56" cy="76" r="42" fill="#F4EDE1"/>
                <!-- Tail -->
                <polygon points="34,88 10,104 20,112 42,96" fill="#3B281E"/>
                <!-- Body -->
                <path d="M36 86 C36 52, 68 38, 92 52 C102 58, 102 74, 88 88 C74 102, 46 100, 36 86 Z" fill="#3B281E"/>
                <!-- Warm cream belly -->
                <path d="M62 66 C76 62, 92 68, 88 86 C76 98, 56 96, 52 84 C54 74, 58 68, 62 66 Z" fill="#E8DCCB"/>
                <!-- Golden wing -->
                <path d="M40 78 C42 60, 66 56, 72 74 C64 86, 46 86, 40 78 Z" fill="#D49A3A"/>
                <!-- Eye & Beak -->
                <circle cx="84" cy="54" r="3" fill="#FBF9F5"/>
                <circle cx="84.5" cy="54" r="1.4" fill="#2C1E16"/>
                <polygon points="96,52 114,56 95,61" fill="#C85A3B"/>
                <!-- Floating coffee bean it's eyeing -->
                <ellipse cx="125" cy="58" rx="6" ry="4.5" transform="rotate(-20 125 58)" fill="#5C3D2E"/>
                <path d="M121 59 Q125 56 129 57" stroke="#FBF9F5" stroke-width="1.2" stroke-linecap="round"/>
                <!-- Slender legs -->
                <path d="M58 96 L56 122 M68 96 L71 122" stroke="#9A6B2F" stroke-width="2" stroke-linecap="round"/>
              </svg>

            {% when 1 %}
              <!-- Bird 1: Tall, slightly snooty Heron/Crane with tiny espresso cup -->
              <svg class="ed-bird-svg" viewBox="0 0 150 140" fill="none" aria-hidden="true">
                <ellipse cx="64" cy="84" rx="38" ry="34" fill="#EAEFE8"/>
                <!-- Slender legs -->
                <path d="M58 96 L56 126 M66 96 L69 126" stroke="#C85A3B" stroke-width="2" stroke-linecap="round"/>
                <!-- Body -->
                <ellipse cx="60" cy="82" rx="22" ry="15" transform="rotate(-12 60 82)" fill="#5C7C99"/>
                <!-- Wing -->
                <path d="M40 80 C44 68, 68 68, 72 82 C62 88, 46 88, 40 80 Z" fill="#46637D"/>
                <!-- Long S-neck & head -->
                <path d="M72 78 C78 60, 68 42, 76 32 C82 26, 92 28, 92 36 C92 42, 84 44, 82 54 C80 66, 82 78, 72 82 Z" fill="#5C7C99"/>
                <!-- Plume -->
                <path d="M76 30 C68 24, 62 28, 60 32" stroke="#3B281E" stroke-width="2" stroke-linecap="round"/>
                <!-- Eye & Long Beak -->
                <circle cx="85" cy="34" r="2.2" fill="#FBF9F5"/>
                <circle cx="85.5" cy="34" r="1" fill="#2C1E16"/>
                <polygon points="92,34 118,37 91,39" fill="#D49A3A"/>
                <!-- Tiny espresso cup on ground -->
                <path d="M98 114 L112 114 L110 126 L100 126 Z" fill="#C85A3B"/>
                <path d="M103 108 Q102 103 105 100 M108 108 Q107 103 110 100" stroke="#A69588" stroke-width="1.3" stroke-linecap="round"/>
              </svg>

            {% when 2 %}
              <!-- Bird 2: Round, puffed-up Terracotta Wren with cocked tail -->
              <svg class="ed-bird-svg" viewBox="0 0 150 140" fill="none" aria-hidden="true">
                <circle cx="64" cy="78" r="40" fill="#F5EAE4"/>
                <!-- Cocked tail -->
                <polygon points="36,78 16,48 26,44 44,72" fill="#8C3B26"/>
                <!-- Plump body -->
                <circle cx="64" cy="80" r="28" fill="#C85A3B"/>
                <!-- Cream breast -->
                <path d="M56 76 C70 72, 88 78, 86 96 C74 106, 54 102, 52 90 Z" fill="#F3ECE0"/>
                <!-- Wing -->
                <path d="M40 76 C40 62, 62 62, 64 78 C56 86, 44 86, 40 76 Z" fill="#A4452B"/>
                <!-- Eyebrow & Eye -->
                <path d="M68 62 Q76 58 83 62" stroke="#F3ECE0" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="76" cy="67" r="2.2" fill="#2C1E16"/>
                <!-- Beak -->
                <polygon points="90,68 104,66 91,73" fill="#D49A3A"/>
                <!-- Legs -->
                <path d="M58 106 L57 124 M69 106 L70 124" stroke="#3B281E" stroke-width="2" stroke-linecap="round"/>
              </svg>

            {% when 3 %}
              <!-- Bird 3: Sleek Olive Songbird looking back over its shoulder -->
              <svg class="ed-bird-svg" viewBox="0 0 150 140" fill="none" aria-hidden="true">
                <circle cx="66" cy="78" r="39" fill="#EEF1E8"/>
                <!-- Tail -->
                <polygon points="84,92 114,106 108,114 78,98" fill="#4D5C3E"/>
                <!-- Body facing right, head turned left -->
                <ellipse cx="66" cy="82" rx="28" ry="20" transform="rotate(12 66 82)" fill="#6E7F5B"/>
                <!-- Breast -->
                <path d="M42 74 C44 92, 64 102, 82 96 C74 82, 56 76, 42 74 Z" fill="#E3D7C3"/>
                <!-- Head turned back -->
                <circle cx="52" cy="56" r="15" fill="#6E7F5B"/>
                <circle cx="46" cy="54" r="2.4" fill="#FBF9F5"/>
                <circle cx="45.5" cy="54" r="1.2" fill="#2C1E16"/>
                <polygon points="38,54 24,57 38,60" fill="#D49A3A"/>
                <!-- Wing -->
                <path d="M56 74 C64 66, 86 72, 88 86 C76 92, 60 86, 56 74 Z" fill="#546344"/>
                <!-- Legs -->
                <path d="M58 100 L56 124 M68 100 L70 124" stroke="#3B281E" stroke-width="2" stroke-linecap="round"/>
              </svg>

            {% when 4 %}
              <!-- Bird 4: Two tiny lineless birds gossiping on a twig -->
              <svg class="ed-bird-svg" viewBox="0 0 150 140" fill="none" aria-hidden="true">
                <circle cx="68" cy="78" r="42" fill="#F4EDE1"/>
                <!-- Twig -->
                <line x1="16" y1="114" x2="128" y2="110" stroke="#9A6B2F" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Left bird (Ochre) -->
                <path d="M36 96 L20 108 L26 112 L42 100 Z" fill="#B57E28"/>
                <circle cx="48" cy="86" r="19" fill="#D49A3A"/>
                <path d="M34 84 C36 74, 52 74, 52 88 C46 94, 36 92, 34 84 Z" fill="#B57E28"/>
                <circle cx="57" cy="80" r="2" fill="#2C1E16"/>
                <polygon points="66,80 75,82 66,85" fill="#C85A3B"/>
                <path d="M46 105 L45 113 M52 105 L53 113" stroke="#3B281E" stroke-width="1.8" stroke-linecap="round"/>
                <!-- Right bird (Slate) leaning in -->
                <path d="M104 94 L122 104 L116 110 L98 100 Z" fill="#46637D"/>
                <circle cx="94" cy="84" r="18" fill="#5C7C99"/>
                <path d="M90 82 C92 72, 108 72, 106 86 C100 92, 92 90, 90 82 Z" fill="#46637D"/>
                <circle cx="84" cy="78" r="2" fill="#2C1E16"/>
                <polygon points="77,78 69,80 77,83" fill="#D49A3A"/>
                <path d="M90 102 L89 111 M96 102 L97 111" stroke="#3B281E" stroke-width="1.8" stroke-linecap="round"/>
              </svg>

            {% else %}
              <!-- Bird 5: Lineless Night Owl with geometric feather chest -->
              <svg class="ed-bird-svg" viewBox="0 0 150 140" fill="none" aria-hidden="true">
                <circle cx="64" cy="76" r="42" fill="#EFEAE3"/>
                <!-- Ear tufts -->
                <polygon points="44,44 36,26 56,36" fill="#5C4438"/>
                <polygon points="84,44 92,26 72,36" fill="#5C4438"/>
                <!-- Body -->
                <ellipse cx="64" cy="78" rx="28" ry="34" fill="#6E5344"/>
                <!-- Cream facial disc & belly -->
                <circle cx="53" cy="58" r="11" fill="#F3ECE0"/>
                <circle cx="75" cy="58" r="11" fill="#F3ECE0"/>
                <ellipse cx="64" cy="88" rx="18" ry="18" fill="#F3ECE0"/>
                <!-- Geometric belly scallops -->
                <path d="M54 84 Q59 88 64 84 Q69 88 74 84 M56 93 Q60 97 64 93 Q68 97 72 93" stroke="#9A6B2F" stroke-width="2" stroke-linecap="round"/>
                <!-- Eyes & Beak -->
                <circle cx="54" cy="58" r="4.2" fill="#D49A3A"/>
                <circle cx="74" cy="58" r="4.2" fill="#D49A3A"/>
                <circle cx="54" cy="58" r="2" fill="#2C1E16"/>
                <circle cx="74" cy="58" r="2" fill="#2C1E16"/>
                <polygon points="61,62 67,62 64,69" fill="#C85A3B"/>
                <!-- Claws -->
                <path d="M55 111 L54 122 M73 111 L74 122" stroke="#D49A3A" stroke-width="2.4" stroke-linecap="round"/>
              </svg>
          {% endcase %}
        </div>

        <div class="ed-meta">
          <span>{{ r.category }}</span>
          {% if r.status == "low_stock" %}
            <span class="ed-meta-dot"></span>
            <span class="ed-stock">Low Stock</span>
          {% elsif level_info %}
            <span class="ed-meta-dot"></span>
            <span>{{ level_info.layman }}</span>
          {% endif %}
        </div>

        <h2 class="ed-card-title">{{ r.card_title | default: r.title }}</h2>

        {% if r.descriptor %}
          <p class="ed-desc">{{ r.descriptor }}</p>
        {% endif %}

        {% if r.tasting_notes %}
          <p class="ed-notes">{{ r.tasting_notes }}</p>
        {% endif %}

        <div class="ed-footer">
          <div class="ed-price">
            {% if r.temporary_price and r.temporary_price["12oz"] %}
              <s>${{ r.price["12oz"] }}</s>
              <span class="ed-price-sale">${{ r.temporary_price["12oz"] }}</span>
            {% else %}
              <span>${{ r.price["12oz"] }}</span>
            {% endif %}
          </div>
          <span class="ed-arrow">View &rarr;</span>
        </div>
      </a>
    {% endfor %}
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.ed-filter-btn');
    var cards = document.querySelectorAll('#ed-shop-grid .ed-card');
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

---
layout: default
title: Shop (Storybook Perch)
permalink: /shop-perch/
---

<style>
  .perch-wrap {
    max-width: 78rem;
    margin: 0 auto;
    padding: 1.5rem 1.25rem 5rem;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    color: #2c241b;
  }

  .perch-hero {
    text-align: center;
    background: linear-gradient(180deg, #f3f7ef 0%, #fcfaf4 100%);
    border: 1.5px solid #d4dec9;
    border-radius: 28px;
    padding: 2.5rem 1.5rem 2rem;
    margin-bottom: 2.25rem;
    position: relative;
    overflow: hidden;
  }

  .perch-branch-banner {
    display: flex;
    justify-content: center;
    margin-bottom: 0.75rem;
  }

  .perch-title {
    font-size: clamp(2.2rem, 5vw, 3.6rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #273826;
    margin: 0 0 0.5rem 0;
  }

  .perch-subtitle {
    font-size: 1rem;
    color: #5d6758;
    max-width: 34rem;
    margin: 0 auto;
    line-height: 1.5;
  }

  .perch-filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.55rem;
    margin-bottom: 2.5rem;
  }

  .perch-filter-btn {
    appearance: none;
    background: #ffffff;
    color: #3a4636;
    border: 1.5px solid #cad4bf;
    border-radius: 999px;
    padding: 0.45rem 1.05rem;
    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.16s ease;
  }

  .perch-filter-btn:hover {
    border-color: #4f6d48;
    background: #f3f7ef;
  }

  .perch-filter-btn.is-active {
    background: #3d5a37;
    color: #ffffff;
    border-color: #3d5a37;
  }

  .perch-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem 1.75rem;
  }

  @media (max-width: 960px) {
    .perch-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 620px) {
    .perch-grid { grid-template-columns: 1fr; }
  }

  .perch-card {
    background: #ffffff;
    border: 1.5px solid #e4dfd3;
    border-radius: 24px;
    padding: 1.4rem 1.4rem 1.3rem;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    box-shadow: 0 6px 20px rgba(44, 36, 27, 0.05);
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, border-color 0.22s ease;
  }

  .perch-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 32px rgba(61, 90, 55, 0.12);
    border-color: #9cb38d;
    text-decoration: none;
    color: inherit;
  }

  .perch-card[hidden] {
    display: none;
  }

  .perch-art {
    position: relative;
    height: 175px;
    border-radius: 18px;
    background: radial-gradient(circle at 50% 42%, #ffffff 0%, #f5f1e6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.15rem;
    overflow: hidden;
  }

  .perch-art-pill {
    position: absolute;
    top: 10px;
    left: 10px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 0.22rem 0.6rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.9);
    color: #3d5a37;
    border: 1px solid #d4dec9;
  }

  .perch-art-stock {
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 0.68rem;
    font-weight: 700;
    padding: 0.22rem 0.55rem;
    border-radius: 999px;
    background: #fef2f2;
    color: #b91c1c;
    border: 1px solid #fecaca;
  }

  .perch-bird-svg {
    width: 152px;
    height: 152px;
    transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .perch-card:hover .perch-bird-svg {
    transform: translateY(-4px) scale(1.05);
  }

  .perch-title-card {
    font-size: 1.28rem;
    font-weight: 750;
    letter-spacing: -0.015em;
    margin: 0 0 0.35rem 0;
    color: #2c241b;
  }

  .perch-desc {
    font-size: 0.9rem;
    color: #6c6154;
    line-height: 1.45;
    margin: 0 0 0.85rem 0;
  }

  .perch-notes {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-bottom: 1.15rem;
  }

  .perch-note {
    font-size: 0.75rem;
    font-weight: 600;
    color: #485843;
    background: #f1f5ec;
    padding: 0.22rem 0.55rem;
    border-radius: 999px;
  }

  .perch-footer {
    margin-top: auto;
    padding-top: 0.85rem;
    border-top: 1px solid #efeae0;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .perch-price {
    font-size: 1.12rem;
    font-weight: 750;
    color: #2c241b;
  }

  .perch-price s {
    color: #a39788;
    font-weight: 400;
    font-size: 0.9rem;
    margin-right: 0.3rem;
  }

  .perch-price-sale {
    color: #c2410c;
  }

  .perch-roast-level {
    font-size: 0.78rem;
    font-weight: 600;
    color: #6c6154;
  }
</style>

<div class="perch-wrap">
  <header class="perch-hero">
    <div class="perch-branch-banner">
      <svg width="220" height="44" viewBox="0 0 220 44" fill="none" aria-hidden="true">
        <path d="M12 30 Q110 14 208 28" stroke="#6B4F35" stroke-width="4" stroke-linecap="round"/>
        <path d="M48 24 C40 12, 56 8, 58 22 Z" fill="#6F9460" stroke="#273826" stroke-width="1.8"/>
        <path d="M168 23 C164 10, 180 10, 178 24 Z" fill="#6F9460" stroke="#273826" stroke-width="1.8"/>
        <circle cx="96" cy="21" r="4.5" fill="#D94E34" stroke="#273826" stroke-width="1.6"/>
        <circle cx="105" cy="19" r="4.5" fill="#D94E34" stroke="#273826" stroke-width="1.6"/>
        <circle cx="128" cy="23" r="4" fill="#EAB308" stroke="#273826" stroke-width="1.6"/>
      </svg>
    </div>
    <h1 class="perch-title">The Roastery Perch</h1>
    <p class="perch-subtitle">Illustrated songbirds perched among coffee cherries—warmer and quirkier than field plates, with plenty of feather detail.</p>
  </header>

  <div class="perch-filters" role="group" aria-label="Filter coffees by category">
    <button type="button" class="perch-filter-btn is-active" data-filter="all">All Roasts</button>
    <button type="button" class="perch-filter-btn" data-filter="single origin">Single Origin</button>
    <button type="button" class="perch-filter-btn" data-filter="blend">Blends</button>
    <button type="button" class="perch-filter-btn" data-filter="seasonal">Seasonal</button>
  </div>

  {% assign all_roasts = site.roasts | sort: "order" %}
  {% assign visible_index = 0 %}

  <div class="perch-grid" id="perch-shop-grid">
    {% for r in all_roasts %}
      {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}
        {% continue %}
      {% endif %}

      {% assign bird_variant = visible_index | modulo: 6 %}
      {% assign visible_index = visible_index | plus: 1 %}
      {% assign level_info = site.data.roast_levels[r.roast_level] %}
      {% assign cat_slug = r.category | downcase %}

      <a href="{{ r.url | relative_url }}" class="perch-card" data-category="{{ cat_slug }}">
        <div class="perch-art">
          <span class="perch-art-pill">{{ r.category }}</span>
          {% if r.status == "low_stock" %}
            <span class="perch-art-stock">Low Stock</span>
          {% endif %}

          {% case bird_variant %}
            {% when 0 %}
              <!-- Bird 0: Baltimore Oriole with Coffee Blossom -->
              <svg class="perch-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <!-- Flowering branch -->
                <path d="M18 118 Q76 108 134 114" stroke="#6B4F35" stroke-width="4" stroke-linecap="round"/>
                <path d="M106 112 C104 98, 120 96, 118 111 Z" fill="#6F9460" stroke="#273826" stroke-width="1.8"/>
                <circle cx="122" cy="104" r="5" fill="#FFFFFF" stroke="#273826" stroke-width="1.6"/>
                <circle cx="122" cy="104" r="2" fill="#F59E0B"/>
                <!-- Tail -->
                <path d="M44 92 L18 106 L28 114 L52 98 Z" fill="#2A2421" stroke="#2A2421" stroke-width="2" stroke-linejoin="round"/>
                <!-- Orange Breast & Body -->
                <ellipse cx="74" cy="78" rx="30" ry="25" fill="#F97316" stroke="#2A2421" stroke-width="2.4"/>
                <!-- Black Hood -->
                <path d="M74 52 C92 50, 102 64, 96 78 C84 78, 74 72, 74 52 Z" fill="#2A2421"/>
                <!-- Black Wing with white wingbar -->
                <path d="M46 74 C44 58, 70 58, 74 78 C66 90, 48 86, 46 74 Z" fill="#2A2421"/>
                <path d="M51 71 L67 74 M50 77 L64 80" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
                <!-- Eye & Beak -->
                <circle cx="88" cy="61" r="2.8" fill="#FFFFFF"/>
                <circle cx="88.5" cy="61" r="1.2" fill="#2A2421"/>
                <path d="M98 61 L115 62 L99 68 Z" fill="#94A3B8" stroke="#2A2421" stroke-width="2" stroke-linejoin="round"/>
                <!-- Perched feet -->
                <path d="M68 102 L67 112 M78 102 L79 112" stroke="#2A2421" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% when 1 %}
              <!-- Bird 1: Cedar Waxwing with Coffee Cherries -->
              <svg class="perch-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <path d="M18 118 Q76 112 134 118" stroke="#6B4F35" stroke-width="4" stroke-linecap="round"/>
                <circle cx="34" cy="122" r="4.5" fill="#D94E34" stroke="#273826" stroke-width="1.6"/>
                <circle cx="42" cy="124" r="4.5" fill="#D94E34" stroke="#273826" stroke-width="1.6"/>
                <!-- Sleek Crest -->
                <path d="M64 46 L50 31 L74 39 Z" fill="#C4A484" stroke="#2A2421" stroke-width="2.2" stroke-linejoin="round"/>
                <!-- Tail with yellow tip -->
                <path d="M40 88 L18 100 L24 108 L46 96 Z" fill="#94A3B8" stroke="#2A2421" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M18 100 L24 108 L29 105 L23 97 Z" fill="#FACC15"/>
                <!-- Body -->
                <ellipse cx="72" cy="76" rx="28" ry="26" fill="#D6B89C" stroke="#2A2421" stroke-width="2.4"/>
                <path d="M64 88 C72 103, 94 100, 98 84 C86 86, 74 86, 64 88 Z" fill="#FEF08A"/>
                <!-- Black mask -->
                <path d="M78 55 L100 58 L98 66 L76 63 Z" fill="#2A2421"/>
                <circle cx="88" cy="60" r="2.2" fill="#FFFFFF"/>
                <!-- Wing with red waxwing tips -->
                <path d="M48 72 C46 58, 70 60, 72 78 C66 88, 50 84, 48 72 Z" fill="#9C8470" stroke="#2A2421" stroke-width="2.2"/>
                <circle cx="54" cy="78" r="2.2" fill="#E11D48"/>
                <circle cx="60" cy="80" r="2.2" fill="#E11D48"/>
                <!-- Beak -->
                <path d="M99 59 L112 61 L99 66 Z" fill="#2A2421"/>
                <path d="M66 101 L65 113 M78 101 L79 113" stroke="#2A2421" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% when 2 %}
              <!-- Bird 2: Eastern Bluebird with Cozy Wing -->
              <svg class="perch-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <path d="M16 118 Q76 110 134 118" stroke="#6B4F35" stroke-width="4" stroke-linecap="round"/>
                <path d="M110 114 C112 102, 126 102, 122 115 Z" fill="#6F9460" stroke="#273826" stroke-width="1.8"/>
                <path d="M42 90 L20 104 L28 112 L48 98 Z" fill="#2563EB" stroke="#2A2421" stroke-width="2.2" stroke-linejoin="round"/>
                <!-- Body -->
                <ellipse cx="72" cy="77" rx="30" ry="27" fill="#3B82F6" stroke="#2A2421" stroke-width="2.4"/>
                <!-- Cinnamon breast -->
                <path d="M66 68 C82 64, 102 74, 96 94 C82 104, 64 96, 66 68 Z" fill="#EA580C" opacity="0.9"/>
                <!-- Wing -->
                <path d="M44 74 C40 56, 68 56, 72 78 C64 90, 46 86, 44 74 Z" fill="#1D4ED8" stroke="#2A2421" stroke-width="2.2"/>
                <path d="M49 69 C55 68, 61 70, 65 73 M49 76 C55 76, 60 77, 64 80" stroke="#93C5FD" stroke-width="1.8" stroke-linecap="round"/>
                <!-- Eye -->
                <circle cx="85" cy="59" r="4" fill="#FFFFFF" stroke="#2A2421" stroke-width="1.8"/>
                <circle cx="86" cy="59" r="2" fill="#2A2421"/>
                <!-- Beak -->
                <path d="M100 59 L114 61 L101 66 Z" fill="#2A2421"/>
                <path d="M66 103 L65 113 M78 103 L79 113" stroke="#2A2421" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% when 3 %}
              <!-- Bird 3: American Goldfinch on Stem -->
              <svg class="perch-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <path d="M22 118 Q76 110 132 116" stroke="#6B4F35" stroke-width="4" stroke-linecap="round"/>
                <path d="M38 88 L18 102 L26 110 L46 96 Z" fill="#2A2421" stroke="#2A2421" stroke-width="2"/>
                <ellipse cx="72" cy="77" rx="29" ry="26" fill="#FACC15" stroke="#2A2421" stroke-width="2.4"/>
                <!-- Black cap -->
                <path d="M70 51 C84 48, 96 54, 96 62 C86 60, 74 58, 70 51 Z" fill="#2A2421"/>
                <!-- Wing -->
                <path d="M46 74 C42 58, 68 58, 70 78 C64 88, 48 86, 46 74 Z" fill="#2A2421"/>
                <path d="M51 69 L64 72 M50 76 L62 78" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="85" cy="61" r="3" fill="#2A2421"/>
                <circle cx="86" cy="60" r="1" fill="#FFFFFF"/>
                <circle cx="83" cy="68" r="3.5" fill="#F97316" opacity="0.45"/>
                <path d="M100 61 L113 63 L100 68 Z" fill="#FB923C" stroke="#2A2421" stroke-width="2" stroke-linejoin="round"/>
                <path d="M66 102 L65 113 M78 102 L79 113" stroke="#2A2421" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% when 4 %}
              <!-- Bird 4: Rose-Breasted Grosbeak -->
              <svg class="perch-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <path d="M18 118 Q76 112 134 116" stroke="#6B4F35" stroke-width="4" stroke-linecap="round"/>
                <path d="M42 90 L20 102 L26 110 L48 98 Z" fill="#2A2421" stroke="#2A2421" stroke-width="2"/>
                <ellipse cx="72" cy="77" rx="30" ry="27" fill="#FFFDF7" stroke="#2A2421" stroke-width="2.4"/>
                <!-- Black head & back -->
                <path d="M46 66 C48 48, 86 44, 98 64 C90 74, 62 74, 46 66 Z" fill="#2A2421"/>
                <!-- Rose triangle on chest -->
                <path d="M74 72 L95 72 L84 93 Z" fill="#E11D48"/>
                <!-- Wing -->
                <path d="M44 74 C40 58, 66 58, 70 78 C64 88, 48 86, 44 74 Z" fill="#2A2421"/>
                <path d="M50 70 L62 73 M49 77 L61 79" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
                <circle cx="86" cy="59" r="3" fill="#FFFFFF"/>
                <circle cx="86.5" cy="59" r="1.4" fill="#2A2421"/>
                <!-- Thick pale beak -->
                <path d="M97 58 L113 62 L97 68 Z" fill="#FDE68A" stroke="#2A2421" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M66 103 L65 114 M78 103 L79 114" stroke="#2A2421" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% else %}
              <!-- Bird 5: Little Saw-Whet Owl on Branch -->
              <svg class="perch-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <path d="M18 118 Q76 112 134 118" stroke="#6B4F35" stroke-width="4" stroke-linecap="round"/>
                <path d="M108 114 C108 102, 122 102, 118 115 Z" fill="#6F9460" stroke="#273826" stroke-width="1.8"/>
                <ellipse cx="74" cy="76" rx="30" ry="33" fill="#9A7B5C" stroke="#2A2421" stroke-width="2.4"/>
                <!-- Facial disc -->
                <circle cx="62" cy="60" r="14" fill="#F5E6D3" stroke="#2A2421" stroke-width="1.8"/>
                <circle cx="86" cy="60" r="14" fill="#F5E6D3" stroke="#2A2421" stroke-width="1.8"/>
                <!-- Big amber eyes -->
                <circle cx="63" cy="60" r="6.5" fill="#F59E0B" stroke="#2A2421" stroke-width="1.8"/>
                <circle cx="85" cy="60" r="6.5" fill="#F59E0B" stroke="#2A2421" stroke-width="1.8"/>
                <circle cx="63" cy="60" r="3" fill="#2A2421"/>
                <circle cx="85" cy="60" r="3" fill="#2A2421"/>
                <circle cx="64.5" cy="58.5" r="1.2" fill="#FFFFFF"/>
                <circle cx="86.5" cy="58.5" r="1.2" fill="#FFFFFF"/>
                <!-- Beak -->
                <path d="M70 64 L78 64 L74 72 Z" fill="#2A2421"/>
                <!-- Belly streaks -->
                <ellipse cx="74" cy="91" rx="18" ry="15" fill="#FFFDF7"/>
                <path d="M64 85 L64 93 M74 84 L74 94 M84 85 L84 93" stroke="#9A7B5C" stroke-width="3" stroke-linecap="round"/>
                <!-- Claws -->
                <path d="M63 108 L62 116 M85 108 L86 116" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
              </svg>
          {% endcase %}
        </div>

        <h2 class="perch-title-card">{{ r.card_title | default: r.title }}</h2>
        {% if r.descriptor %}
          <p class="perch-desc">{{ r.descriptor }}</p>
        {% endif %}

        {% if r.tasting_notes %}
          {% assign notes_list = r.tasting_notes | split: ", " %}
          <div class="perch-notes">
            {% for note in notes_list limit:3 %}
              <span class="perch-note">{{ note }}</span>
            {% endfor %}
          </div>
        {% endif %}

        <div class="perch-footer">
          <div class="perch-price">
            {% if r.temporary_price and r.temporary_price["12oz"] %}
              <s>${{ r.price["12oz"] }}</s>
              <span class="perch-price-sale">${{ r.temporary_price["12oz"] }}</span>
            {% else %}
              <span>${{ r.price["12oz"] }}</span>
            {% endif %}
          </div>
          {% if level_info %}
            <span class="perch-roast-level">{{ level_info.layman }} &rarr;</span>
          {% else %}
            <span class="perch-roast-level">View &rarr;</span>
          {% endif %}
        </div>
      </a>
    {% endfor %}
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.perch-filter-btn');
    var cards = document.querySelectorAll('#perch-shop-grid .perch-card');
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

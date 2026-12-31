---
layout: default
title: Shop (Cheeky Birds)
permalink: /shop-cheeky/
---

<style>
  .cheeky-wrap {
    max-width: 76rem;
    margin: 0 auto;
    padding: 1.5rem 1.25rem 5rem;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    color: #2b1d14;
  }

  .cheeky-hero {
    text-align: center;
    margin-bottom: 3rem;
    position: relative;
  }

  .cheeky-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    background: #fef3c7;
    color: #92400e;
    border: 2px solid #2b1d14;
    border-radius: 999px;
    padding: 0.3rem 0.9rem;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    box-shadow: 2px 2px 0 #2b1d14;
    margin-bottom: 1rem;
  }

  .cheeky-title {
    font-size: clamp(2.4rem, 5.5vw, 4rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.05;
    margin: 0 0 0.75rem 0;
    color: #2b1d14;
  }

  .cheeky-subtitle {
    font-size: 1.05rem;
    color: #6b5344;
    max-width: 34rem;
    margin: 0 auto;
    line-height: 1.5;
  }

  .cheeky-filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.65rem;
    margin-bottom: 2.75rem;
  }

  .cheeky-filter-btn {
    appearance: none;
    background: #ffffff;
    color: #2b1d14;
    border: 2px solid #2b1d14;
    border-radius: 999px;
    padding: 0.45rem 1.05rem;
    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 2px 2px 0 #2b1d14;
    transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
  }

  .cheeky-filter-btn:hover {
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 #2b1d14;
    background: #fffbeb;
  }

  .cheeky-filter-btn.is-active {
    background: #f4b942;
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 #2b1d14;
  }

  .cheeky-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem 1.75rem;
  }

  @media (max-width: 960px) {
    .cheeky-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 600px) {
    .cheeky-grid {
      grid-template-columns: 1fr;
    }
  }

  .cheeky-card {
    background: #fffdf8;
    border: 2px solid #2b1d14;
    border-radius: 22px;
    padding: 1.5rem 1.5rem 1.35rem;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    box-shadow: 4px 4px 0 #2b1d14;
    transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.18s ease, background-color 0.18s ease;
    position: relative;
  }

  .cheeky-card:hover {
    transform: translate(-2px, -4px);
    box-shadow: 6px 8px 0 #2b1d14;
    background: #ffffff;
    text-decoration: none;
    color: inherit;
  }

  .cheeky-card[hidden] {
    display: none;
  }

  .cheeky-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
  }

  .cheeky-badge {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    border: 1.5px solid #2b1d14;
    background: #fef3c7;
    color: #2b1d14;
  }

  .cheeky-badge--blend {
    background: #dbeafe;
  }

  .cheeky-badge--seasonal {
    background: #fce7f3;
  }

  .cheeky-status-pill {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background: #fee2e2;
    color: #991b1b;
    border: 1.5px solid #991b1b;
  }

  .cheeky-stage {
    position: relative;
    height: 148px;
    border-radius: 16px;
    border: 1.5px dashed rgba(43, 29, 20, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.15rem;
    overflow: hidden;
    background: #faf5ea;
  }

  .cheeky-stage--0 { background: #fef9e7; }
  .cheeky-stage--1 { background: #eff6ff; }
  .cheeky-stage--2 { background: #fdf2f8; }
  .cheeky-stage--3 { background: #ecfdf5; }
  .cheeky-stage--4 { background: #fff7ed; }
  .cheeky-stage--5 { background: #f5f3ff; }

  .cheeky-bird-svg {
    width: 118px;
    height: 118px;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .cheeky-card:hover .cheeky-bird-svg {
    transform: translateY(-4px) rotate(-3deg) scale(1.05);
  }

  .cheeky-chirp {
    position: absolute;
    top: 10px;
    right: 12px;
    background: #ffffff;
    border: 1.5px solid #2b1d14;
    border-radius: 12px 12px 12px 2px;
    padding: 0.18rem 0.5rem;
    font-size: 0.7rem;
    font-weight: 700;
    color: #2b1d14;
    opacity: 0;
    transform: translateY(4px) scale(0.92);
    transition: opacity 0.2s ease, transform 0.2s ease;
    pointer-events: none;
  }

  .cheeky-card:hover .cheeky-chirp {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  .cheeky-card-title {
    font-size: 1.32rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.2;
    margin: 0 0 0.4rem 0;
    color: #2b1d14;
  }

  .cheeky-card-descriptor {
    font-size: 0.92rem;
    color: #6b5344;
    line-height: 1.45;
    margin: 0 0 0.9rem 0;
  }

  .cheeky-notes {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-bottom: 1.2rem;
  }

  .cheeky-note {
    font-size: 0.75rem;
    font-weight: 600;
    color: #4a3527;
    background: #f3ece1;
    padding: 0.22rem 0.55rem;
    border-radius: 8px;
  }

  .cheeky-footer {
    margin-top: auto;
    padding-top: 0.9rem;
    border-top: 2px dotted rgba(43, 29, 20, 0.18);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .cheeky-price {
    font-size: 1.15rem;
    font-weight: 800;
    color: #2b1d14;
  }

  .cheeky-price-orig {
    font-size: 0.9rem;
    font-weight: 500;
    color: #9c8574;
    margin-right: 0.3rem;
  }

  .cheeky-price-sale {
    color: #c2410c;
  }

  .cheeky-roast-tag {
    font-size: 0.76rem;
    font-weight: 700;
    color: #6b5344;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .cheeky-cta {
    font-size: 0.84rem;
    font-weight: 800;
    color: #2b1d14;
    background: #f4b942;
    border: 1.5px solid #2b1d14;
    border-radius: 999px;
    padding: 0.32rem 0.8rem;
    transition: background-color 0.15s ease;
  }

  .cheeky-card:hover .cheeky-cta {
    background: #fbbf24;
  }
</style>

<div class="cheeky-wrap">
  <header class="cheeky-hero">
    <span class="cheeky-kicker">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="13" r="7" fill="#F4B942" stroke="#2B1D14" stroke-width="2"/>
        <circle cx="14.5" cy="11.5" r="1.2" fill="#2B1D14"/>
        <path d="M19 12.5L22.5 11.5L19.5 14.5Z" fill="#E06D53" stroke="#2B1D14" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
      Cheeky Flock Preview
    </span>
    <h1 class="cheeky-title">Fresh-Roasted Flock</h1>
    <p class="cheeky-subtitle">Same small-batch beans, slightly less dignified birds. Tap a bird to pick your bag size and grind.</p>
  </header>

  <div class="cheeky-filters" role="group" aria-label="Filter coffees by category">
    <button type="button" class="cheeky-filter-btn is-active" data-filter="all">All Birds</button>
    <button type="button" class="cheeky-filter-btn" data-filter="single origin">Single Origin</button>
    <button type="button" class="cheeky-filter-btn" data-filter="blend">Blends</button>
    <button type="button" class="cheeky-filter-btn" data-filter="seasonal">Seasonal</button>
  </div>

  {% assign all_roasts = site.roasts | sort: "order" %}
  {% assign visible_index = 0 %}

  <div class="cheeky-grid" id="cheeky-shop-grid">
    {% for r in all_roasts %}
      {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}
        {% continue %}
      {% endif %}

      {% assign bird_variant = visible_index | modulo: 6 %}
      {% assign visible_index = visible_index | plus: 1 %}
      {% assign level_info = site.data.roast_levels[r.roast_level] %}
      {% assign cat_slug = r.category | downcase %}

      <a href="{{ r.url | relative_url }}" class="cheeky-card" data-category="{{ cat_slug }}">
        <div class="cheeky-card-top">
          <span class="cheeky-badge {% if cat_slug == 'blend' %}cheeky-badge--blend{% elsif cat_slug == 'seasonal' %}cheeky-badge--seasonal{% endif %}">
            {{ r.category }}
          </span>
          {% if r.status == "low_stock" %}
            <span class="cheeky-status-pill">Few Bags Left</span>
          {% elsif level_info %}
            <span class="cheeky-roast-tag">{{ level_info.layman }}</span>
          {% endif %}
        </div>

        <div class="cheeky-stage cheeky-stage--{{ bird_variant }}">
          {% case bird_variant %}
            {% when 0 %}
              <span class="cheeky-chirp">needs coffee</span>
              <!-- Bird 0: Wide-eyed Morning Puff with tiny mug -->
              <svg class="cheeky-bird-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <line x1="20" y1="98" x2="100" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="50" y1="84" x2="48" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="68" y1="84" x2="70" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <path d="M28 60 C24 50, 16 54, 22 65 Z" fill="#E59F24" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <circle cx="58" cy="58" r="29" fill="#F4B942" stroke="#2B1D14" stroke-width="3"/>
                <path d="M52 29 C50 20, 58 20, 57 29" stroke="#2B1D14" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M61 29 C63 21, 69 23, 65 30" stroke="#2B1D14" stroke-width="2.5" stroke-linecap="round"/>
                <ellipse cx="48" cy="64" rx="13" ry="10" fill="#E59F24" stroke="#2B1D14" stroke-width="2.5"/>
                <circle cx="67" cy="49" r="6" fill="#FFFFFF" stroke="#2B1D14" stroke-width="2.5"/>
                <circle cx="68.5" cy="49" r="2.3" fill="#2B1D14"/>
                <circle cx="76" cy="57" r="4" fill="#F47264" opacity="0.65"/>
                <path d="M85 51 L97 54 L85 59 Z" fill="#E06D53" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Tiny mug -->
                <rect x="83" y="76" width="14" height="14" rx="3" fill="#FFFFFF" stroke="#2B1D14" stroke-width="2.5"/>
                <path d="M97 79 C102 79, 102 87, 97 87" stroke="#2B1D14" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M87 71 Q85 67 88 64" stroke="#2B1D14" stroke-width="2" stroke-linecap="round"/>
                <path d="M93 71 Q91 67 94 64" stroke="#2B1D14" stroke-width="2" stroke-linecap="round"/>
              </svg>

            {% when 1 %}
              <span class="cheeky-chirp">chirp!</span>
              <!-- Bird 1: Cheeky Winking Bluebird -->
              <svg class="cheeky-bird-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <line x1="22" y1="98" x2="98" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="52" y1="84" x2="50" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="68" y1="84" x2="70" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <path d="M24 64 L38 56 L36 72 Z" fill="#5D92B1" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <ellipse cx="60" cy="60" rx="28" ry="26" fill="#8BB8D0" stroke="#2B1D14" stroke-width="3"/>
                <path d="M48 72 C56 84, 76 82, 82 68 C72 68, 56 66, 48 72 Z" fill="#FFFDF8" stroke="#2B1D14" stroke-width="2.5"/>
                <path d="M44 58 C38 50, 52 46, 56 58 C53 64, 46 64, 44 58 Z" fill="#5D92B1" stroke="#2B1D14" stroke-width="2.5"/>
                <!-- Wink eye -->
                <path d="M64 49 Q69 44 74 49" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <circle cx="75" cy="56" r="3.8" fill="#F47264" opacity="0.65"/>
                <path d="M86 50 L98 48 L87 57 Z" fill="#F4B942" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
              </svg>

            {% when 2 %}
              <span class="cheeky-chirp">tra-la-la</span>
              <!-- Bird 2: Singing Rosy Finch -->
              <svg class="cheeky-bird-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <line x1="20" y1="98" x2="100" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="52" y1="84" x2="52" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="68" y1="84" x2="68" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <circle cx="58" cy="60" r="27" fill="#E88D72" stroke="#2B1D14" stroke-width="3"/>
                <ellipse cx="47" cy="63" rx="12" ry="9" transform="rotate(-12 47 63)" fill="#D66D50" stroke="#2B1D14" stroke-width="2.5"/>
                <circle cx="69" cy="49" r="3.2" fill="#2B1D14"/>
                <circle cx="70" cy="48" r="1" fill="#FFFFFF"/>
                <!-- Open singing beak -->
                <path d="M83 47 L96 42 L85 52 Z" fill="#F4B942" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M85 53 L95 58 L83 58 Z" fill="#F4B942" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Music note -->
                <circle cx="98" cy="30" r="3" fill="#2B1D14"/>
                <path d="M101 30 L101 18 L108 20" stroke="#2B1D14" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

            {% when 3 %}
              <span class="cheeky-chirp">so round</span>
              <!-- Bird 3: Extra Chubby Sage Puffball -->
              <svg class="cheeky-bird-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <line x1="20" y1="98" x2="100" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="50" y1="88" x2="48" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="70" y1="88" x2="72" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <ellipse cx="60" cy="63" rx="32" ry="27" fill="#8FB393" stroke="#2B1D14" stroke-width="3"/>
                <ellipse cx="63" cy="70" rx="18" ry="14" fill="#F3F7F2" stroke="#2B1D14" stroke-width="2"/>
                <circle cx="51" cy="51" r="3" fill="#2B1D14"/>
                <circle cx="72" cy="51" r="3" fill="#2B1D14"/>
                <circle cx="44" cy="57" r="4" fill="#F47264" opacity="0.55"/>
                <circle cx="79" cy="57" r="4" fill="#F47264" opacity="0.55"/>
                <!-- Front-facing tiny triangle beak -->
                <path d="M57 54 L66 54 L61.5 61 Z" fill="#F4B942" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M58 36 C56 28, 64 28, 62 36" stroke="#2B1D14" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% when 4 %}
              <span class="cheeky-chirp">fancy bean</span>
              <!-- Bird 4: Dapper Crested Bird -->
              <svg class="cheeky-bird-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <line x1="20" y1="98" x2="100" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="53" y1="84" x2="52" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="68" y1="84" x2="69" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <!-- Crest -->
                <path d="M54 32 L46 18 L58 26 L64 16 L66 31" fill="#E06D53" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M26 68 L40 58 L38 74 Z" fill="#C97A40" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <ellipse cx="60" cy="59" rx="26" ry="27" fill="#F2C078" stroke="#2B1D14" stroke-width="3"/>
                <ellipse cx="48" cy="64" rx="11" ry="14" transform="rotate(15 48 64)" fill="#D99B52" stroke="#2B1D14" stroke-width="2.5"/>
                <!-- Monocle / glasses -->
                <circle cx="69" cy="49" r="7" fill="#FFFFFF" stroke="#2B1D14" stroke-width="2.5"/>
                <circle cx="70" cy="49" r="2.5" fill="#2B1D14"/>
                <path d="M84 50 L96 52 L84 57 Z" fill="#E06D53" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Little bow tie -->
                <path d="M68 74 L75 70 L75 78 Z M82 74 L75 70 L75 78 Z" fill="#2B1D14"/>
              </svg>

            {% else %}
              <span class="cheeky-chirp">hoot?</span>
              <!-- Bird 5: Sleepy Little Owl -->
              <svg class="cheeky-bird-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <line x1="20" y1="98" x2="100" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="50" y1="88" x2="48" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <line x1="70" y1="88" x2="72" y2="98" stroke="#2B1D14" stroke-width="3" stroke-linecap="round"/>
                <!-- Ear tufts -->
                <path d="M36 42 L30 27 L46 35 Z" fill="#9D84B7" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M84 42 L90 27 L74 35 Z" fill="#9D84B7" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
                <ellipse cx="60" cy="61" rx="28" ry="28" fill="#B59ED0" stroke="#2B1D14" stroke-width="3"/>
                <ellipse cx="60" cy="72" rx="16" ry="13" fill="#F5F0FA" stroke="#2B1D14" stroke-width="2"/>
                <circle cx="49" cy="51" r="8.5" fill="#FFFFFF" stroke="#2B1D14" stroke-width="2.5"/>
                <circle cx="71" cy="51" r="8.5" fill="#FFFFFF" stroke="#2B1D14" stroke-width="2.5"/>
                <circle cx="50" cy="52" r="3" fill="#2B1D14"/>
                <circle cx="70" cy="52" r="3" fill="#2B1D14"/>
                <path d="M57 57 L63 57 L60 64 Z" fill="#F4B942" stroke="#2B1D14" stroke-width="2.5" stroke-linejoin="round"/>
              </svg>
          {% endcase %}
        </div>

        <h2 class="cheeky-card-title">{{ r.card_title | default: r.title }}</h2>

        {% if r.descriptor %}
          <p class="cheeky-card-descriptor">{{ r.descriptor }}</p>
        {% endif %}

        {% if r.tasting_notes %}
          {% assign notes_list = r.tasting_notes | split: ", " %}
          <div class="cheeky-notes">
            {% for note in notes_list limit:3 %}
              <span class="cheeky-note">{{ note }}</span>
            {% endfor %}
          </div>
        {% endif %}

        <div class="cheeky-footer">
          <div class="cheeky-price">
            {% if r.temporary_price and r.temporary_price["12oz"] %}
              <s class="cheeky-price-orig">${{ r.price["12oz"] }}</s>
              <span class="cheeky-price-sale">${{ r.temporary_price["12oz"] }}</span>
            {% else %}
              <span>${{ r.price["12oz"] }}</span>
            {% endif %}
          </div>
          <span class="cheeky-cta">Scoop Bag &rarr;</span>
        </div>
      </a>
    {% endfor %}
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.cheeky-filter-btn');
    var cards = document.querySelectorAll('#cheeky-shop-grid .cheeky-card');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');

        cards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            card.removeAttribute('hidden');
          } else {
            card.setAttribute('hidden', '');
          }
        });
      });
    });
  });
</script>

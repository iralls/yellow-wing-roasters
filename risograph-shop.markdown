---
layout: default
title: Shop (Risograph Zine)
permalink: /shop-risograph/
---

<style>
  .riso-wrap {
    max-width: 78rem;
    margin: 0 auto;
    padding: 1.5rem 1.25rem 5rem;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    color: #1f1a17;
    background-image: radial-gradient(rgba(31, 26, 23, 0.06) 1px, transparent 1px);
    background-size: 14px 14px;
  }

  .riso-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 2.75rem;
  }

  .riso-stamp {
    display: inline-block;
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #e14b32;
    border: 2px solid #e14b32;
    padding: 0.28rem 0.8rem;
    border-radius: 4px;
    transform: rotate(-2deg);
    margin-bottom: 0.9rem;
    background: #fffaf2;
  }

  .riso-title {
    font-size: clamp(2.6rem, 6vw, 4.4rem);
    font-weight: 900;
    letter-spacing: -0.04em;
    line-height: 0.98;
    margin: 0 0 0.75rem 0;
    color: #1f1a17;
    text-shadow: 3px 3px 0 rgba(225, 75, 50, 0.25), -2px -1px 0 rgba(37, 99, 235, 0.2);
  }

  .riso-subtitle {
    font-size: 1.02rem;
    color: #5c5047;
    max-width: 34rem;
    margin: 0;
    line-height: 1.5;
  }

  .riso-filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.6rem;
    margin-bottom: 2.75rem;
  }

  .riso-filter-btn {
    appearance: none;
    background: #fffaf2;
    color: #1f1a17;
    border: 2px solid #1f1a17;
    border-radius: 6px;
    padding: 0.42rem 1rem;
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 3px 3px 0 #2563eb;
    transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
  }

  .riso-filter-btn:hover {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 #e14b32;
  }

  .riso-filter-btn.is-active {
    background: #f59e0b;
    box-shadow: 2px 2px 0 #1f1a17;
  }

  .riso-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2.25rem 1.85rem;
  }

  @media (max-width: 960px) {
    .riso-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 620px) {
    .riso-grid { grid-template-columns: 1fr; }
  }

  .riso-card {
    background: #fffcf5;
    border: 2px solid #1f1a17;
    border-radius: 10px;
    padding: 1.35rem 1.35rem 1.25rem;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    box-shadow: 5px 5px 0 #1f1a17;
    transition: transform 0.18s ease, box-shadow 0.18s ease;
    position: relative;
  }

  .riso-card:hover {
    transform: translate(-2px, -4px);
    box-shadow: 8px 9px 0 #e14b32;
    text-decoration: none;
    color: inherit;
  }

  .riso-card[hidden] {
    display: none;
  }

  .riso-card-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
    font-size: 0.74rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .riso-cat {
    color: #2563eb;
  }

  .riso-roast-lvl {
    color: #5c5047;
  }

  .riso-stock-tag {
    background: #e14b32;
    color: #fffcf5;
    padding: 0.16rem 0.45rem;
    border-radius: 3px;
    font-size: 0.68rem;
  }

  .riso-stage {
    position: relative;
    height: 170px;
    border-radius: 8px;
    border: 1.5px solid rgba(31, 26, 23, 0.16);
    background-color: #f6efe2;
    background-image: radial-gradient(rgba(37, 99, 235, 0.12) 1.2px, transparent 1.2px);
    background-size: 8px 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.1rem;
    overflow: hidden;
  }

  .riso-bird-svg {
    width: 146px;
    height: 146px;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .riso-card:hover .riso-bird-svg {
    transform: scale(1.06) rotate(-2deg);
  }

  .riso-title-card {
    font-size: 1.3rem;
    font-weight: 900;
    letter-spacing: -0.02em;
    line-height: 1.18;
    margin: 0 0 0.4rem 0;
  }

  .riso-desc {
    font-size: 0.9rem;
    color: #5c5047;
    line-height: 1.45;
    margin: 0 0 0.85rem 0;
  }

  .riso-notes {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-bottom: 1.15rem;
  }

  .riso-note {
    font-size: 0.74rem;
    font-weight: 700;
    padding: 0.2rem 0.5rem;
    border: 1.5px solid #1f1a17;
    border-radius: 4px;
    background: #fef3c7;
  }

  .riso-footer {
    margin-top: auto;
    padding-top: 0.85rem;
    border-top: 2px solid #1f1a17;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .riso-price {
    font-size: 1.18rem;
    font-weight: 900;
  }

  .riso-price s {
    color: #9c8c7e;
    font-weight: 500;
    font-size: 0.92rem;
    margin-right: 0.3rem;
  }

  .riso-price-sale {
    color: #e14b32;
  }

  .riso-cta {
    font-size: 0.82rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #2563eb;
  }

  .riso-card:hover .riso-cta {
    color: #e14b32;
  }
</style>

<div class="riso-wrap">
  <header class="riso-header">
    <span class="riso-stamp">Issue No. 04 &bull; Risograph Flock</span>
    <h1 class="riso-title">Beans &amp; Beaks</h1>
    <p class="riso-subtitle">Overprinted ink vibes, expressive little birds, and freshly roasted bags ready to ship.</p>
  </header>

  <div class="riso-filters" role="group" aria-label="Filter coffees by category">
    <button type="button" class="riso-filter-btn is-active" data-filter="all">All Issues</button>
    <button type="button" class="riso-filter-btn" data-filter="single origin">Single Origin</button>
    <button type="button" class="riso-filter-btn" data-filter="blend">Blends</button>
    <button type="button" class="riso-filter-btn" data-filter="seasonal">Seasonal</button>
  </div>

  {% assign all_roasts = site.roasts | sort: "order" %}
  {% assign visible_index = 0 %}

  <div class="riso-grid" id="riso-shop-grid">
    {% for r in all_roasts %}
      {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}
        {% continue %}
      {% endif %}

      {% assign bird_variant = visible_index | modulo: 6 %}
      {% assign visible_index = visible_index | plus: 1 %}
      {% assign level_info = site.data.roast_levels[r.roast_level] %}
      {% assign cat_slug = r.category | downcase %}

      <a href="{{ r.url | relative_url }}" class="riso-card" data-category="{{ cat_slug }}">
        <div class="riso-card-meta">
          <span class="riso-cat">{{ r.category }}</span>
          {% if r.status == "low_stock" %}
            <span class="riso-stock-tag">Low Stock</span>
          {% elsif level_info %}
            <span class="riso-roast-lvl">{{ level_info.layman }}</span>
          {% endif %}
        </div>

        <div class="riso-stage">
          {% case bird_variant %}
            {% when 0 %}
              <!-- Bird 0: Pour-Over Barista Finch (Risograph offset layers) -->
              <svg class="riso-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <!-- Offset shadow layer -->
                <ellipse cx="78" cy="84" rx="34" ry="29" fill="#F59E0B" opacity="0.45"/>
                <!-- Tail feathers -->
                <path d="M36 86 L16 74 L24 88 L14 96 L38 96 Z" fill="#2563EB" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Body -->
                <ellipse cx="72" cy="80" rx="33" ry="28" fill="#FBBF24" stroke="#1F1A17" stroke-width="2.8"/>
                <!-- Belly patch -->
                <path d="M62 84 C68 106, 98 104, 102 82 C90 80, 74 78, 62 84 Z" fill="#FFFDF7" stroke="#1F1A17" stroke-width="2"/>
                <!-- Layered wing with feather scallops -->
                <path d="M46 72 C40 58, 66 54, 74 72 C70 84, 52 86, 46 72 Z" fill="#E14B32" stroke="#1F1A17" stroke-width="2.5"/>
                <path d="M51 70 C55 68, 62 68, 66 71 M53 76 C58 75, 63 75, 67 77" stroke="#1F1A17" stroke-width="2" stroke-linecap="round"/>
                <!-- Beret / Roaster Cap -->
                <path d="M56 52 C56 41, 86 39, 90 50 Z" fill="#2563EB" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <line x1="72" y1="42" x2="74" y2="37" stroke="#1F1A17" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Eye & Cheek -->
                <circle cx="84" cy="64" r="5" fill="#FFFFFF" stroke="#1F1A17" stroke-width="2.2"/>
                <circle cx="85.5" cy="64" r="2.2" fill="#1F1A17"/>
                <circle cx="80" cy="73" r="4" fill="#E14B32" opacity="0.5"/>
                <!-- Beak -->
                <path d="M103 63 L118 66 L104 73 Z" fill="#E14B32" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Legs & Pour-over carafe -->
                <path d="M64 107 L61 124 M56 124 L66 124 M79 107 L82 124 M77 124 L87 124" stroke="#1F1A17" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M106 102 L124 102 L128 124 L102 124 Z" fill="#DBEAFE" stroke="#1F1A17" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M105 92 L125 92 L118 102 L112 102 Z" fill="#FFFFFF" stroke="#1F1A17" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M104 114 L126 114 L128 124 L102 124 Z" fill="#6F4E37" opacity="0.85"/>
              </svg>

            {% when 1 %}
              <!-- Bird 1: Cool Shades Jay -->
              <svg class="riso-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <circle cx="78" cy="78" r="34" fill="#E14B32" opacity="0.22"/>
                <!-- Crest -->
                <path d="M62 46 L52 26 L69 36 L75 23 L80 42 Z" fill="#2563EB" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Tail -->
                <path d="M40 90 L18 108 L30 112 L22 120 L48 102 Z" fill="#1D4ED8" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Body -->
                <ellipse cx="72" cy="78" rx="32" ry="29" fill="#60A5FA" stroke="#1F1A17" stroke-width="2.8"/>
                <!-- White chest & collar -->
                <path d="M64 80 C70 105, 98 102, 102 80 C88 84, 76 83, 64 80 Z" fill="#FFFDF7" stroke="#1F1A17" stroke-width="2.2"/>
                <path d="M58 67 Q74 75 94 69" stroke="#1F1A17" stroke-width="3" stroke-linecap="round"/>
                <!-- Wing -->
                <path d="M44 74 C40 58, 66 58, 70 76 C64 88, 48 86, 44 74 Z" fill="#2563EB" stroke="#1F1A17" stroke-width="2.5"/>
                <path d="M50 70 L62 72 M49 77 L61 78" stroke="#FFFDF7" stroke-width="2" stroke-linecap="round"/>
                <!-- Sunglasses -->
                <rect x="74" y="54" width="14" height="10" rx="2" fill="#1F1A17"/>
                <rect x="91" y="54" width="12" height="10" rx="2" fill="#1F1A17"/>
                <line x1="88" y1="58" x2="91" y2="58" stroke="#1F1A17" stroke-width="2.5"/>
                <line x1="65" y1="57" x2="74" y2="58" stroke="#1F1A17" stroke-width="2.5"/>
                <line x1="77" y1="57" x2="81" y2="57" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
                <!-- Beak -->
                <path d="M103 63 L118 60 L104 71 Z" fill="#F59E0B" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Legs -->
                <path d="M64 106 L62 124 M57 124 L67 124 M80 106 L82 124 M77 124 L87 124" stroke="#1F1A17" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% when 2 %}
              <!-- Bird 2: Coffee-Cherry Cardinal -->
              <svg class="riso-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <ellipse cx="76" cy="82" rx="31" ry="28" fill="#F59E0B" opacity="0.3"/>
                <!-- Branch -->
                <path d="M18 116 Q74 108 132 118" stroke="#1F1A17" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="114" cy="122" r="5" fill="#E14B32" stroke="#1F1A17" stroke-width="2"/>
                <circle cx="123" cy="119" r="5" fill="#E14B32" stroke="#1F1A17" stroke-width="2"/>
                <path d="M102 113 C98 103, 110 100, 111 110 Z" fill="#15803D" stroke="#1F1A17" stroke-width="2"/>
                <!-- Crest -->
                <path d="M66 44 L76 22 L82 44 Z" fill="#E14B32" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Tail -->
                <path d="M40 86 L16 98 L24 106 L46 96 Z" fill="#B91C1C" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Body -->
                <ellipse cx="72" cy="76" rx="30" ry="31" fill="#E14B32" stroke="#1F1A17" stroke-width="2.8"/>
                <!-- Black face mask -->
                <path d="M84 52 C98 52, 102 72, 86 75 C80 72, 78 58, 84 52 Z" fill="#1F1A17"/>
                <circle cx="88" cy="61" r="2.8" fill="#FFFFFF"/>
                <!-- Wing -->
                <path d="M46 72 C42 58, 68 58, 70 78 C64 90, 48 86, 46 72 Z" fill="#B91C1C" stroke="#1F1A17" stroke-width="2.5"/>
                <path d="M52 68 C56 67, 61 69, 64 73 M51 75 C56 75, 61 76, 64 79" stroke="#1F1A17" stroke-width="2" stroke-linecap="round"/>
                <!-- Beak holding coffee cherry -->
                <path d="M99 60 L114 63 L99 69 Z" fill="#F59E0B" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <circle cx="115" cy="66" r="4" fill="#15803D" stroke="#1F1A17" stroke-width="2"/>
                <!-- Claws -->
                <path d="M64 105 L63 114 M79 105 L80 114" stroke="#1F1A17" stroke-width="2.8" stroke-linecap="round"/>
              </svg>

            {% when 3 %}
              <!-- Bird 3: Plump Green Tea/Matcha Wren with Scarf -->
              <svg class="riso-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <circle cx="77" cy="83" rx="34" ry="30" fill="#2563EB" opacity="0.2"/>
                <!-- Cocked Wren Tail -->
                <path d="M42 74 L22 46 L34 44 L50 68 Z" fill="#15803D" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Body -->
                <ellipse cx="74" cy="80" rx="32" ry="27" fill="#4ADE80" stroke="#1F1A17" stroke-width="2.8"/>
                <!-- Belly & speckles -->
                <ellipse cx="78" cy="87" rx="20" ry="15" fill="#FEF9C3" stroke="#1F1A17" stroke-width="2"/>
                <circle cx="72" cy="86" r="1.5" fill="#1F1A17"/>
                <circle cx="80" cy="90" r="1.5" fill="#1F1A17"/>
                <circle cx="86" cy="85" r="1.5" fill="#1F1A17"/>
                <!-- Cozy Scarf -->
                <path d="M56 71 Q76 80 98 69" stroke="#E14B32" stroke-width="8" stroke-linecap="round"/>
                <path d="M56 71 Q76 80 98 69" stroke="#1F1A17" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/>
                <path d="M62 74 L55 92 L65 94 L69 76 Z" fill="#E14B32" stroke="#1F1A17" stroke-width="2.2" stroke-linejoin="round"/>
                <!-- Wing -->
                <path d="M48 76 C44 62, 68 62, 70 78 C64 88, 50 86, 48 76 Z" fill="#16A34A" stroke="#1F1A17" stroke-width="2.5"/>
                <!-- Eyebrow & Eye -->
                <path d="M78 52 Q86 48 94 53" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round"/>
                <circle cx="86" cy="59" r="3.4" fill="#1F1A17"/>
                <circle cx="87" cy="58" r="1.1" fill="#FFFFFF"/>
                <!-- Beak -->
                <path d="M104 60 L118 58 L105 66 Z" fill="#F59E0B" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Legs -->
                <path d="M66 106 L64 124 M59 124 L69 124 M82 106 L84 124 M79 124 L89 124" stroke="#1F1A17" stroke-width="2.5" stroke-linecap="round"/>
              </svg>

            {% when 4 %}
              <!-- Bird 4: Expressive Night Owl with Mug -->
              <svg class="riso-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <ellipse cx="78" cy="82" rx="33" ry="34" fill="#E14B32" opacity="0.22"/>
                <!-- Ear tufts -->
                <path d="M46 48 L36 28 L58 38 Z" fill="#7C3AED" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M102 48 L112 28 L90 38 Z" fill="#7C3AED" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Body -->
                <ellipse cx="74" cy="78" rx="33" ry="35" fill="#A78BFA" stroke="#1F1A17" stroke-width="2.8"/>
                <!-- Belly chevrons -->
                <ellipse cx="74" cy="89" rx="21" ry="18" fill="#FFFDF7" stroke="#1F1A17" stroke-width="2"/>
                <path d="M64 84 L69 88 L74 84 L79 88 L84 84 M66 93 L71 97 L76 93 L81 97" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                <!-- Big Spectacle Eyes -->
                <circle cx="60" cy="59" r="12" fill="#FFFFFF" stroke="#1F1A17" stroke-width="2.6"/>
                <circle cx="88" cy="59" r="12" fill="#FFFFFF" stroke="#1F1A17" stroke-width="2.6"/>
                <line x1="72" y1="59" x2="76" y2="59" stroke="#1F1A17" stroke-width="2.6"/>
                <circle cx="61" cy="60" r="4.5" fill="#1F1A17"/>
                <circle cx="87" cy="60" r="4.5" fill="#1F1A17"/>
                <circle cx="62.5" cy="58.5" r="1.5" fill="#FFFFFF"/>
                <circle cx="88.5" cy="58.5" r="1.5" fill="#FFFFFF"/>
                <!-- Beak -->
                <path d="M70 64 L78 64 L74 73 Z" fill="#F59E0B" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Wing holding cup -->
                <path d="M40 72 C34 86, 44 98, 52 88 C50 80, 46 74, 40 72 Z" fill="#7C3AED" stroke="#1F1A17" stroke-width="2.5"/>
                <path d="M108 72 C114 86, 104 98, 96 88 C98 80, 102 74, 108 72 Z" fill="#7C3AED" stroke="#1F1A17" stroke-width="2.5"/>
                <!-- Feet -->
                <path d="M62 112 L59 124 M62 112 L65 124 M86 112 L83 124 M86 112 L89 124" stroke="#F59E0B" stroke-width="2.8" stroke-linecap="round"/>
              </svg>

            {% else %}
              <!-- Bird 5: Dapper Toucan / Tropical Roaster -->
              <svg class="riso-bird-svg" viewBox="0 0 150 150" fill="none" aria-hidden="true">
                <circle cx="72" cy="80" r="32" fill="#2563EB" opacity="0.22"/>
                <!-- Tail -->
                <path d="M42 86 L20 108 L34 114 L50 96 Z" fill="#1F1A17" stroke="#1F1A17" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Body -->
                <ellipse cx="66" cy="80" rx="26" ry="30" fill="#2D2622" stroke="#1F1A17" stroke-width="2.8"/>
                <!-- Yellow bib -->
                <path d="M62 54 C80 54, 88 70, 82 86 C70 86, 60 76, 62 54 Z" fill="#FBBF24" stroke="#1F1A17" stroke-width="2.2"/>
                <!-- Wing -->
                <path d="M44 74 C40 60, 62 60, 64 80 C58 92, 46 88, 44 74 Z" fill="#1F1A17" stroke="#FFFDF7" stroke-width="1.8"/>
                <!-- Eye ring -->
                <circle cx="75" cy="60" r="6" fill="#60A5FA" stroke="#1F1A17" stroke-width="2"/>
                <circle cx="76" cy="60" r="2.5" fill="#1F1A17"/>
                <!-- Big colorful beak -->
                <path d="M84 52 C110 48, 126 58, 124 72 L84 70 Z" fill="#F59E0B" stroke="#1F1A17" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M112 53 C122 57, 125 64, 124 72 L112 71 Z" fill="#E14B32" stroke="#1F1A17" stroke-width="2.2" stroke-linejoin="round"/>
                <!-- Feet -->
                <path d="M60 109 L58 124 M53 124 L63 124 M74 109 L76 124 M71 124 L81 124" stroke="#2563EB" stroke-width="2.8" stroke-linecap="round"/>
              </svg>
          {% endcase %}
        </div>

        <h2 class="riso-title-card">{{ r.card_title | default: r.title }}</h2>
        {% if r.descriptor %}
          <p class="riso-desc">{{ r.descriptor }}</p>
        {% endif %}

        {% if r.tasting_notes %}
          {% assign notes_list = r.tasting_notes | split: ", " %}
          <div class="riso-notes">
            {% for note in notes_list limit:3 %}
              <span class="riso-note">{{ note }}</span>
            {% endfor %}
          </div>
        {% endif %}

        <div class="riso-footer">
          <div class="riso-price">
            {% if r.temporary_price and r.temporary_price["12oz"] %}
              <s>${{ r.price["12oz"] }}</s>
              <span class="riso-price-sale">${{ r.temporary_price["12oz"] }}</span>
            {% else %}
              <span>${{ r.price["12oz"] }}</span>
            {% endif %}
          </div>
          <span class="riso-cta">Read Issue &rarr;</span>
        </div>
      </a>
    {% endfor %}
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.riso-filter-btn');
    var cards = document.querySelectorAll('#riso-shop-grid .riso-card');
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

---
layout: fairplay-shell
title: Shop Coffees (Pedestal Gallery)
permalink: /shop-fairplay-pedestals/
subscriptions_url: /subscriptions-fairplay-pedestals/
---

<style>
  .fppd-page {
    background: #fcfbfa;
    color: #191918;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    padding: 2.25rem 1.25rem 5rem;
  }
  .fppd-wrap {
    max-width: 68rem;
    margin: 0 auto;
  }
  .fppd-head {
    text-align: center;
    margin: 0 auto 3rem;
  }
  .fppd-title {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(2.6rem, 6vw, 3.6rem);
    font-weight: 700;
    line-height: 1;
    margin: 0 0 0.5rem;
  }
  .fppd-sub {
    font-size: 0.95rem;
    color: #66635b;
    margin: 0;
  }
  .fppd-grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3.25rem 2.5rem;
  }
  @media (min-width: 640px) {
    .fppd-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3.5rem 2.75rem;
    }
  }
  @media (min-width: 1024px) {
    .fppd-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4rem 2.75rem;
    }
  }
  .fppd-item {
    --roast-color: #c98a09;
    --roast-bg: #f8f6f0;
  }
  .fppd-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    text-decoration: none;
    color: inherit;
    transition: transform 0.2s ease;
  }
  .fppd-link:hover {
    transform: translateY(-4px);
  }
  .fppd-stage {
    position: relative;
    width: 100%;
    height: clamp(220px, 52vw, 265px);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
  }
  .fppd-pedestal {
    position: absolute;
    width: 210px;
    height: 210px;
    background: var(--roast-bg);
    z-index: 0;
    transition: transform 0.25s ease;
  }
  .fppd-item[data-category="single origin"] .fppd-pedestal {
    border-radius: 50%;
  }
  .fppd-item[data-category="blend"] .fppd-pedestal {
    width: 195px;
    height: 230px;
    border-radius: 999px 999px 24px 24px;
  }
  .fppd-item[data-category="seasonal"] .fppd-pedestal {
    width: 185px;
    height: 185px;
    border-radius: 26px;
    transform: rotate(45deg);
  }
  .fppd-link:hover .fppd-pedestal {
    transform: scale(1.04);
  }
  .fppd-item[data-category="seasonal"] .fppd-link:hover .fppd-pedestal {
    transform: rotate(45deg) scale(1.04);
  }
  .fppd-stage img {
    position: relative;
    z-index: 1;
    max-width: 88%;
    max-height: 92%;
    object-fit: contain;
  }
  .fppd-kicker {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--roast-color);
    margin: 0 0 0.25rem;
  }
  .fppd-name {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(1.85rem, 4.5vw, 2.25rem);
    font-weight: 700;
    line-height: 1.05;
    text-transform: uppercase;
    margin: 0 0 0.3rem;
  }
  .fppd-notes {
    font-size: 0.86rem;
    line-height: 1.4;
    color: #66635b;
    max-width: 24ch;
    margin: 0 0 0.55rem;
  }
  .fppd-price {
    font-size: 0.95rem;
    font-weight: 700;
  }
  .fppd-price s {
    color: #66635b;
    font-weight: 500;
    margin-right: 0.25rem;
    font-size: 0.84rem;
  }
</style>

<div class="fppd-page">
  <div class="fppd-wrap">
    <header class="fppd-head">
      <h1 class="fppd-title">Shop Coffees</h1>
      <p class="fppd-sub">Roasted to order · Free local delivery</p>
    </header>

    <ul class="fppd-grid">
      {% assign all_roasts = site.roasts | sort: "order" %}
      {% for r in all_roasts %}
        {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}{% continue %}{% endif %}
        {% assign level_info = site.data.roast_levels[r.roast_level] %}
        {% assign cat_slug = r.category | downcase %}
        {% assign fp_path = "/images/ywr-birds-fairplay/" | append: r.mascot | append: "-transparent.png" %}
        {% assign has_fp = site.static_files | where: "path", fp_path | size %}
        {% if has_fp > 0 %}{% assign bird_src = fp_path | relative_url %}{% else %}{% assign bird_src = "/images/ywr-birds-minimal/" | append: r.mascot | append: "-transparent.png" | relative_url %}{% endif %}
        {% assign roast_bg = "#f8f6f0" %}
        {% assign roast_color = "#c98a09" %}
        {% case r.mascot %}
          {% when "black-capped-chickadee" %}
            {% if r.slug == "brazil-natural" %}{% assign roast_bg = "#eaf0e0" %}{% assign roast_color = "#556b43" %}{% else %}{% assign roast_bg = "#f4eadc" %}{% assign roast_color = "#946438" %}{% endif %}
          {% when "bluebird" %}{% assign roast_bg = "#e4edf6" %}{% assign roast_color = "#3b658f" %}
          {% when "canary" %}{% assign roast_bg = "#ebe9e4" %}{% assign roast_color = "#3d3b38" %}
          {% when "cardinal" %}{% assign roast_bg = "#fae3de" %}{% assign roast_color = "#b33425" %}
          {% when "chimney-swift" %}{% assign roast_bg = "#f1e8df" %}{% assign roast_color = "#7a533c" %}
          {% when "common-grackle" %}{% assign roast_bg = "#e2efef" %}{% assign roast_color = "#2f5f63" %}
          {% when "grey-catbird" %}{% assign roast_bg = "#eaedf0" %}{% assign roast_color = "#545f69" %}
          {% when "hummingbird" %}{% assign roast_bg = "#e6f1e6" %}{% assign roast_color = "#49734e" %}
          {% when "mourning-dove" %}{% assign roast_bg = "#f3ebe3" %}{% assign roast_color = "#8c6b4d" %}
          {% when "osprey" %}{% assign roast_bg = "#f7efda" %}{% assign roast_color = "#8f6518" %}
          {% when "robin" %}{% assign roast_bg = "#fbe7df" %}{% assign roast_color = "#b34d2c" %}
          {% when "kingfisher" %}{% assign roast_bg = "#e3eff4" %}{% assign roast_color = "#2e6b82" %}
          {% when "goldfinch" %}{% assign roast_bg = "#fbf1d4" %}{% assign roast_color = "#9c6d0a" %}
          {% when "baltimore-oriole" %}{% assign roast_bg = "#fce8dc" %}{% assign roast_color = "#bd5617" %}
          {% when "rose-breasted-grosbeak" %}{% assign roast_bg = "#f9e3e7" %}{% assign roast_color = "#9e3344" %}
          {% when "turkey" %}{% assign roast_bg = "#f2e7de" %}{% assign roast_color = "#7d4626" %}
        {% endcase %}
        <li class="fppd-item" data-category="{{ cat_slug }}" style="--roast-bg: {{ roast_bg }}; --roast-color: {{ roast_color }};">
          <a href="{{ '/fairplay-item-yoto/?roast=' | append: r.slug | relative_url }}" class="fppd-link">
            <div class="fppd-stage">
              <span class="fppd-pedestal" aria-hidden="true"></span>
              <img src="{{ bird_src }}" alt="{{ r.title | escape }}" loading="lazy" decoding="async">
            </div>
            <p class="fppd-kicker">{{ r.category }}{% if level_info %} · {{ level_info.layman }}{% endif %}</p>
            <h2 class="fppd-name">{{ r.card_title | default: r.title }}</h2>
            <p class="fppd-notes">{{ r.tasting_notes }}</p>
            <span class="fppd-price">
              {% if r.temporary_price and r.temporary_price["12oz"] %}
                <s>${{ r.price["12oz"] }}</s>${{ r.temporary_price["12oz"] }}
              {% else %}
                ${{ r.price["12oz"] }}
              {% endif %}
            </span>
          </a>
        </li>
      {% endfor %}
    </ul>
  </div>
</div>

---
layout: fairplay-shell
title: Shop Coffees (Editorial Bands)
permalink: /shop-fairplay-bands/
subscriptions_url: /subscriptions-fairplay-bands/
---

<style>
  .fpb-page {
    background: #fcfbfa;
    color: #191918;
    font-family: 'Figtree', var(--font-sans, sans-serif);
  }
  .fpb-head {
    text-align: center;
    padding: 2.5rem 1.25rem 2.25rem;
  }
  .fpb-title {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(2.6rem, 6vw, 3.6rem);
    font-weight: 700;
    line-height: 1;
    margin: 0 0 0.5rem;
  }
  .fpb-sub {
    font-size: 0.95rem;
    color: #66635b;
    margin: 0;
  }
  .fpb-band {
    --roast-color: #c98a09;
    background: #fcfbfa;
    border-top: 1px solid #ece7db;
  }
  .fpb-band:nth-of-type(even) {
    background: #f8f6f0;
  }
  .fpb-link {
    max-width: 60rem;
    margin: 0 auto;
    padding: 3rem 1.25rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    align-items: center;
    text-decoration: none;
    color: inherit;
  }
  @media (min-width: 720px) {
    .fpb-link {
      grid-template-columns: 280px 1fr;
      gap: 3.5rem;
      padding: 4rem 1.5rem;
    }
  }
  .fpb-art {
    display: flex;
    align-items: center;
    justify-content: center;
    height: clamp(200px, 48vw, 260px);
  }
  .fpb-art img {
    max-width: 92%;
    max-height: 100%;
    object-fit: contain;
    transition: transform 0.25s ease;
  }
  .fpb-link:hover .fpb-art img {
    transform: scale(1.04);
  }
  .fpb-copy {
    text-align: center;
  }
  @media (min-width: 720px) {
    .fpb-copy {
      text-align: left;
    }
  }
  .fpb-kicker {
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--roast-color);
    margin: 0 0 0.35rem;
  }
  .fpb-name {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(2.2rem, 5vw, 3rem);
    font-weight: 700;
    line-height: 1;
    text-transform: uppercase;
    margin: 0 0 0.6rem;
  }
  .fpb-desc {
    font-size: 0.94rem;
    line-height: 1.6;
    color: #66635b;
    max-width: 48ch;
    margin: 0 auto 0.75rem;
  }
  @media (min-width: 720px) {
    .fpb-desc {
      margin: 0 0 0.75rem;
    }
  }
  .fpb-meta {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.65rem 1.25rem;
    font-size: 0.9rem;
    font-weight: 700;
  }
  .fpb-notes {
    color: var(--roast-color);
    font-weight: 600;
    font-size: 0.85rem;
  }
  .fpb-price s {
    color: #66635b;
    font-weight: 500;
    margin-right: 0.25rem;
  }
</style>

<div class="fpb-page">
  <header class="fpb-head">
    <h1 class="fpb-title">Shop Coffees</h1>
    <p class="fpb-sub">Roasted to order · Free local delivery</p>
  </header>

  {% assign all_roasts = site.roasts | sort: "order" %}
  {% for r in all_roasts %}
    {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}{% continue %}{% endif %}
    {% assign level_info = site.data.roast_levels[r.roast_level] %}
    {% assign fp_path = "/images/ywr-birds-fairplay/" | append: r.mascot | append: "-transparent.png" %}
    {% assign has_fp = site.static_files | where: "path", fp_path | size %}
    {% if has_fp > 0 %}{% assign bird_src = fp_path | relative_url %}{% else %}{% assign bird_src = "/images/ywr-birds-minimal/" | append: r.mascot | append: "-transparent.png" | relative_url %}{% endif %}
    {% assign roast_color = "#c98a09" %}
    {% case r.mascot %}
      {% when "black-capped-chickadee" %}
        {% if r.slug == "brazil-natural" %}{% assign roast_color = "#556b43" %}{% else %}{% assign roast_color = "#946438" %}{% endif %}
      {% when "bluebird" %}{% assign roast_color = "#3b658f" %}
      {% when "canary" %}{% assign roast_color = "#3d3b38" %}
      {% when "cardinal" %}{% assign roast_color = "#b33425" %}
      {% when "chimney-swift" %}{% assign roast_color = "#7a533c" %}
      {% when "common-grackle" %}{% assign roast_color = "#2f5f63" %}
      {% when "grey-catbird" %}{% assign roast_color = "#545f69" %}
      {% when "hummingbird" %}{% assign roast_color = "#49734e" %}
      {% when "mourning-dove" %}{% assign roast_color = "#8c6b4d" %}
      {% when "osprey" %}{% assign roast_color = "#294f6b" %}
      {% when "robin" %}{% assign roast_color = "#b34d2c" %}
      {% when "kingfisher" %}{% assign roast_color = "#2e6b82" %}
      {% when "goldfinch" %}{% assign roast_color = "#9c6d0a" %}
      {% when "baltimore-oriole" %}{% assign roast_color = "#bd5617" %}
      {% when "rose-breasted-grosbeak" %}{% assign roast_color = "#9e3344" %}
      {% when "turkey" %}{% assign roast_color = "#7d4626" %}
    {% endcase %}
    <section class="fpb-band" style="--roast-color: {{ roast_color }};">
      <a href="{{ '/fairplay-item-yoto/?roast=' | append: r.slug | relative_url }}" class="fpb-link">
        <div class="fpb-art">
          <img src="{{ bird_src }}" alt="{{ r.title | escape }}" loading="lazy" decoding="async">
        </div>
        <div class="fpb-copy">
          <p class="fpb-kicker">{{ r.category }}{% if level_info %} · {{ level_info.layman }}{% endif %}</p>
          <h2 class="fpb-name">{{ r.card_title | default: r.title }}</h2>
          <p class="fpb-desc">{{ r.intro | default: r.description }}</p>
          <div class="fpb-meta">
            <span class="fpb-price">
              {% if r.temporary_price and r.temporary_price["12oz"] %}
                <s>${{ r.price["12oz"] }}</s>${{ r.temporary_price["12oz"] }}
              {% else %}
                ${{ r.price["12oz"] }}
              {% endif %}
            </span>
            {% if r.tasting_notes %}<span class="fpb-notes">{{ r.tasting_notes }}</span>{% endif %}
          </div>
        </div>
      </a>
    </section>
  {% endfor %}
</div>

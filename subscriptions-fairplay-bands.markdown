---
layout: fairplay-shell
title: Subscriptions
permalink: /subscriptions-fairplay-bands/
coffees_url: /shop-fairplay-bands/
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
    <h1 class="fpb-title">Subscriptions</h1>
    <p class="fpb-sub">Every Four Weeks · Pause or Cancel Anytime</p>
  </header>

  {% assign all_roasts = site.subscriptions | sort: "order" %}
  {% for r in all_roasts %}
    
    {% assign level_info = site.data.roast_levels[r.roast_level] %}
    {% assign fp_path = "/images/ywr-birds-fairplay/" | append: r.slug | append: "-transparent.png" %}
    {% assign has_fp = site.static_files | where: "path", fp_path | size %}
    {% if has_fp > 0 %}{% assign bird_src = fp_path | relative_url %}{% else %}{% assign bird_src = "/images/" | append: r.mascot_file | relative_url %}{% endif %}
    {% assign roast_bg = "#f8f6f0" %}
        {% assign roast_color = "#c98a09" %}
        {% case r.slug %}
          {% when "the-migrator" %}{% assign roast_bg = "#e6eff4" %}{% assign roast_color = "#3b658f" %}
          {% when "wingshot-collective" %}{% assign roast_bg = "#f2ebe4" %}{% assign roast_color = "#7a533c" %}
          {% when "fledglings" %}{% assign roast_bg = "#fbf1d4" %}{% assign roast_color = "#9c6d0a" %}
          {% when "murmurations" %}{% assign roast_bg = "#eaedf0" %}{% assign roast_color = "#4e5964" %}
          {% when "runts-rations" %}{% assign roast_bg = "#fbeae3" %}{% assign roast_color = "#b34d2c" %}
          {% when "rubber-duck-club" %}{% assign roast_bg = "#e9f2e9" %}{% assign roast_color = "#49734e" %}
        {% endcase %}
    <section class="fpb-band" style="--roast-color: {{ roast_color }};">
      <a href="{{ '/fairplay-item-yoto/?sub=' | append: r.slug | relative_url }}" class="fpb-link">
        <div class="fpb-art">
          <img src="{{ bird_src }}" alt="{{ r.title | escape }}" loading="lazy" decoding="async">
        </div>
        <div class="fpb-copy">
          <p class="fpb-kicker">Monthly{% if level_info %} · {{ r.subtitle }}{% endif %}</p>
          <h2 class="fpb-name">{{ r.card_title | default: r.title }}</h2>
          <p class="fpb-desc">{{ r.intro | default: r.description }}</p>
          <div class="fpb-meta">
            <span class="fpb-price">
              {% if r.temporary_price and r.temporary_price["12oz"] %}
                <s>${{ r.price["12oz"] }}/mo</s>${{ r.temporary_price["12oz"] }}
              {% else %}
                ${{ r.price["12oz"] }}/mo
              {% endif %}
            </span>
            {% if r.tasting_notes %}<span class="fpb-notes">{{ r.subtitle }}</span>{% endif %}
          </div>
        </div>
      </a>
    </section>
  {% endfor %}
</div>

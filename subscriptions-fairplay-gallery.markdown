---
layout: fairplay-shell
title: Subscriptions
permalink: /subscriptions-fairplay-gallery/
coffees_url: /shop-fairplay-gallery/
---

<style>
  .fpg-page {
    background: #fcfbfa;
    color: #191918;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    padding: 2.25rem 1.25rem 5rem;
  }

  .fpg-wrap {
    max-width: 68rem;
    margin: 0 auto;
  }

  .fpg-head {
    text-align: center;
    margin: 0 auto 3rem;
    max-width: 38rem;
  }

  .fpg-title {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(2.6rem, 6vw, 3.6rem);
    font-weight: 700;
    line-height: 1;
    margin: 0 0 0.55rem;
  }

  .fpg-sub {
    font-size: 0.96rem;
    color: #66635b;
    margin: 0;
  }

  .fpg-grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3.25rem 2.5rem;
  }

  @media (min-width: 640px) {
    .fpg-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3.5rem 3rem;
    }
  }

  @media (min-width: 1024px) {
    .fpg-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4rem 2.75rem;
    }
  }

  .fpg-item {
    --roast-color: #c98a09;
    display: flex;
  }

  .fpg-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    width: 100%;
    text-decoration: none;
    color: inherit;
    padding: 0.5rem 0.75rem 1.25rem;
    border-bottom: 1px solid #ece7db;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .fpg-link:hover {
    transform: translateY(-4px);
    border-bottom-color: var(--roast-color);
  }

  .fpg-art {
    width: 100%;
    height: clamp(220px, 52vw, 270px);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
  }

  @media (min-width: 640px) {
    .fpg-art {
      height: 250px;
    }
  }

  .fpg-art img {
    max-width: 92%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    transition: transform 0.25s ease;
  }

  .fpg-link:hover .fpg-art img {
    transform: scale(1.04);
  }

  .fpg-kicker {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--roast-color);
    margin: 0 0 0.3rem;
  }

  .fpg-name {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(1.85rem, 4.5vw, 2.25rem);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    margin: 0 0 0.35rem;
  }

  .fpg-notes {
    font-size: 0.88rem;
    line-height: 1.45;
    color: #66635b;
    max-width: 24ch;
    margin: 0 0 0.9rem;
    flex: 1;
  }

  .fpg-foot {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    font-size: 0.95rem;
    font-weight: 700;
  }

  .fpg-price s {
    color: #66635b;
    font-weight: 500;
    margin-right: 0.25rem;
    font-size: 0.84rem;
  }
</style>

<div class="fpg-page">
  <div class="fpg-wrap">
    <header class="fpg-head">
      <h1 class="fpg-title">Subscriptions</h1>
      <p class="fpg-sub">Every Four Weeks · Pause or Cancel Anytime</p>
    </header>

    <ul class="fpg-grid">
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

        <li class="fpg-item" style="--roast-color: {{ roast_color }};">
          <a href="{{ r.url | relative_url }}" class="fpg-link">
            <div class="fpg-art">
              <img src="{{ bird_src }}" alt="{{ r.title | escape }}" loading="lazy" decoding="async">
            </div>
            <p class="fpg-kicker">Monthly{% if level_info %} · {{ r.subtitle }}{% endif %}</p>
            <h2 class="fpg-name">{{ r.card_title | default: r.title }}</h2>
            <p class="fpg-notes">{{ r.subtitle }}</p>
            <div class="fpg-foot">
              <span class="fpg-price">
                {% if r.temporary_price and r.temporary_price["12oz"] %}
                  <s>${{ r.price["12oz"] }}/mo</s>${{ r.temporary_price["12oz"] }}
                {% else %}
                  ${{ r.price["12oz"] }}/mo
                {% endif %}
              </span>
            </div>
          </a>
        </li>
      {% endfor %}
    </ul>
  </div>
</div>

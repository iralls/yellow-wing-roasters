---
layout: fairplay-shell
title: Subscriptions
permalink: /subscriptions-fairplay-spreads/
coffees_url: /shop-fairplay-spreads/
---

<style>
  .fpsp-page {
    background: #fcfbfa;
    color: #191918;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    padding: 2.25rem 1.25rem 5rem;
  }
  .fpsp-wrap {
    max-width: 60rem;
    margin: 0 auto;
  }
  .fpsp-head {
    text-align: center;
    margin: 0 auto 3rem;
  }
  .fpsp-title {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(2.6rem, 6vw, 3.6rem);
    font-weight: 700;
    line-height: 1;
    margin: 0 0 0.5rem;
  }
  .fpsp-sub {
    font-size: 0.95rem;
    color: #66635b;
    margin: 0;
  }
  .fpsp-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }
  .fpsp-item {
    --roast-color: #c98a09;
    border-top: 1px solid #ece7db;
  }
  .fpsp-item:last-child {
    border-bottom: 1px solid #ece7db;
  }
  .fpsp-link {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    align-items: center;
    padding: 2.5rem 0.5rem;
    text-decoration: none;
    color: inherit;
    transition: opacity 0.2s ease;
  }
  @media (min-width: 720px) {
    .fpsp-link {
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      padding: 3rem 1rem;
    }
    .fpsp-item:nth-child(even) .fpsp-art {
      order: 2;
    }
    .fpsp-item:nth-child(even) .fpsp-copy {
      order: 1;
      text-align: right;
    }
  }
  .fpsp-art {
    display: flex;
    align-items: center;
    justify-content: center;
    height: clamp(210px, 50vw, 275px);
  }
  .fpsp-art img {
    max-width: 90%;
    max-height: 100%;
    object-fit: contain;
    transition: transform 0.25s ease;
  }
  .fpsp-link:hover .fpsp-art img {
    transform: scale(1.04);
  }
  .fpsp-copy {
    text-align: center;
  }
  @media (min-width: 720px) {
    .fpsp-copy {
      text-align: left;
    }
  }
  .fpsp-kicker {
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--roast-color);
    margin: 0 0 0.35rem;
  }
  .fpsp-name {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(2.1rem, 4.5vw, 2.75rem);
    font-weight: 700;
    line-height: 1.02;
    text-transform: uppercase;
    margin: 0 0 0.55rem;
  }
  .fpsp-desc {
    font-size: 0.92rem;
    line-height: 1.55;
    color: #66635b;
    margin: 0 0 0.75rem;
  }
  .fpsp-notes {
    font-size: 0.84rem;
    font-weight: 600;
    color: #191918;
    margin: 0 0 0.75rem;
  }
  .fpsp-price {
    font-size: 1rem;
    font-weight: 700;
  }
  .fpsp-price s {
    color: #66635b;
    font-weight: 500;
    margin-right: 0.3rem;
    font-size: 0.86rem;
  }
</style>

<div class="fpsp-page">
  <div class="fpsp-wrap">
    <header class="fpsp-head">
      <h1 class="fpsp-title">Subscriptions</h1>
      <p class="fpsp-sub">Every Four Weeks · Pause or Cancel Anytime</p>
    </header>

    <ul class="fpsp-list">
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
        <li class="fpsp-item" style="--roast-color: {{ roast_color }};">
          <a href="{{ '/fairplay-item-yoto/?sub=' | append: r.slug | relative_url }}" class="fpsp-link">
            <div class="fpsp-art">
              <img src="{{ bird_src }}" alt="{{ r.title | escape }}" loading="lazy" decoding="async">
            </div>
            <div class="fpsp-copy">
              <p class="fpsp-kicker">Monthly{% if level_info %} · {{ r.subtitle }}{% endif %}</p>
              <h2 class="fpsp-name">{{ r.card_title | default: r.title }}</h2>
              <p class="fpsp-desc">{{ r.intro | default: r.description }}</p>
              {% if r.tasting_notes %}<p class="fpsp-notes">{{ r.subtitle }}</p>{% endif %}
              <span class="fpsp-price">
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

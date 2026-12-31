---
layout: fairplay-shell
title: Shop Coffees (Wide 3-Column Cards)
permalink: /shop-fairplay-shell-wide/
subscriptions_url: /subscriptions-fairplay-shell-wide/
---

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&family=Lato:ital,wght@0,400;0,700;0,900;1,400&family=Sanchez:ital@0;1&display=swap" rel="stylesheet">

<style>
  .fp-page {
    --fp-bg: #fcfbfa;
    --fp-card-front: #f8f6f0;
    --fp-card-back: #fcfbfa;
    --fp-border: #ded8c8;
    --fp-ink: #191918;
    --fp-muted: #66635b;
    --fp-accent: #c98a09;
    background-color: var(--fp-bg);
    color: var(--fp-ink);
    font-family: 'Figtree', var(--font-sans, sans-serif);
    min-height: 100vh;
    padding: 2.5rem 1.25rem 5rem;
  }

  .fp-page {
    padding: 2.25rem clamp(1rem, 2.5vw, 2.5rem) 5rem;
  }

  .fp-container {
    max-width: 76rem;
    width: 100%;
    margin: 0 auto;
  }

  /* Hero */
  .fp-hero {
    text-align: center;
    max-width: 44rem;
    margin: 0 auto 2.5rem;
  }

  .fp-kicker {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--fp-accent);
    margin: 0 0 0.75rem;
  }

  .fp-title {
    font-family: 'Amatic SC', var(--ywr-display, cursive, sans-serif);
    font-weight: 700;
    font-size: clamp(2.6rem, 5.5vw, 3.6rem);
    line-height: 1.05;
    color: var(--fp-ink);
    margin: 0 0 0.85rem;
  }

  .fp-subtitle {
    font-size: 1.02rem;
    line-height: 1.6;
    color: var(--fp-muted);
    margin: 0;
  }

  /* Filter Card */
  .fp-filter-box {
    max-width: 56rem;
    margin: 0 auto 2rem;
    background: var(--fp-card-front);
    border: 1px solid var(--fp-border);
    border-radius: 1rem;
    padding: 1.75rem 1.5rem 1.35rem;
  }

  .fp-filter-heading {
    font-family: 'Amatic SC', var(--ywr-display, cursive, sans-serif);
    font-weight: 700;
    font-size: clamp(1.75rem, 3.5vw, 2.2rem);
    color: var(--fp-ink);
    text-align: center;
    margin: 0 0 1rem;
  }

  .fp-filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.65rem;
  }

  .fp-filter-btn {
    appearance: none;
    background: var(--fp-bg);
    color: var(--fp-ink);
    border: 1px solid var(--fp-border);
    border-radius: 9999px;
    padding: 0.5rem 1.2rem;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.875rem;
    font-weight: 700;
    cursor: pointer;
    transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
  }

  .fp-filter-btn:hover {
    border-color: var(--fp-accent);
    color: var(--fp-accent);
  }

  .fp-filter-btn.is-active {
    background: var(--fp-accent);
    border-color: var(--fp-accent);
    color: #ffffff;
  }

  .fp-filter-btn:focus-visible {
    outline: 2px solid #8b5a00;
    outline-offset: 2px;
  }

  .fp-helper-note {
    text-align: center;
    font-size: 0.875rem;
    font-style: italic;
    color: #525252;
    margin: 0 0 0.75rem;
  }

  .fp-count-status {
    text-align: center;
    font-size: 1rem;
    color: #303030;
    margin: 0 0 1.75rem;
  }

  /* 5:7 Playing Cards Grid */
  .fp-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(1.25rem, 2.4vw, 2.75rem);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  @media (max-width: 960px) {
    .fp-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }
  }

  @media (max-width: 720px) {
    .ywr-band-wrap--promo,
    .ywr-footer,
    .fp-footer {
      display: none !important;
    }

    html {
      height: 100dvh;
      overflow: hidden;
      overscroll-behavior: none;
    }

    body {
      height: 100dvh;
      overflow: hidden;
      overscroll-behavior: none;
      display: flex;
      flex-direction: column;
    }

    .ywr-header,
    .fp-header,
    .fp-promo {
      flex-shrink: 0;
    }

    .fp-page {
      padding: 0;
      min-height: 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .fp-container {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      margin: 0;
    }

    .fp-hero,
    .fp-filter-heading,
    .fp-helper-note,
    .fp-count-status {
      display: none;
    }

    .fp-filter-box {
      margin: 0;
      border-radius: 0;
      border: 0;
      border-bottom: 1px solid var(--ywr-surface2, #e8e4db);
      padding: 0.65rem 0.9rem;
      box-shadow: none;
      background: var(--ywr-bg, #fcfbfa);
      flex-shrink: 0;
    }

    .fp-filters {
      flex-wrap: nowrap;
      overflow-x: auto;
      justify-content: flex-start;
      scrollbar-width: none;
    }

    .fp-filters::-webkit-scrollbar {
      display: none;
    }

    .fp-filter-btn {
      flex-shrink: 0;
      padding: 0.4rem 0.95rem;
      font-size: 0.8rem;
    }

    .fp-grid {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 1rem;
      overflow-x: auto;
      overflow-y: hidden;
      scroll-snap-type: x mandatory;
      overscroll-behavior-x: contain;
      -webkit-overflow-scrolling: touch;
      padding: 1rem 9vw;
      background: #f2ede0;
      scrollbar-width: none;
    }

    .fp-grid::-webkit-scrollbar {
      display: none;
    }

    .fp-grid-item {
      flex: 0 0 82vw;
      max-width: 340px;
      scroll-snap-align: center;
      scroll-snap-stop: always;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
    }

    .fp-card {
      width: 100%;
      max-height: 100%;
      aspect-ratio: 5 / 7;
      touch-action: pan-x;
    }

    .fp-now-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.85rem 1rem calc(0.85rem + env(safe-area-inset-bottom));
      background: var(--fp-card-front);
      border-top: 1px solid var(--fp-border);
      flex-shrink: 0;
    }

    .fp-now-info {
      min-width: 0;
      flex: 1;
    }

    .fp-now-title {
      font-family: 'Amatic SC', var(--ywr-display, cursive, sans-serif);
      font-size: 1.55rem;
      font-weight: 700;
      line-height: 1;
      color: var(--fp-ink);
      margin: 0 0 0.15rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .fp-now-meta {
      font-size: 0.76rem;
      color: var(--fp-muted);
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .fp-now-actions {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      flex-shrink: 0;
    }

    .fp-now-flip {
      appearance: none;
      border: 1px solid var(--fp-border);
      background: var(--fp-bg);
      color: var(--fp-ink);
      border-radius: 9999px;
      padding: 0.55rem 0.85rem;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 700;
      min-height: 42px;
      cursor: pointer;
    }

    .fp-now-order {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 9999px;
      background: var(--fp-accent);
      color: #ffffff;
      text-decoration: none;
      font-size: 0.82rem;
      font-weight: 800;
      padding: 0.55rem 1rem;
      min-height: 42px;
      white-space: nowrap;
    }

    .fp-mobile-cue {
      display: none;
    }
  }

  .fp-now-bar {
    display: none;
  }

  .fp-mobile-cue {
    display: none;
  }

  .fp-grid-item[hidden] {
    display: none !important;
  }

  .fp-card {
    display: block;
    aspect-ratio: 5 / 7;
    width: 100%;
    text-decoration: none;
    color: #1e1e1e;
    perspective: 1100px;
    touch-action: pan-y;
  }

  .fp-card:hover {
    text-decoration: none;
    color: #1e1e1e;
  }

  .fp-card:focus-visible {
    outline: 3px solid #8b5a00;
    outline-offset: 3px;
    border-radius: 12px;
  }

  .fp-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (hover: hover) and (pointer: fine) {
    .fp-card:hover .fp-card-inner {
      transform: rotateY(180deg);
    }
  }

  .fp-card:focus-visible .fp-card-inner,
  .fp-card.is-flipped .fp-card-inner {
    transform: rotateY(180deg);
  }

  .fp-card-face {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: var(--fp-card-front);
    border: none;
    border-radius: 12px;
    padding: 1.15rem 1.1rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    box-sizing: border-box;
    transition: box-shadow 0.22s ease, background-color 0.2s ease, border-color 0.2s ease;
  }

  .fp-card-front {
    transform: rotateY(0deg);
  }

  .fp-card:hover .fp-card-face {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  }

  .fp-card-back {
    transform: rotateY(180deg);
    background-color: var(--fp-card-back);
  }

  @media (max-width: 720px) {
    .fp-card-front {
      transform: rotateX(0deg);
    }

    .fp-card-back {
      transform: rotateX(180deg);
    }

    .fp-card:focus-visible .fp-card-inner,
    .fp-card.is-flipped .fp-card-inner {
      transform: rotateX(180deg);
    }

    .fp-card.is-flipped.is-flip-down .fp-card-inner {
      transform: rotateX(-180deg);
    }
  }

  .fp-card-back-header {
    padding-bottom: 0.55rem;
    border-bottom: 1px solid var(--fp-border);
  }

  .fp-card-back-kicker {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.65rem;
    font-weight: 900;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--fp-accent);
    margin: 0 0 0.2rem;
  }

  .fp-card-back-title {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-weight: 700;
    font-size: clamp(1.25rem, 1.9vw, 1.5rem);
    line-height: 1.08;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #1e1e1e;
    margin: 0;
  }

  .fp-card-back-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 0.55rem;
    padding: 0.6rem 0;
    min-height: 0;
    overflow: hidden;
  }

  .fp-card-back-desc {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--fp-ink);
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .fp-card-back-specs {
    display: grid;
    gap: 0.3rem;
    margin: 0;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.72rem;
    line-height: 1.3;
  }

  .fp-card-back-spec {
    display: flex;
    gap: 0.35rem;
  }

  .fp-card-back-spec dt {
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--fp-muted);
    flex-shrink: 0;
  }

  .fp-card-back-spec dd {
    margin: 0;
    color: var(--fp-ink);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .fp-card-back-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 0.5rem;
    border-top: 1px solid var(--fp-border);
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.74rem;
    font-weight: 700;
    color: var(--fp-accent);
  }

  @media (prefers-reduced-motion: reduce) {
    .fp-card-inner {
      transition: none;
    }
  }

  /* Vertical Suit Indices (Top-Left & Bottom-Right) */
  .fp-suit {
    position: absolute;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.72rem;
    font-weight: 900;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--fp-accent);
    line-height: 1;
    user-select: none;
    pointer-events: none;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }

  .fp-suit--tl {
    top: 1.15rem;
    left: 1rem;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
  }

  .fp-suit--br {
    bottom: 1.15rem;
    right: 1rem;
    writing-mode: vertical-rl;
  }

  /* Top-Right Slab-Serif Title */
  .fp-card-header {
    padding-left: 1.65rem;
    text-align: right;
    z-index: 1;
  }

  .fp-card-title {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-weight: 700;
    font-size: clamp(1.35rem, 2.1vw, 1.65rem);
    line-height: 1.08;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #1e1e1e;
    margin: 0;
  }

  .fp-card-roast {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--fp-muted);
    margin: 0.25rem 0 0;
  }

  /* Centered Bird Illustration */
  .fp-card-art {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.25rem 0.5rem;
    min-height: 0;
  }

  .fp-card-img {
    width: 86%;
    height: 84%;
    object-fit: contain;
  }

  /* Bottom-Left Badge & Price */
  .fp-card-footer {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding-right: 1.65rem;
    gap: 0.5rem;
    z-index: 1;
  }

  .fp-price-block {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
    min-width: 0;
  }

  .fp-flip-hint {
    display: none;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 1.35rem;
    height: 1.35rem;
    color: var(--ywr-muted, #7a7974);
    opacity: 0.85;
  }

  .fp-grid-item.is-alt .fp-flip-hint {
    color: var(--color-text-muted, #6e5e54);
  }

  @media (hover: none), (pointer: coarse) {
    .fp-flip-hint {
      display: inline-flex;
    }
  }

  .fp-price {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-weight: 700;
    font-size: 1.02rem;
    color: var(--fp-ink);
  }

  .fp-price-orig {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.75rem;
    color: var(--fp-muted);
    margin-right: 0.25rem;
  }

  .fp-price-sale {
    color: var(--fp-accent);
  }

  .fp-notes-hint {
    font-family: 'Figtree', var(--font-sans, sans-serif);
    font-size: 0.68rem;
    font-weight: 700;
    color: var(--fp-muted);
    max-width: 11.5rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .fp-low-stock {
    display: inline-block;
    font-size: 0.65rem;
    font-weight: 900;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #ffffff;
    background: var(--fp-accent);
    border-radius: 9999px;
    padding: 0.15rem 0.45rem;
    margin-top: 0.2rem;
  }
  .fp-grid-item {
    --roast-bg: #f8f6f0;
    --roast-color: #c98a09;
  }
  .fp-card-front,
  .fp-card-back {
    background-color: var(--roast-bg);
    border-color: color-mix(in srgb, var(--roast-color) 35%, #ded8c8);
  }
  .fp-suit,
  .fp-card-back-kicker,
  .fp-card-back-footer {
    color: var(--roast-color);
  }
  @media (min-width: 1025px) {
    .fp-card-face {
      padding: 1.75rem 1.75rem 1.5rem;
    }
    .fp-card-title {
      font-size: clamp(1.75rem, 2.3vw, 2.35rem);
    }
    .fp-card-roast {
      font-size: 0.84rem;
    }
    .fp-suit {
      font-size: 0.82rem;
    }
    .fp-price {
      font-size: 1.2rem;
    }
    .fp-notes-hint {
      font-size: 0.86rem;
    }
  }
</style>

<div class="fp-page">
  <div class="fp-container">
    <header class="fp-hero">
      <h1 class="fp-title">Shop Coffees</h1>
      <p class="fp-subtitle">
        Roasted to order · Free local delivery
      </p>
    </header>

    {% assign all_roasts = site.roasts | sort: "order" %}
    {% assign visible_index = 0 %}

    {% capture cards_markup %}
      {% for r in all_roasts %}
        {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}
          {% continue %}
        {% endif %}

        {% assign visible_index = visible_index | plus: 1 %}
        {% assign alt_mod = visible_index | modulo: 2 %}
        {% assign level_info = site.data.roast_levels[r.roast_level] %}
        {% assign cat_slug = r.category | downcase %}
        {% assign roast_bg = "#f8f6f0" %}
        {% assign roast_color = "#c98a09" %}
        {% case r.mascot %}
          {% when "black-capped-chickadee" %}
            {% if r.slug == "brazil-natural" %}
              {% assign roast_bg = "#eef2e6" %}{% assign roast_color = "#556b43" %}
            {% else %}
              {% assign roast_bg = "#f5ede2" %}{% assign roast_color = "#946438" %}
            {% endif %}
          {% when "bluebird" %}{% assign roast_bg = "#e8eff6" %}{% assign roast_color = "#3b658f" %}
          {% when "canary" %}{% assign roast_bg = "#fbf1d4" %}{% assign roast_color = "#9c6d0a" %}
          {% when "cardinal" %}{% assign roast_bg = "#fae6e2" %}{% assign roast_color = "#b33425" %}
          {% when "chimney-swift" %}{% assign roast_bg = "#f2ebe4" %}{% assign roast_color = "#7a533c" %}
          {% when "common-grackle" %}{% assign roast_bg = "#e6e7ed" %}{% assign roast_color = "#32374a" %}
          {% when "grey-catbird" %}{% assign roast_bg = "#eaedf0" %}{% assign roast_color = "#4e5964" %}
          {% when "hummingbird" %}{% assign roast_bg = "#e9f2e9" %}{% assign roast_color = "#49734e" %}
          {% when "mourning-dove" %}{% assign roast_bg = "#f4ede6" %}{% assign roast_color = "#8c6b4d" %}
          {% when "osprey" %}{% assign roast_bg = "#f7efda" %}{% assign roast_color = "#8f6518" %}
          {% when "robin" %}{% assign roast_bg = "#fbeae3" %}{% assign roast_color = "#b34d2c" %}
          {% when "kingfisher" %}{% assign roast_bg = "#e6f1f5" %}{% assign roast_color = "#2e6b82" %}
          {% when "goldfinch" %}{% assign roast_bg = "#fbf3da" %}{% assign roast_color = "#9c6d0a" %}
          {% when "baltimore-oriole" %}{% assign roast_bg = "#fcebe0" %}{% assign roast_color = "#bd5617" %}
          {% when "rose-breasted-grosbeak" %}{% assign roast_bg = "#f9e7ea" %}{% assign roast_color = "#9e3344" %}
          {% when "turkey" %}{% assign roast_bg = "#f3eae2" %}{% assign roast_color = "#7d4626" %}
        {% endcase %}

        <li class="fp-grid-item{% if alt_mod == 0 %} is-alt{% endif %}" style="--roast-bg: {{ roast_bg }}; --roast-color: {{ roast_color }};"
            data-category="{{ cat_slug }}"
            data-slug="{{ r.slug }}"
            data-title="{{ r.card_title | default: r.title | escape }}"
            data-meta="{% if level_info %}{{ level_info.layman }}{% endif %}{% if level_info and r.tasting_notes %} · {% endif %}{{ r.tasting_notes | escape }}"
            data-price="${{ r.temporary_price['12oz'] | default: r.price['12oz'] }}"
            data-url="{{ '/fairplay-item-yoto/?roast=' | append: r.slug | relative_url }}">
          <a href="{{ '/fairplay-item-yoto/?roast=' | append: r.slug | relative_url }}" class="fp-card">
            <div class="fp-card-inner">
              <div class="fp-card-face fp-card-front">
                <span class="fp-suit fp-suit--tl" aria-hidden="true">{{ r.category }}</span>
                <span class="fp-suit fp-suit--br" aria-hidden="true">{{ r.category }}</span>

                <div class="fp-card-header">
                  <h3 class="fp-card-title">{{ r.card_title | default: r.title }}</h3>
                  {% if level_info %}
                    <p class="fp-card-roast">{{ level_info.layman }}</p>
                  {% endif %}
                </div>

                <div class="fp-card-art">
                  {% assign fp_path = "/images/ywr-birds-fairplay/" | append: r.mascot | append: "-transparent.png" %}
                  {% assign has_fp = site.static_files | where: "path", fp_path | size %}
                  {% if has_fp > 0 %}
                    <img
                      src="{{ fp_path | relative_url }}"
                      alt="{{ r.card_title | default: r.title }} ({{ r.mascot | replace: '-', ' ' }}) illustration"
                      class="fp-card-img"
                      loading="lazy"
                      decoding="async"
                    >
                  {% else %}
                    <img
                      src="{{ '/images/ywr-birds-minimal/' | append: r.mascot | append: '-transparent.png' | relative_url }}"
                      alt="{{ r.card_title | default: r.title }} ({{ r.mascot | replace: '-', ' ' }}) illustration"
                      class="fp-card-img"
                      loading="lazy"
                      decoding="async"
                    >
                  {% endif %}
                </div>

                <div class="fp-card-footer">
                  <div class="fp-price-block">
                    <span class="fp-price">
                      {% if r.temporary_price and r.temporary_price["12oz"] %}
                        <s class="fp-price-orig">${{ r.price["12oz"] }}</s>
                        <span class="fp-price-sale">${{ r.temporary_price["12oz"] }}</span>
                      {% else %}
                        ${{ r.price["12oz"] }}
                      {% endif %}
                    </span>
                    {% if r.status == "low_stock" %}
                      <span class="fp-low-stock">Few Left</span>
                    {% elsif r.tasting_notes %}
                      <span class="fp-notes-hint">{{ r.tasting_notes }}</span>
                    {% endif %}
                  </div>
                  <span class="fp-flip-hint" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 12a9 9 0 0 1 15.36-6.36L21 8"/>
                      <polyline points="21 3 21 8 16 8"/>
                      <path d="M21 12a9 9 0 0 1-15.36 6.36L3 16"/>
                      <polyline points="3 21 3 16 8 16"/>
                    </svg>
                  </span>
                </div>
              </div>

              <div class="fp-card-face fp-card-back">
                <div class="fp-card-back-header">
                  <p class="fp-card-back-kicker">
                    {{ r.category }}{% if level_info %} &middot; {{ level_info.layman }}{% endif %}
                  </p>
                  <h3 class="fp-card-back-title">{{ r.card_title | default: r.title }}</h3>
                </div>

                <div class="fp-card-back-body">
                  {% if r.description %}
                    <p class="fp-card-back-desc">{{ r.description }}</p>
                  {% endif %}

                  <dl class="fp-card-back-specs">
                    {% if r.tasting_notes %}
                      <div class="fp-card-back-spec">
                        <dt>Notes</dt>
                        <dd>{{ r.tasting_notes }}</dd>
                      </div>
                    {% endif %}
                    {% if r.origins %}
                      <div class="fp-card-back-spec">
                        <dt>Origins</dt>
                        <dd>{{ r.origins | join: ", " }}</dd>
                      </div>
                    {% endif %}
                    {% if r.processing_method %}
                      <div class="fp-card-back-spec">
                        <dt>Process</dt>
                        <dd>{{ r.processing_method }}</dd>
                      </div>
                    {% endif %}
                    {% if r.brewing_method %}
                      <div class="fp-card-back-spec">
                        <dt>Brew</dt>
                        <dd>{{ r.brewing_method }}</dd>
                      </div>
                    {% endif %}
                  </dl>
                </div>

                <div class="fp-card-back-footer">
                  <span>
                    {% if r.temporary_price and r.temporary_price["12oz"] %}
                      ${{ r.temporary_price["12oz"] }} / 12oz
                    {% else %}
                      ${{ r.price["12oz"] }} / 12oz
                    {% endif %}
                  </span>
                  <span>Order &rarr;</span>
                </div>
              </div>
            </div>
          </a>
          <span class="fp-mobile-cue" aria-hidden="true">Swipe sideways to flip &middot; Swipe up for next &uarr;</span>
        </li>
      {% endfor %}
    {% endcapture %}

    <ul class="fp-grid" id="fp-shop-grid" aria-label="Shop Coffees">
      {{ cards_markup }}
    </ul>

    <div class="fp-now-bar" id="fpNowBar" aria-live="polite">
      <div class="fp-now-info">
        <p class="fp-now-title" id="fpNowTitle"></p>
        <p class="fp-now-meta" id="fpNowMeta"></p>
      </div>
      <div class="fp-now-actions">
        <button type="button" class="fp-now-flip" id="fpNowFlip">Flip</button>
        <a href="#" class="fp-now-order" id="fpNowOrder">Order &rarr;</a>
      </div>
    </div>
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    var gridEl = document.getElementById('fp-shop-grid');
    var items = Array.prototype.slice.call(document.querySelectorAll('#fp-shop-grid .fp-grid-item'));
    var nowTitle = document.getElementById('fpNowTitle');
    var nowMeta = document.getElementById('fpNowMeta');
    var nowOrder = document.getElementById('fpNowOrder');
    var activeItem = null;

    function getVisibleItems() {
      return items.filter(function (item) { return !item.hasAttribute('hidden'); });
    }

    function syncNowBar() {
      var visible = getVisibleItems();
      if (!visible.length || !gridEl.clientWidth) return;
      var center = gridEl.scrollLeft + gridEl.clientWidth / 2;
      var bestIdx = 0;
      var bestDist = Infinity;
      visible.forEach(function (item, idx) {
        var itemCenter = item.offsetLeft + item.offsetWidth / 2;
        var d = Math.abs(itemCenter - center);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });
      activeItem = visible[bestIdx];
      nowTitle.textContent = activeItem.getAttribute('data-title');
      nowMeta.textContent = (bestIdx + 1) + '/' + visible.length + ' · ' + activeItem.getAttribute('data-meta');
      nowOrder.textContent = 'Order · ' + activeItem.getAttribute('data-price') + ' →';
      nowOrder.setAttribute('href', '{{ "/fairplay-item-yoto/?roast=" | relative_url }}' + encodeURIComponent(activeItem.getAttribute('data-slug')));
    }

    syncNowBar();
    gridEl.addEventListener('scroll', syncNowBar, { passive: true });
    window.addEventListener('resize', syncNowBar);

    document.getElementById('fpNowFlip').addEventListener('click', function () {
      if (activeItem) {
        activeItem.querySelector('.fp-card').classList.toggle('is-flipped');
      }
    });

    document.querySelectorAll('#fp-shop-grid .fp-card').forEach(function (card) {
      var startX = 0;
      var startY = 0;
      var justSwiped = false;

      var flipHint = card.querySelector('.fp-flip-hint');
      if (flipHint) {
        flipHint.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          card.classList.toggle('is-flipped');
        });
      }

      card.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        justSwiped = false;
      }, { passive: true });

      card.addEventListener('touchend', function (e) {
        if (e.changedTouches.length !== 1) return;
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx) * 1.2) {
          var willFlip = !card.classList.contains('is-flipped');
          card.classList.toggle('is-flip-down', willFlip && dy > 0);
          card.classList.toggle('is-flipped');
          justSwiped = true;
        }
      }, { passive: true });

      card.addEventListener('click', function (e) {
        if (justSwiped) {
          e.preventDefault();
          justSwiped = false;
        }
      });
    });

    var logoImg = document.querySelector('.ywr-header__logo img');
    if (logoImg) {
      logoImg.src = '{{ "/images/test-feather-gold.png" | relative_url }}';
    }
  });
</script>

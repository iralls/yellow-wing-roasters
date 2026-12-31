---
layout: fairplay-shell
title: Shop Coffees (Open Roast Gauge)
permalink: /shop-fairplay-ring-gauge/
subscriptions_url: /subscriptions-fairplay-shell-circles/
---

<style>
  .fprg-page {
    background: #fcfbfa;
    color: #191918;
    font-family: 'Figtree', var(--font-sans, sans-serif);
    padding: 2rem 1.25rem 4.5rem;
    overflow-x: hidden;
  }

  .fprg-wrap {
    max-width: 72rem;
    margin: 0 auto;
  }

  /* Radial Ring Stage (Desktop / Tablet >= 768px) */
  .fprg-stage {
    position: relative;
    width: min(92vw, 840px);
    height: min(92vw, 840px);
    margin: 1rem auto 2rem;
    --ring-r: min(36vw, 320px);
  }

  /* Roast-level gradient orbital ring (Light -> Dark clockwise from 12 o'clock) */
  .fprg-orbit {
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(var(--ring-r) * 2);
    height: calc(var(--ring-r) * 2);
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      #e6d09c 0deg,
      #c98a09 120deg,
      #8c4a27 230deg,
      #2c1e14 335deg,
      #e6d09c 360deg
    );
    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px));
    mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px));
    opacity: 0.75;
    pointer-events: none;
  }

  /* Center Hub */
  .fprg-center {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: min(36vw, 290px);
    text-align: center;
    z-index: 2;
    pointer-events: none;
  }

  .fprg-center-kicker {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #c98a09;
    margin: 0 0 0.3rem;
  }

  .fprg-center-title {
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: clamp(2.1rem, 4.2vw, 3rem);
    font-weight: 700;
    line-height: 0.98;
    text-transform: uppercase;
    margin: 0 0 0.4rem;
  }

  .fprg-center-sub {
    font-size: 0.85rem;
    line-height: 1.4;
    color: #66635b;
    margin: 0;
  }

  .fprg-ring {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .fprg-node {
    --roast-bg: #f8f6f0;
    --roast-color: #c98a09;
    --angle: calc(-225deg + var(--i) * 270deg / (var(--total) - 1));
    position: absolute;
    top: calc(50% + var(--ring-r) * sin(var(--angle)));
    left: calc(50% + var(--ring-r) * cos(var(--angle)));
    transform: translate(-50%, -50%);
    z-index: 3;
  }

  .fprg-node:hover {
    z-index: 10;
  }

  .fprg-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    text-decoration: none;
    color: inherit;
    width: 122px;
  }

  .fprg-medallion {
    width: clamp(86px, 11vw, 114px);
    height: clamp(86px, 11vw, 114px);
    border-radius: 50%;
    background-color: var(--roast-bg);
    border: 2px solid color-mix(in srgb, var(--roast-color) 40%, #ded8c8);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.65rem;
    transition: width 0.2s ease, height 0.2s ease, margin 0.2s ease, border-color 0.2s ease;
  }

  .fprg-link:hover .fprg-medallion,
  .fprg-link:focus-visible .fprg-medallion {
    width: clamp(96px, 12.2vw, 126px);
    height: clamp(96px, 12.2vw, 126px);
    margin: -5px 0;
    border-color: var(--roast-color);
  }

  .fprg-medallion img {
    max-width: 88%;
    max-height: 88%;
    width: auto;
    height: auto;
    object-fit: contain;
  }

  .fprg-label {
    margin-top: 0.35rem;
    padding: 0.15rem 0.45rem;
    border-radius: 9999px;
    background: rgba(252, 251, 250, 0.92);
    font-family: 'Amatic SC', cursive, sans-serif;
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.05;
    text-transform: uppercase;
    color: #191918;
    white-space: nowrap;
  }

  /* Mobile fallback (< 768px): keep clean circular medallions without overlap */
  @media (max-width: 767px) {
    .fprg-stage {
      width: 100%;
      height: auto;
      margin: 0 auto;
    }
    .fprg-orbit {
      display: none;
    }
    .fprg-center {
      position: static;
      transform: none;
      width: 100%;
      margin: 0 auto 2rem;
    }
    .fprg-ring {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.75rem 1rem;
    }
    .fprg-node {
      position: static;
      transform: none;
      display: flex;
      justify-content: center;
    }
    .fprg-link {
      width: 100%;
    }
    .fprg-medallion {
      width: 128px;
      height: 128px;
    }
    .fprg-label {
      font-size: 1.3rem;
      white-space: normal;
    }
  }
  .fprg-gauge-svg {
    position: absolute; top: 50%; left: 50%;
    width: calc(var(--ring-r) * 2.15); height: calc(var(--ring-r) * 2.15);
    transform: translate(-50%, -50%); pointer-events: none;
  }
  .fprg-gauge-ends {
    position: absolute; bottom: 8%; left: 50%; transform: translateX(-50%);
    width: calc(var(--ring-r) * 1.45); display: flex; justify-content: space-between;
    font-size: 0.78rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
    color: #66635b; pointer-events: none;
  }
  @media (max-width: 767px) { .fprg-gauge-svg, .fprg-gauge-ends { display: none; } }
</style>

{% assign all_roasts = site.roasts | sort: "roast_level" %}
{% assign active_count = 0 %}
{% for r in all_roasts %}
  {% unless r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}
    {% assign active_count = active_count | plus: 1 %}
  {% endunless %}
{% endfor %}

<div class="fprg-page">
  <div class="fprg-wrap">
    <div class="fprg-stage">
            <svg class="fprg-gauge-svg" viewBox="0 0 700 700" aria-hidden="true">
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="100%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#e6d09c"/>
            <stop offset="50%" stop-color="#c98a09"/>
            <stop offset="100%" stop-color="#2c1e14"/>
          </linearGradient>
        </defs>
        <path d="M 138 562 A 300 300 0 1 1 562 562" fill="none" stroke="url(#gaugeGrad)" stroke-width="5" stroke-linecap="round"/>
      </svg>
      <div class="fprg-gauge-ends" aria-hidden="true">
        <span>Light</span>
        <span>Dark</span>
      </div>

      <div class="fprg-center" aria-live="polite">
        <p class="fprg-center-kicker" id="fprgCenterKicker">Yellow Wing Roasters</p>
        <h1 class="fprg-center-title" id="fprgCenterTitle">Shop Coffees</h1>
        <p class="fprg-center-sub" id="fprgCenterSub">Roasted to order · Free local delivery</p>
      </div>

      <ul class="fprg-ring" style="--total: {{ active_count }};">
        {% assign idx = 0 %}
        {% for r in all_roasts %}
          {% if r.status == "flown_south" or r.status == "archived" or r.status == "incubating" %}{% continue %}{% endif %}
          {% assign level_info = site.data.roast_levels[r.roast_level] %}
          {% assign fp_path = "/images/ywr-birds-fairplay/" | append: r.mascot | append: "-transparent.png" %}
          {% assign has_fp = site.static_files | where: "path", fp_path | size %}
          {% if has_fp > 0 %}{% assign bird_src = fp_path | relative_url %}{% else %}{% assign bird_src = "/images/ywr-birds-minimal/" | append: r.mascot | append: "-transparent.png" | relative_url %}{% endif %}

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

          {% assign roast_lvl = r.roast_level | default: 3 %}
          {% assign arc_len = roast_lvl | times: 60.32 %}
          <li class="fprg-node" style="--i: {{ idx }}; --roast-bg: {{ roast_bg }}; --roast-color: {{ roast_color }};">
            <a href="{{ '/fairplay-item-yoto/?roast=' | append: r.slug | relative_url }}"
               class="fprg-link"
               data-kicker="{{ r.category | escape }}{% if level_info %} · {{ level_info.layman | escape }} ({{ roast_lvl }}/5){% endif %}"
               data-title="{{ r.card_title | default: r.title | escape }}"
               data-sub="{{ r.tasting_notes | escape }} · ${{ r.temporary_price['12oz'] | default: r.price['12oz'] }}"
               data-color="{{ roast_color }}">
              <span class="fprg-medallion">
                <img src="{{ bird_src }}" alt="{{ r.title | escape }}" loading="lazy" decoding="async">
              </span>
              <span class="fprg-label">{{ r.card_title | default: r.title }}</span>
            </a>
          </li>
          {% assign idx = idx | plus: 1 %}
        {% endfor %}
      </ul>
    </div>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var kickerEl = document.getElementById('fprgCenterKicker');
  var titleEl = document.getElementById('fprgCenterTitle');
  var subEl = document.getElementById('fprgCenterSub');
  var defKicker = kickerEl.textContent;
  var defTitle = titleEl.textContent;
  var defSub = subEl.textContent;

  document.querySelectorAll('.fprg-link').forEach(function (link) {
    function showPreview() {
      kickerEl.textContent = link.dataset.kicker;
      kickerEl.style.color = link.dataset.color;
      titleEl.textContent = link.dataset.title;
      subEl.textContent = link.dataset.sub;
    }
    function resetPreview() {
      kickerEl.textContent = defKicker;
      kickerEl.style.color = '';
      titleEl.textContent = defTitle;
      subEl.textContent = defSub;
    }
    link.addEventListener('mouseenter', showPreview);
    link.addEventListener('focus', showPreview);
    link.addEventListener('mouseleave', resetPreview);
    link.addEventListener('blur', resetPreview);
  });
});
</script>

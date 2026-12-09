---
layout: default
title: Coffee Archive
permalink: /archive/
subtitle: "Past single-origin releases and seasonal roasts that have flown south."
---

<main class="ywr-wrap">
  <header class="ywr-shop-head">
    <h1>Coffee Archive</h1>
    <p style="color:var(--ywr-muted); max-width:46ch; margin:0.85rem auto 0;">{{ page.subtitle }}</p>
  </header>

  <section class="ywr-series">
    {% assign idx = 0 %}

    {% assign archived_single_origins = site.roasts | where: "category", "single origin" | where: "status", "archived" | sort: "order" %}
    {% for r in archived_single_origins %}
      {% assign idx = idx | plus: 1 %}
      {% assign mod = idx | modulo: 2 %}
      <a href="{{ r.url | relative_url }}" class="ywr-piece{% if mod == 0 %} ywr-piece--alt{% endif %}">
        <div class="ywr-piece__frame">
          <img src="{{ '/images/' | append: r.mascot_file | relative_url }}" alt="{{ r.title | escape }}" loading="lazy">
        </div>
        <div class="ywr-piece__meta">
          {% assign arc_date = nil %}
          {% if r.history.first.date %}
            {% assign arc_date = r.history.first.date | append: "-01" | date: "%b %Y" %}
          {% endif %}
          <div class="ywr-num">{% if idx < 10 %}0{% endif %}{{ idx }} &middot; Archived Single Origin{% if r.subtitle %} &middot; {{ r.subtitle }}{% endif %}{% if arc_date %} &middot; {{ arc_date }}{% endif %}</div>
          <h2>{{ r.title }}</h2>
          <p>{{ r.tasting_notes }}</p>
          <span>View Archive &rarr;</span>
        </div>
      </a>
    {% endfor %}

    {% assign rotating_roasts = site.roasts | where: "category", "single origin" | where: "rotating", true | sort: "order" %}
    {% for r in rotating_roasts %}
      {% for entry in r.history offset:1 %}
        {% assign comp = entry.components.first %}
        {% assign idx = idx | plus: 1 %}
        {% assign mod = idx | modulo: 2 %}
        {% if comp.slug %}
          {% assign lot_url = "/roasts/" | append: comp.slug | append: "/" %}
        {% else %}
          {% assign lot_url = r.url %}
        {% endif %}
        {% assign lot_date = entry.date | append: "-01" | date: "%b %Y" %}
        <a href="{{ lot_url | relative_url }}" class="ywr-piece{% if mod == 0 %} ywr-piece--alt{% endif %}">
          <div class="ywr-piece__frame">
            <img src="{{ '/images/' | append: r.mascot_file | relative_url }}" alt="{{ comp.name | escape }}" loading="lazy">
          </div>
          <div class="ywr-piece__meta">
            <div class="ywr-num">{% if idx < 10 %}0{% endif %}{{ idx }} &middot; {{ lot_date }} &middot; {{ r.title }}</div>
            <h2>{{ comp.name }}</h2>
            <p>{{ entry.description }}</p>
            <span>Inspect Lot &rarr;</span>
          </div>
        </a>
      {% endfor %}
    {% endfor %}

    {% assign flown_seasonals = site.roasts | where: "category", "seasonal" | where: "status", "flown_south" %}
    {% assign seasonal_sort_keys = "" | split: "" %}
    {% for r in flown_seasonals %}
      {% assign s_date = r.history.first.date | default: "0000-00" %}
      {% assign key = s_date | append: "::" | append: r.slug %}
      {% assign seasonal_sort_keys = seasonal_sort_keys | push: key %}
    {% endfor %}
    {% assign seasonal_sort_keys = seasonal_sort_keys | sort | reverse %}
    {% for key in seasonal_sort_keys %}
      {% assign key_slug = key | split: "::" | last %}
      {% assign r = flown_seasonals | where: "slug", key_slug | first %}
      {% assign idx = idx | plus: 1 %}
      {% assign mod = idx | modulo: 2 %}
      <a href="{{ r.url | relative_url }}" class="ywr-piece{% if mod == 0 %} ywr-piece--alt{% endif %}">
        <div class="ywr-piece__frame">
          <img src="{{ '/images/' | append: r.mascot_file | relative_url }}" alt="{{ r.title | escape }}" loading="lazy">
        </div>
        <div class="ywr-piece__meta">
          {% assign season_date = nil %}
          {% if r.history.first.date %}
            {% assign season_date = r.history.first.date | append: "-01" | date: "%b %Y" %}
          {% endif %}
          <div class="ywr-num">{% if idx < 10 %}0{% endif %}{{ idx }} &middot; Flown South{% if r.subtitle %} &middot; {{ r.subtitle }}{% endif %}{% if season_date %} &middot; {{ season_date }}{% endif %}</div>
          <h2>{{ r.title }}</h2>
          <p>{{ r.tasting_notes }}</p>
          <span>View Roast &rarr;</span>
        </div>
      </a>
    {% endfor %}
  </section>

  <div style="text-align:center; margin-top:4rem; color:var(--ywr-muted); font-size:0.94rem;">
    Want a heads-up if a seasonal roast returns? <a href="{{ '/pigeon-post/' | relative_url }}" style="color:var(--ywr-ink); text-decoration:underline; text-underline-offset:3px;">Join Pigeon Post &rarr;</a>
  </div>
</main>

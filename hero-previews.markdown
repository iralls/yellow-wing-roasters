---
layout: default
title: Hero Background Previews
permalink: /hero-previews/
---

{% assign hero = site.data.site.home.hero %}

<style>
  .hp-intro {
    max-width: 1120px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 1rem;
  }

  .hp-intro h2 {
    margin: 0 0 0.4rem 0;
  }

  .hp-intro p {
    color: var(--ywr-muted);
    margin: 0;
    max-width: 52ch;
  }

  .hp-label-bar {
    max-width: 1120px;
    margin: 2.5rem auto 0.65rem;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .hp-label-title {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ywr-muted);
  }

  .hp-label-note {
    font-size: 0.85rem;
    color: var(--ywr-muted);
  }

  /* Use exact native .ywr-band-wrap / .ywr-hero-inner / .ywr-hero / .ywr-btn,
     just collapsed to 1 column without .ywr-hero-art */
  .hp-band {
    position: relative;
    overflow: hidden;
  }

  .hp-band .ywr-hero-inner {
    grid-template-columns: 1fr;
    position: relative;
    z-index: 2;
  }

  /* =========================================================
     OPTION 1: Golden-Hour Coffee Mood (Dark Scrim)
     ========================================================= */
  .hp-band--photo {
    background:
      radial-gradient(circle at 78% 44%, rgba(245, 166, 66, 0.35) 0%, rgba(217, 119, 6, 0.12) 38%, transparent 65%),
      linear-gradient(105deg, #1e130d 0%, #2d1b12 48%, #4b2d1b 100%);
  }

  .hp-band--photo .ywr-hero h1 {
    color: #fbf7f0;
  }

  .hp-band--photo .ywr-hero p {
    color: #e4d5c3;
  }

  .hp-band--photo .ywr-btn {
    background: #fbf7f0;
    color: #1e130d;
    border-color: #fbf7f0;
  }

  .hp-photo-art {
    position: absolute;
    right: max(3%, calc(50% - 560px));
    top: 50%;
    transform: translateY(-50%);
    width: min(44vw, 440px);
    height: 100%;
    pointer-events: none;
    z-index: 1;
    opacity: 0.9;
  }

  @media (max-width: 760px) {
    .hp-photo-art {
      opacity: 0.22;
      right: -10%;
    }
  }

  /* =========================================================
     OPTION 2: Audubon Coffee Branch Cutout (Native Background)
     ========================================================= */

  .hp-morning-art {
    position: absolute;
    right: -24px;
    top: -8%;
    height: 118%;
    width: auto;
    max-width: none;
    pointer-events: none;
    z-index: 1;
    opacity: 0.94;
  }

  @media (max-width: 760px) {
    .hp-morning-art {
      opacity: 0.22;
      right: -14%;
      top: 0;
      height: 100%;
    }
  }

  /* =========================================================
     OPTION 3: Subtle Botanical & Bean Toile Pattern
     ========================================================= */
  .hp-band--toile {
    background-color: #faf6ee;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180' fill='none'%3E%3Cg opacity='0.14' stroke='%235C402C' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M25 45 Q45 30 65 45'/%3E%3Cpath d='M36 39 C34 29 44 27 44 37 Z' fill='%235C402C' fill-opacity='0.2'/%3E%3Ccircle cx='53' cy='46' r='3.5'/%3E%3Ccircle cx='60' cy='49' r='3.5'/%3E%3Cpath d='M110 42 C110 30 126 26 134 34 L141 35 L135 39 C132 48 118 52 110 42 Z' fill='%235C402C' fill-opacity='0.18'/%3E%3Cpath d='M110 42 L100 47'/%3E%3Cellipse cx='46' cy='122' rx='8' ry='11' transform='rotate(-25 46 122)'/%3E%3Cpath d='M43 113 Q47 122 49 131'/%3E%3Cpath d='M115 130 Q135 118 155 128'/%3E%3Cpath d='M126 124 C122 114 134 112 134 122 Z' fill='%235C402C' fill-opacity='0.2'/%3E%3Ccircle cx='144' cy='131' r='3.5'/%3E%3C/g%3E%3C/svg%3E");
  }

  /* =========================================================
     OPTION 4: Tactile Burlap / Kraft Paper Texture
     ========================================================= */
  .hp-band--burlap {
    background-color: #ebe0ce;
    background-image:
      radial-gradient(ellipse at center, transparent 40%, rgba(44, 30, 22, 0.14) 100%),
      repeating-linear-gradient(0deg, rgba(92, 64, 44, 0.045) 0px, rgba(92, 64, 44, 0.045) 2px, transparent 2px, transparent 6px),
      repeating-linear-gradient(90deg, rgba(92, 64, 44, 0.045) 0px, rgba(92, 64, 44, 0.045) 2px, transparent 2px, transparent 6px);
  }

  .hp-burlap-stamp {
    position: absolute;
    right: max(5%, calc(50% - 520px));
    bottom: 1.5rem;
    opacity: 0.12;
    pointer-events: none;
    z-index: 1;
  }
</style>

<div class="hp-intro">
  <h2>Hero Background Previews</h2>
  <p>Keeping the site&rsquo;s original typography and button styling, with four different full-width backgrounds behind <em>&ldquo;{{ hero.heading }}&rdquo;</em>.</p>
</div>

<!-- OPTION 1 -->
<div class="hp-label-bar">
  <span class="hp-label-title">Option 1 &bull; Golden-Hour Coffee Mood</span>
  <span class="hp-label-note">Dark espresso backdrop with warm amber light &amp; pour-over silhouette on the right</span>
</div>
<div class="ywr-band-wrap hp-band hp-band--photo">
  <svg class="hp-photo-art" viewBox="0 0 460 360" fill="none" aria-hidden="true">
    <circle cx="300" cy="175" r="145" fill="url(#amberGlow)"/>
    <path d="M275 118 Q262 85 282 55 T275 12" stroke="#FDE6BA" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
    <path d="M302 112 Q316 78 296 46 T304 6" stroke="#FDE6BA" stroke-width="2.5" stroke-linecap="round" opacity="0.28"/>
    <path d="M326 122 Q338 92 320 65" stroke="#FDE6BA" stroke-width="2" stroke-linecap="round" opacity="0.22"/>
    <path d="M242 132 L352 132 L318 190 L276 190 Z" fill="#3B2316" stroke="#D49A3A" stroke-width="2" opacity="0.85"/>
    <path d="M272 190 L322 190 L356 296 C360 310 350 322 334 322 L260 322 C244 322 234 310 238 296 Z" fill="#2A170E" stroke="#D49A3A" stroke-width="2" opacity="0.9"/>
    <path d="M248 258 L346 258 L356 296 C360 310 350 322 334 322 L260 322 C244 322 234 310 238 296 Z" fill="#6F3E1E" opacity="0.75"/>
    <path d="M342 212 C372 212 374 268 348 274" stroke="#D49A3A" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
    <ellipse cx="195" cy="312" rx="11" ry="7" transform="rotate(-24 195 312)" fill="#4B2D1B" stroke="#D49A3A" stroke-width="1.2" opacity="0.8"/>
    <ellipse cx="222" cy="326" rx="10" ry="6.5" transform="rotate(18 222 326)" fill="#4B2D1B" stroke="#D49A3A" stroke-width="1.2" opacity="0.8"/>
    <ellipse cx="388" cy="316" rx="11" ry="7" transform="rotate(-12 388 316)" fill="#4B2D1B" stroke="#D49A3A" stroke-width="1.2" opacity="0.8"/>
    <defs>
      <radialGradient id="amberGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(300 175) rotate(90) scale(145)">
        <stop stop-color="#F59E0B" stop-opacity="0.35"/>
        <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
      </radialGradient>
    </defs>
  </svg>
  <section class="ywr-hero-inner ywr-hero">
    <div>
      <h1>{{ hero.heading }}</h1>
      <p>{{ hero.copy }}</p>
      <div class="ywr-actions">
        <a href="{{ hero.cta_url | relative_url }}" class="ywr-btn">{{ hero.cta_label }}</a>
      </div>
    </div>
  </section>
</div>

<!-- OPTION 2 -->
<div class="hp-label-bar">
  <span class="hp-label-title">Option 2 &bull; Audubon Coffee Branch</span>
  <span class="hp-label-note">Transparent Audubon coffee branch &amp; songbird cutout entering from the right</span>
</div>
<div class="ywr-band-wrap hp-band hp-band--morning">
  <img src="{{ '/images/audubon-branch-transparent.png' | relative_url }}" alt="" class="hp-morning-art" aria-hidden="true">
  <section class="ywr-hero-inner ywr-hero">
    <div>
      <h1>{{ hero.heading }}</h1>
      <p>{{ hero.copy }}</p>
      <div class="ywr-actions">
        <a href="{{ hero.cta_url | relative_url }}" class="ywr-btn">{{ hero.cta_label }}</a>
      </div>
    </div>
  </section>
</div>

<!-- OPTION 3 -->
<div class="hp-label-bar">
  <span class="hp-label-title">Option 3 &bull; Botanical &amp; Songbird Toile Pattern</span>
  <span class="hp-label-note">Low-opacity repeating SVG tile—zero cropping issues on mobile</span>
</div>
<div class="ywr-band-wrap hp-band hp-band--toile">
  <section class="ywr-hero-inner ywr-hero">
    <div>
      <h1>{{ hero.heading }}</h1>
      <p>{{ hero.copy }}</p>
      <div class="ywr-actions">
        <a href="{{ hero.cta_url | relative_url }}" class="ywr-btn">{{ hero.cta_label }}</a>
      </div>
    </div>
  </section>
</div>

<!-- OPTION 4 -->
<div class="hp-label-bar">
  <span class="hp-label-title">Option 4 &bull; Tactile Burlap / Kraft Texture</span>
  <span class="hp-label-note">Warm woven coffee-sack feel with subtle roastery watermark</span>
</div>
<div class="ywr-band-wrap hp-band hp-band--burlap">
  <svg class="hp-burlap-stamp" width="210" height="210" viewBox="0 0 200 200" fill="none" aria-hidden="true">
    <circle cx="100" cy="100" r="88" stroke="#2C1E16" stroke-width="3" stroke-dasharray="8 6"/>
    <circle cx="100" cy="100" r="76" stroke="#2C1E16" stroke-width="1.5"/>
    <text x="100" y="76" text-anchor="middle" font-family="Georgia, serif" font-size="14" letter-spacing="4" fill="#2C1E16">YELLOW WING</text>
    <text x="100" y="136" text-anchor="middle" font-family="Georgia, serif" font-size="12" letter-spacing="3" fill="#2C1E16">SMALL BATCH</text>
    <ellipse cx="100" cy="104" rx="10" ry="14" transform="rotate(-20 100 104)" stroke="#2C1E16" stroke-width="2.5"/>
    <path d="M97 92 Q101 104 103 116" stroke="#2C1E16" stroke-width="2" stroke-linecap="round"/>
  </svg>
  <section class="ywr-hero-inner ywr-hero">
    <div>
      <h1>{{ hero.heading }}</h1>
      <p>{{ hero.copy }}</p>
      <div class="ywr-actions">
        <a href="{{ hero.cta_url | relative_url }}" class="ywr-btn">{{ hero.cta_label }}</a>
      </div>
    </div>
  </section>
</div>

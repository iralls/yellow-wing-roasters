---
layout: info
title: About Us
mascot_file: albatross-family-transparent.png
mascot_alt: "Yellow Wing Roasters albatross family"
permalink: /about/
no_order: true
intro: "Established in 2026, Yellow Wing Roasters is a small-batch coffee roaster located in Guilford, Connecticut, dedicated to fresh, carefully roasted coffees."
---

<div class="hst-drawers hst-drawers--compact">
  {% if site.data.charities.size > 0 %}
  <div class="hst-drawer open">
    <button type="button" class="hst-drawer-head">Giving Back &amp; Supporting Local</button>
    <div class="hst-drawer-body">
      We strive to support local businesses whenever possible, which is why we prefer to source our green coffee from local distributors such as <a href="https://www.roastmasters.com/" target="_blank" rel="noopener noreferrer">Roastmasters</a>. Each month, we also donate a portion of proceeds to a charity or community organization &mdash; see the organizations we support below.
      <div class="about-charity__archive">
        <div class="about-charity__archive-head">Monthly Charity Archive</div>
        <ul class="about-charity__archive-list">
          {% for c in site.data.charities %}
            <li>
              <div class="about-charity__archive-info">
                <span class="about-charity__archive-month">{{ c.month_label }}</span>
                <a href="{{ c.donate_url | default: c.url }}" target="_blank" rel="noopener noreferrer">{{ c.name }}</a>{% if forloop.first %} <span class="about-charity__archive-tag">Current</span>{% endif %}
              </div>
              {% if c.logo %}
                <a href="{{ c.donate_url | default: c.url }}" target="_blank" rel="noopener noreferrer" class="about-charity__archive-logo">
                  <img src="{{ '/images/' | append: c.logo | relative_url }}" alt="{{ c.name | escape }}">
                </a>
              {% endif %}
            </li>
          {% endfor %}
        </ul>
      </div>
    </div>
  </div>
  {% endif %}

  <div class="hst-drawer">
    <button type="button" class="hst-drawer-head">Community &amp; Partner Roasts</button>
    <div class="hst-drawer-body">
      We're eager to collaborate with local businesses, gyms, clubs, and community organizations to craft custom blends and exclusive roast profiles. Explore our <a href="{{ '/partners/' | relative_url }}">Partner Roasts</a> to see what we can create together.
    </div>
  </div>

  <div class="hst-drawer">
    <button type="button" class="hst-drawer-head">Get in Touch &amp; Feedback</button>
    <div class="hst-drawer-body">
      Have a question, custom inquiry, or ideas for our next roast? Drop us a note at <a href="mailto:chirp@yellowwingroasters.com">chirp@yellowwingroasters.com</a>, or <a href="{{ '/feedback/' | relative_url }}">share your feedback</a> with our roasting team.
    </div>
  </div>

  <div class="hst-drawer">
    <button type="button" class="hst-drawer-head">Stay in the Loop</button>
    <div class="hst-drawer-body">
      Sign up for the <a href="{{ '/pigeon-post/' | relative_url }}">Pigeon Post</a> to hear about fresh roasts, seasonal blends, and restocks.<br><br>
      Follow along on Instagram: <a href="https://www.instagram.com/yellowwingroasters/" target="_blank" rel="noopener noreferrer">@yellowwingroasters</a>
    </div>
  </div>
</div>

---
layout: info
title: Pigeon Post
descriptor: Newsletter & Dispatches
mascot_file: audubon-pigeon-post-transparent.png
mascot_alt: "Pigeon Post"
permalink: /pigeon-post/
no_order: true
intro: "Sign up to hear about fresh roast releases, seasonal blend arrivals, and roastery restocks delivered straight to your inbox."
---

<form action="{{ site.google_forms.pigeon_post.url }}" method="POST" class="hst-form hst-form--flush" id="pigeon-post-form">
  <div>
    <label for="pigeon-post-email" class="hst-label">Email Address</label>
    <input id="pigeon-post-email" type="email" name="{{ site.google_forms.pigeon_post.entries.email }}" placeholder="your@email.com" aria-label="Email address" autocomplete="email" required class="hst-input">
  </div>
  <button type="submit" class="hst-btn" id="pigeon-post-submit">Sign Me Up</button>
  <p class="order-status" id="pigeon-post-status" role="status" aria-live="polite"></p>
</form>

<div class="hst-drawers hst-drawers--spacious">
  <div class="hst-drawer open">
    <button type="button" class="hst-drawer-head">Dispatches &amp; Frequency</button>
    <div class="hst-drawer-body">
      We roast in small batches on demand. Pigeon Post emails are sent only when new single origins land, seasonal coffees launch, or limited batches restock. No spam, ever.
    </div>
  </div>

  <div class="hst-drawer">
    <button type="button" class="hst-drawer-head">Community &amp; Social</button>
    <div class="hst-drawer-body">
      Follow along on Instagram for behind-the-scenes roasting, cupping notes, and fresh drop announcements: <a href="https://www.instagram.com/yellowwingroasters/" target="_blank" rel="noopener noreferrer">@yellowwingroasters</a>
    </div>
  </div>
</div>

<script src="{{ '/js/form-submit.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
<script>
  document.addEventListener('DOMContentLoaded', function () {
    initPigeonPostForm();
  });
</script>

---
layout: menu-item
title: Nestlings
subtitle: "Exploration Single Origins"
slug: nestlings
permalink: /nestlings/
category: single origin
order: 99
no_order: true
shop_meta: "Exploration · 12oz Only"
shop_notes: "Small-lot beans we're exploring for future blends and single-origin offerings — 12oz only"
mascot_file: nestlings-transparent.png
mascot_alt: "Nestlings"
intro: "Small-lot exploration single origins we're testing as potential additions to our blends and single-origin lineup. Choose a bean below — roasted to order in 12oz bags only (no subscriptions)."
price:
  12oz: 14
---
{% assign default_bag_size = site.data.bag_sizes | where: "default", true | map: "id" | first %}
{% assign default_grind = site.data.grind_levels | where: "default", true | map: "value" | first %}

<div class="exp-split">
  <div>
    <span class="rd-label">Available Single Origins</span>
    <div class="exp-menu" id="expBeanMenu" role="radiogroup" aria-label="Available Single Origins">
      {% for bean in site.nestlings_beans %}
        {% assign bean_name = bean.name | default: bean %}
        {% assign bean_rl = site.data.roast_levels[bean.roast_level] %}
        {% capture bean_meta %}{% if bean.region %}{{ bean.region }}{% endif %}{% if bean.region and bean_rl %} · {% endif %}{% if bean_rl %}{{ bean_rl.layman }} Roast{% endif %}{% endcapture %}
        <button type="button"
                class="exp-item"
                role="radio"
                aria-checked="false"
                data-bean="{{ bean_name | escape }}"
                data-meta="{{ bean_meta | strip | escape }}"
                data-notes="{{ bean.notes | default: '' | escape }}"
                data-desc="{{ bean.description | default: '' | escape }}">
          <div class="exp-item__head">
            <span class="exp-item__name">{{ bean_name }}</span>
            {% if bean_meta != "" %}
              <span class="exp-item__meta">{{ bean_meta | strip }}</span>
            {% endif %}
          </div>
        </button>
      {% endfor %}
    </div>
  </div>

  <div class="exp-detail-col">
    <div class="exp-detail" id="expDetailCard">
      <div id="expDetailBody">
        <div class="ywr-num" id="expDetailMeta"></div>
        <h3 class="exp-detail__title" id="expDetailTitle"></h3>
        <p class="exp-detail__notes" id="expDetailNotes"></p>
        <p class="exp-detail__desc" id="expDetailDesc"></p>
      </div>
    </div>

    <span class="rd-label">Bag Size</span>
    <div class="rd-opts" style="justify-content:flex-start;">
      <button type="button" class="rd-opt is-active" disabled>{{ default_bag_size }}</button>
    </div>

    <span class="rd-label">Grind</span>
    <div class="rd-opts" id="expGrinds" style="justify-content:flex-start;">
      {% for gr in site.data.grind_levels %}
        <button type="button"
                class="rd-opt{% if gr.value == default_grind %} is-active{% endif %}"
                data-grind="{{ gr.value }}">{{ gr.label }}</button>
      {% endfor %}
    </div>

    <div style="margin-top:1.75rem;">
      <button type="button" class="ywr-btn exp-atc-btn" id="expAtcBtn" disabled>Add to Cart</button>
    </div>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var selectedBean = null;
  var activeGrind = {{ default_grind | jsonify }};
  var unitPrice = parseFloat({{ page.price[default_bag_size] | jsonify }});
  var atcBtn = document.getElementById('expAtcBtn');
  var detailMeta = document.getElementById('expDetailMeta');
  var detailTitle = document.getElementById('expDetailTitle');
  var detailNotes = document.getElementById('expDetailNotes');
  var detailDesc = document.getElementById('expDetailDesc');
  var beanBtns = document.querySelectorAll('#expBeanMenu .exp-item');

  function selectBeanBtn(btn) {
    beanBtns.forEach(function (b) {
      b.classList.remove('is-active');
      b.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-checked', 'true');
    selectedBean = btn.dataset.bean;
    detailMeta.textContent = btn.dataset.meta;
    detailTitle.textContent = selectedBean;
    detailNotes.textContent = btn.dataset.notes;
    detailNotes.hidden = !btn.dataset.notes;
    detailDesc.textContent = btn.dataset.desc;
    detailDesc.hidden = !btn.dataset.desc;
    atcBtn.disabled = false;
  }

  beanBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectBeanBtn(btn);
    });
  });

  if (beanBtns.length > 0) {
    selectBeanBtn(beanBtns[0]);
  }

  document.querySelectorAll('#expGrinds .rd-opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#expGrinds .rd-opt').forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      activeGrind = btn.dataset.grind;
    });
  });

  atcBtn.addEventListener('click', function () {
    if (!selectedBean) return;
    var item = {
      id: 'nestlings:' + selectedBean + ':' + activeGrind,
      type: {{ page.category | jsonify }},
      slug: {{ page.slug | jsonify }},
      title: {{ page.title | jsonify }} + ' — ' + selectedBean,
      size: {{ default_bag_size | jsonify }},
      grind: activeGrind,
      price: unitPrice,
      mascot: ''
    };
    var added = window.ywrAddToCart(item, 1);
    if (added) {
      var prev = atcBtn.textContent;
      atcBtn.textContent = 'Added to Cart!';
      atcBtn.disabled = true;
      setTimeout(function () {
        atcBtn.textContent = prev;
        atcBtn.disabled = false;
      }, 1400);
    } else {
      console.error('ywrAddToCart failed for item:', item);
    }
  });
});
</script>

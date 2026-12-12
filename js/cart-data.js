---
permalink: /js/cart-data.js
---
/**
 * Yellow Wing Roasters - Shared Catalog Data for Cart & Orders
 * Generated at build time and cached across pages.
 */
{% assign active_roasts = site.roasts | where_exp: "item", "item.status != 'flown_south'" | where_exp: "item", "item.status != 'archived'" %}
{% assign all_products = active_roasts | concat: site.custom | concat: site.flights %}
window.YWR_ROASTS_DATA = {
  {% for r in all_products %}
    {% assign level_info = site.data.roast_levels[r.roast_level] %}
    {% assign r_specialty = level_info.specialty %}
    {% assign r_dots = level_info.dots %}
    {{ r.slug | jsonify }}: {
      title: {{ r.title | jsonify }},
      category: {{ r.category | jsonify }},
      roast_level: {{ r.roast_level | jsonify }},
      roast_level_name: {{ r_specialty | jsonify }},
      mascot: {{ r.mascot_file | jsonify }},
      dots: {{ r_dots | default: 0 }},
      description: {{ r.description | default: "" | jsonify }},
      price: {% if r.price.first %}{{ r.price | jsonify }}{% elsif r.price %}{{ r.price | jsonify }}{% else %}null{% endif %},
      price_per_bag: {{ r.price_per_bag | default: null | jsonify }},
      min_bags: {{ r.min_bags | default: null | jsonify }},
      components: [
        {% if r.history and r.history.first and r.history.first.components %}
          {% for comp in r.history.first.components %}
            {
              name: {{ comp.name | jsonify }},
              slug: {{ comp.slug | default: null | jsonify }},
              ratio: {{ comp.ratio | remove: '%' | plus: 0 }}
            }{% unless forloop.last %},{% endunless %}
          {% endfor %}
        {% endif %}
      ],
      variants: {
        {% if r.variants %}
          {% for v in r.variants %}
            {{ v.slug | jsonify }}: {{ v.name | jsonify }}{% unless forloop.last %},{% endunless %}
          {% endfor %}
        {% endif %}
      },
      prices: {
        {% if r.price.first %}
          {% assign rp = r.price %}
          {% for entry in rp %}
            {% assign s = entry[0] %}
            {% if r.sizes == nil or r.sizes contains s %}
              {% assign p = entry[1] %}
              {% if r.temporary_price and r.temporary_price[s] %}{% assign p = r.temporary_price[s] %}{% endif %}
              {{ s | jsonify }}: {{ p }}{% unless forloop.last %},{% endunless %}
            {% endif %}
          {% endfor %}
        {% elsif r.price %}
          "12oz": {{ r.price | jsonify }}
        {% elsif r.price_per_bag %}
          "bag": {{ r.price_per_bag }}
        {% endif %}
      }
    }{% unless forloop.last %},{% endunless %}
  {% endfor %}
};

window.YWR_SUBSCRIPTIONS_DATA = {
  {% for s in site.subscriptions %}
    {{ s.slug | jsonify }}: {
      title: {{ s.title | jsonify }},
      subtitle: {{ s.subtitle | jsonify }},
      mascot: {{ s.mascot_file | jsonify }},
      sizes: {{ s.sizes | jsonify }},
      frequencies: {{ s.frequencies | jsonify }},
      prices: {
        {% for entry in s.price %}
          {{ entry[0] | jsonify }}: {{ entry[1] }}{% unless forloop.last %},{% endunless %}
        {% endfor %}
      }
    }{% unless forloop.last %},{% endunless %}
  {% endfor %}
};

window.YWR_ROAST_LEVELS = {
  {% for lvl_num in (1..5) %}
    {% assign lvl_data = site.data.roast_levels[lvl_num] %}
    {{ lvl_num | jsonify }}: {
      name: {{ lvl_data.specialty | jsonify }},
      full_name: {{ lvl_data.name | jsonify }},
      dots: {{ lvl_data.dots }},
      layman: {{ lvl_data.layman | jsonify }},
      specialty: {{ lvl_data.specialty | jsonify }}
    }{% unless forloop.last %},{% endunless %}
  {% endfor %}
};

window.YWR_BAG_SIZES = {{ site.data.bag_sizes | jsonify }};

{% assign default_grind = site.data.grind_levels | where: "default", true | map: "value" | first %}
window.YWR_DEFAULT_GRIND = {{ default_grind | jsonify }};

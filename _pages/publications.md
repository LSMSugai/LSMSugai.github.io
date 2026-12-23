---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% comment %} The list lives in _data/publications.yml {% endcomment %}

{% for pub in site.data.publications %}
<div class="list__item">
<article class="archive__item">
<h2 class="archive__item-title">{{ pub.title }}</h2>
<p>{{ pub.authors }} ({{ pub.year }}). &quot;{{ pub.title }}.&quot; <i>{{ pub.venue }}</i>.{% if pub.details %} {{ pub.details }}.{% endif %}<br><a href="{{ pub.link }}" aria-label="Open publication"><i class="fas fa-fw fa-link zoom" aria-hidden="true"></i></a></p>
</article>
</div>
{% endfor %}

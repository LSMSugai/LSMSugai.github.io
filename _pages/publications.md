---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% comment %} The list lives in _data/publications.yml {% endcomment %}

<style>
.archive .pub-year { margin: 1.8em 0 0.8em; padding-bottom: 0.3em; border-bottom: 1px solid #C9D3DC; font-size: 1.25em; }
.archive .pub-title { margin: 1.2em 0 0.25em; font-size: 1em; font-weight: 500; line-height: 1.4; }
</style>

{% assign current_year = "" %}
{% for pub in site.data.publications %}
{% if pub.year != current_year %}
<h2 class="pub-year">{{ pub.year }}</h2>
{% assign current_year = pub.year %}
{% endif %}
<div class="list__item">
<article class="archive__item">
<h3 class="pub-title">{{ pub.title }}</h3>
<p>{{ pub.authors }} ({{ pub.year }}). &quot;{{ pub.title }}.&quot; <i>{{ pub.venue }}</i>.{% if pub.details %} {{ pub.details }}.{% endif %}<br><a href="{{ pub.link }}" aria-label="Open publication"><i class="fas fa-fw fa-link zoom" aria-hidden="true"></i></a></p>
</article>
</div>
{% endfor %}

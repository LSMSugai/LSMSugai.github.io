---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% comment %} The list lives in _data/publications.yml. Abstracts are loaded from OpenAlex by DOI. {% endcomment %}

<style>
.archive .pub-year { margin: 1.8em 0 0.8em; padding-bottom: 0.3em; border-bottom: 1px solid #C9D3DC; font-size: 1.25em; }
.archive .pub-title { margin: 1.2em 0 0.25em; font-size: 1em; font-weight: 500; line-height: 1.4; }
.pub { position: relative; }
.pub-authors { font-size: 0.8em; }
.pub-me { text-decoration: underline; text-decoration-color: #FFB347; text-decoration-thickness: 3px; text-underline-offset: 3px; }
.pub-venue { font-style: italic; font-weight: 700; }
.pub-toggle { margin-left: 0.5em; padding: 0.1em 0.6em; border: 1px solid #C9D3DC; border-radius: 4px; background: #F2F5F7; color: #1E2A33; font: inherit; font-size: 0.8em; cursor: pointer; }
.pub-abstract { position: absolute; top: calc(100% - 6px); left: 0; right: 0; z-index: 20; max-height: 320px; overflow-y: auto; padding: 1em 1.2em; border: 1px solid #C9D3DC; border-left: 4px solid #FFB347; border-radius: 4px; background: #F2F5F7; box-shadow: 0 6px 18px rgba(30, 42, 51, 0.18); font-size: 0.875em; line-height: 1.55; visibility: hidden; opacity: 0; transition: opacity 0.15s ease 0.1s, visibility 0s linear 0.25s; }
.pub:hover .pub-abstract, .pub.open .pub-abstract { visibility: visible; opacity: 1; transition: opacity 0.15s ease 0.25s, visibility 0s linear 0.25s; }
</style>

{% assign current_year = "" %}
{% for pub in site.data.publications %}
{% if pub.year != current_year %}
<h2 class="pub-year">{{ pub.year }}</h2>
{% assign current_year = pub.year %}
{% endif %}
<div class="list__item pub" data-doi="{{ pub.link | remove: 'https://doi.org/' | downcase }}">
<article class="archive__item">
<h3 class="pub-title">{{ pub.title }}</h3>
{% if pub.authors contains 'Sugai, LSM' %}{% assign me = 'Sugai, LSM' %}{% else %}{% assign me = 'Sugai, L' %}{% endif %}
{% capture me_marked %}<span class="pub-me">{{ me }}</span>{% endcapture %}
<p><span class="pub-authors">{{ pub.authors | replace: me, me_marked }} ({{ pub.year }}).</span> &quot;{{ pub.title }}.&quot; <span class="pub-venue">{{ pub.venue }}</span>.{% if pub.details %} {{ pub.details }}.{% endif %}<br><a href="{{ pub.link }}" aria-label="Open publication"><i class="fas fa-fw fa-link zoom" aria-hidden="true"></i></a></p>
</article>
</div>
{% endfor %}

<script>
(function () {
  var items = [].slice.call(document.querySelectorAll('.pub[data-doi^="10."]'));
  if (!items.length || !window.fetch) { return; }
  var dois = items.map(function (el) { return el.getAttribute('data-doi'); });
  fetch('https://api.openalex.org/works?per-page=100&select=doi,abstract_inverted_index&filter=doi:' + dois.join('|'))
    .then(function (res) { return res.json(); })
    .then(function (data) {
      var found = {};
      data.results.forEach(function (work) {
        var index = work.abstract_inverted_index;
        if (!index) { return; }
        var words = [];
        Object.keys(index).forEach(function (word) {
          index[word].forEach(function (i) { words[i] = word; });
        });
        if (words.length < 60 || words.length > 600) { return; }
        found[work.doi.replace('https://doi.org/', '').toLowerCase()] = words.join(' ').replace(/^\s*(abstract|summary)[:.]?\s+/i, '');
      });
      items.forEach(function (el) {
        var text = found[el.getAttribute('data-doi')];
        if (!text) { return; }
        var box = document.createElement('div');
        box.className = 'pub-abstract';
        box.textContent = text;
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'pub-toggle';
        button.textContent = 'Abstract';
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', function () {
          button.setAttribute('aria-expanded', String(el.classList.toggle('open')));
        });
        el.querySelector('p').appendChild(button);
        el.appendChild(box);
      });
    })
    .catch(function () {});
})();
</script>

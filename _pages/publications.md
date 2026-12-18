---
title: "Publications"
layout: gridlay
sitemap: false
permalink: /publications/
usemathjax : true
journals: [TIP, TPAMI, FCS]
---

# Publications

<div id="pub-filters" markdown="0" hidden>
  <label>Search <input type="search" placeholder="Title, author, venue, year…" /></label>
  <div role="group" aria-label="Type" data-key="type">
    <strong>Type</strong>
    <button type="button" value="" aria-pressed="true">All</button>
    <button type="button" value="conference" aria-pressed="false">Conference</button>
    <button type="button" value="journal" aria-pressed="false">Journal</button>
  </div>
  <div role="group" aria-label="Topic" data-key="topic">
    <strong>Topic</strong>
    <button type="button" value="" aria-pressed="true">All</button>
    <button type="button" value="multimodal" aria-pressed="false">Multimodal Learning</button>
    <button type="button" value="efficient" aria-pressed="false">Efficient ML</button>
    <button type="button" value="open" aria-pressed="false">Open Env ML</button>
  </div>
  <span role="status"></span>
</div>
<script defer src="{{ '/js/publications.js' | relative_url }}"></script>

<!-- &#9835;: Equal contribution. &#9768;: Corresponding author. -->


{% assign papers = site.collections | where: "label", "publications" | first %}
{% assign resource_names = papers.files | map: "name" %}
{% for publi in site.publications reversed %}

  {% if publi.arxiv == true %}{% else %}

  {% assign pdfpresent = false %}
  {% if publi.pdf %}
    {% assign pdfpresent = true %}
    {% assign pdffile = publi.pdf  | append: ".pdf" %}
  {% endif %}

  {% assign bibpresent = false %}
  {% assign bib_name = publi.pdf | append: ".txt" %}
  {% if publi.pdf and resource_names contains bib_name %}
    {% assign bib_url = "/publications/" | append: bib_name %}
    {% assign bibpresent = true %}
  {% endif %}


  {% assign category = "conference" %}
  {% if page.journals contains publi.display_short %}
    {% assign category = "journal" %}
  {% endif %}
  <div class="well-sm publication-entry" data-type="{{ category }}" data-topic="{{ publi.topics | join: ' ' }}"
       data-search="{{ publi.title | escape }} {{ publi.authors | strip_html | escape }} {{ publi.display | escape }} {{ publi.display_short | escape }} {{ publi.year }}">
  <ul class="flex-container">
  <li class="flex-item1">
    {% if publi.image %}
     <img src="{{ site.url }}{{ site.baseurl }}/publications/{{ publi.image }}" class="img-responsive"/>
    {% endif %}
  </li>
  <li class="flex-item2">
    <!-- <strong>{{ publi.title }}</strong>. {% if publi.pdf %}[<a href="{{ pdffile }}" target="_blank">pdf</a>]{% endif %}{% if publi.github %}[<a href="{{ publi.github }}" target="_blank">github</a>]{% endif %}<br/> -->
    <strong>{{ publi.title }}</strong>. {% if publi.pdf %}[<a href="{{ pdffile }}" target="_blank">pdf</a>]{% endif %}{% if publi.supplementary %}[<a href="{{ publi.supplementary }}" target="_blank">supp</a>]{% endif %}{% if publi.github %}[<a href="{{ publi.github }}" target="_blank">github</a>]{% endif %}{% if publi.project %}[<a href="{{ publi.project }}" target="_blank">project</a>]{% endif %}{% if publi.poster %}[<a href="{{ publi.poster }}" target="_blank">poster</a>]{% endif %}{% if publi.video %}[<a href="{{ publi.video }}" target="_blank">video</a>]{% endif %}{% if publi.slide %}[<a href="{{ publi.slide }}" target="_blank">slide</a>]{% endif %}{% if publi.declaration %}[<a href="{{ publi.declaration }}" target="_blank">declaration</a>]{% endif %}<br/>
    {{ publi.authors }}<br/>
    <em>{{ publi.display }} ({{ publi.display_short }}).</em>
    {% if publi.type %}
    <strong><em>{{ publi.type }}.</em> </strong>
    {% endif %}
    {{ publi.year }}<br/>
    {% if publi.abstract %} <a data-bs-toggle="collapse" href="#{{publi.pdf}}"  class="btn-abstract" style="text-decoration:none; color:#ebebeb; hover:#ebebeb;" role="button" aria-expanded="false" aria-controls="{{publi.pdf}}">ABSTRACT</a> {% endif %}
    {% if bibpresent %}<a data-bs-toggle="collapse" href="#{{publi.pdf}}2" class="btn-bib" style="text-decoration:none; color:#ebebeb;" role="button" aria-expanded="false" aria-controls="{{publi.pdf}}2">BIB</a>{% else %}<button type="button" class="btn-bib" disabled>BIB</button>{% endif %}
    <!-- {% if pdfpresent == true %}<a href="{{ pdffile }}" target="_blank"><button class="btn-pdf">PDF</button></a>{% endif %} -->
    <!-- {% if publi.arxiv %}<a href="https://arxiv.org/abs/{{ publi.arxiv }}" target="_blank"><button class="btn-arxiv">ARXIV</button></a> {% endif %} -->
    <!-- {% if publi.github %}<a href="{{ publi.github }}" target="_blank"><button class="btn-code">github</button></a> {% endif %} -->

  {% if publi.abstract %}
  <div class="collapse" id="{{publi.pdf}}"><div class="well-abstract">
   {{publi.abstract}}
  </div></div>
  {% endif %}

  {% if bibpresent == true %}
  <div class="collapse" id="{{publi.pdf}}2"><div class="well-bib">
   <iframe src='{{ bib_url | relative_url }}' scrolling="yes" width="100%" height="210" frameborder="0"></iframe>
  </div></div>
  {% endif %}

  </li>
  </ul>
  </div>
  {% endif %}
{% endfor %}



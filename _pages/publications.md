---
title: "Publications"
layout: gridlay
sitemap: false
permalink: /publications/
usemathjax: true
journals: [TIP, TPAMI, FCS]
---

# <span lang="en" class="lang-en">Publications</span><span lang="zh-CN" class="lang-zh">学术论文</span> {#publications}

<div id="pub-filters" markdown="0" hidden>
  <label>
    <span lang="en" class="lang-en">Search</span><span lang="zh-CN" class="lang-zh">搜索</span>
    <input
      type="search"
      placeholder="Title, author, venue, year…"
    />
  </label>

  <div role="group" aria-label="Type" data-key="type">
    <strong><span lang="en" class="lang-en">Type</span><span lang="zh-CN" class="lang-zh">类型</span></strong>
    <button type="button" value="" aria-pressed="true"><span lang="en" class="lang-en">All</span><span lang="zh-CN" class="lang-zh">全部</span></button>
    <button type="button" value="conference" aria-pressed="false"><span lang="en" class="lang-en">Conference</span><span lang="zh-CN" class="lang-zh">会议</span></button>
    <button type="button" value="journal" aria-pressed="false"><span lang="en" class="lang-en">Journal</span><span lang="zh-CN" class="lang-zh">期刊</span></button>
  </div>

  <div role="group" aria-label="Topic" data-key="topic">
    <strong><span lang="en" class="lang-en">Topic</span><span lang="zh-CN" class="lang-zh">研究方向</span></strong>
    <button type="button" value="" aria-pressed="true"><span lang="en" class="lang-en">All</span><span lang="zh-CN" class="lang-zh">全部</span></button>
    <button type="button" value="multimodal" aria-pressed="false"><span lang="en" class="lang-en">Multimodal Learning</span><span lang="zh-CN" class="lang-zh">多模态学习</span></button>
    <button type="button" value="efficient" aria-pressed="false"><span lang="en" class="lang-en">Efficient ML</span><span lang="zh-CN" class="lang-zh">高效机器学习</span></button>
    <button type="button" value="open" aria-pressed="false"><span lang="en" class="lang-en">Open Env ML</span><span lang="zh-CN" class="lang-zh">开放环境机器学习</span></button>
  </div>

  <span role="status"></span>
</div>

<script defer src="{{ '/js/publications.js' | relative_url }}"></script>

<div id="publication-list" markdown="0">
{% for publi in site.publications reversed %}
{% unless publi.arxiv == true %}

{% assign asset_dir = publi.asset_dir | default: "/publications/" | strip %}
{% assign last_character = asset_dir | slice: -1, 1 %}
{% unless last_character == "/" %}
{% assign asset_dir = asset_dir | append: "/" %}
{% endunless %}

{% assign entry_id = "publication-" | append: forloop.index %}
{% assign abstract_id = entry_id | append: "-abstract" %}
{% assign bib_id = entry_id | append: "-bib" %}

{% if publi.pdf %}
{% assign pdf_path = asset_dir | append: publi.pdf | append: ".pdf" %}
{% assign pdf_url = pdf_path | relative_url %}
{% endif %}

{% assign bibpresent = false %}
{% if publi.pdf %}
{% assign bib_path = asset_dir | append: publi.pdf | append: ".txt" %}
{% assign bib_file = site.static_files | where: "path", bib_path | first %}
{% if bib_file %}
{% assign bibpresent = true %}
{% assign bib_url = bib_path | relative_url %}
{% endif %}
{% endif %}

{% assign category = "conference" %}
{% if page.journals contains publi.display_short %}
{% assign category = "journal" %}
{% endif %}

<div
  class="well-sm publication-entry"
  data-type="{{ category }}"
  data-topic="{{ publi.topics | join: ' ' | escape }}"
  data-search="{{ publi.title | escape }} {{ publi.authors | strip_html | escape }} {{ publi.display | escape }} {{ publi.display_short | escape }} {{ publi.year }}"
>
  <ul class="flex-container">
    <li class="flex-item1">
      {% if publi.image %}
      {% assign image_path = asset_dir | append: publi.image %}
      <img
        src="{{ image_path | relative_url }}"
        alt="{{ publi.title | escape }}"
        class="img-responsive"
        loading="lazy"
      />
      {% endif %}
    </li>

    <li class="flex-item2">
      <strong>{{ publi.title }}</strong>.

      {% if publi.pdf %}
      [<a href="{{ pdf_url }}" target="_blank" rel="noopener">pdf</a>]
      {% endif %}

      {% assign code_url = publi.github | default: publi.code %}
      {% if code_url %}
      [<a href="{{ code_url }}" target="_blank" rel="noopener">github</a>]
      {% endif %}

      {% if publi.project %}
      [<a href="{{ publi.project }}" target="_blank" rel="noopener">project</a>]
      {% endif %}

      {% if publi.doi %}
      {% assign doi_prefix = publi.doi | slice: 0, 4 %}
      [<a
        href="{% if doi_prefix == 'http' %}{{ publi.doi }}{% else %}https://doi.org/{{ publi.doi }}{% endif %}"
        target="_blank"
        rel="noopener"
      >doi</a>]
      {% endif %}

      {% if publi.arxiv and publi.arxiv != true %}
      {% assign arxiv_prefix = publi.arxiv | slice: 0, 4 %}
      [<a
        href="{% if arxiv_prefix == 'http' %}{{ publi.arxiv }}{% else %}https://arxiv.org/abs/{{ publi.arxiv }}{% endif %}"
        target="_blank"
        rel="noopener"
      >arxiv</a>]
      {% endif %}

      {% assign resource_names = "supplementary,suppmat,poster,video,slide,declaration" | split: "," %}
      {% assign resource_labels = "supp,supp,poster,video,slide,declaration" | split: "," %}

      {% for resource in resource_names %}
      {% assign resource_link = publi[resource] %}
      {% if resource_link and resource_link != empty %}
      {% assign resource_prefix = resource_link | slice: 0, 4 %}
      {% assign resource_first = resource_link | slice: 0, 1 %}
      {% assign resource_label = resource_labels[forloop.index0] %}

      {% if resource_prefix == "http" %}
      {% assign resource_url = resource_link %}
      {% elsif resource_first == "/" %}
      {% assign resource_url = resource_link | relative_url %}
      {% else %}
      {% assign resource_path = asset_dir | append: resource_link %}
      {% assign resource_url = resource_path | relative_url %}
      {% endif %}

      [<a href="{{ resource_url }}" target="_blank" rel="noopener">{{ resource_label }}</a>]
      {% endif %}
      {% endfor %}

      <br/>

      {{ publi.authors }}<br/>

      <em>
        {{ publi.display }}
        {% if publi.display_short %} ({{ publi.display_short }}){% endif %}.
      </em>

      {% if publi.type %}
      <strong><em>{{ publi.type }}.</em></strong>
      {% endif %}

      {{ publi.year }}<br/>

      {% if publi.abstract %}
      <a
        data-bs-toggle="collapse"
        href="#{{ abstract_id }}"
        class="btn-abstract"
        style="text-decoration:none; color:#ebebeb;"
        role="button"
        aria-expanded="false"
        aria-controls="{{ abstract_id }}"
      ><span lang="en" class="lang-en">ABSTRACT</span><span lang="zh-CN" class="lang-zh">摘要</span></a>
      {% endif %}

      {% if bibpresent %}
      <a
        data-bs-toggle="collapse"
        href="#{{ bib_id }}"
        class="btn-bib"
        style="text-decoration:none; color:#ebebeb;"
        role="button"
        aria-expanded="false"
        aria-controls="{{ bib_id }}"
      ><span lang="en" class="lang-en">BIB</span><span lang="zh-CN" class="lang-zh">引用</span></a>
      {% else %}
      <button type="button" class="btn-bib" disabled><span lang="en" class="lang-en">BIB</span><span lang="zh-CN" class="lang-zh">引用</span></button>
      {% endif %}

      {% if publi.abstract %}
      <div class="collapse" id="{{ abstract_id }}">
        <div class="well-abstract">
          {{ publi.abstract | markdownify }}
        </div>
      </div>
      {% endif %}

      {% if bibpresent %}
      <div class="collapse" id="{{ bib_id }}">
        <div class="well-bib">
          <iframe
            src="{{ bib_url }}"
            title="BibTeX for {{ publi.title | escape }}"
            scrolling="yes"
            width="100%"
            height="210"
            frameborder="0"
          ></iframe>
        </div>
      </div>
      {% endif %}
    </li>
  </ul>
</div>

{% endunless %}
{% endfor %}
</div>
---
title: "Notes"
layout: gridlay
sitemap: false
permalink: /notes/
---

# <span lang="en" class="lang-en">Notes</span><span lang="zh-CN" class="lang-zh">学习笔记</span> {#notes}

## <span lang="en" class="lang-en">Talks</span><span lang="zh-CN" class="lang-zh">学术报告</span> {#talks}
{% for note in site.notes %}
{% if note.type=="talk"%}
  <div class="well-sm publication-entry">
  <ul class="flex-container">
  <li class="flex-item1">
    {% if note.image %}
     <img src="{{ site.url }}{{ site.baseurl }}/notes/{{ note.image }}" class="img-responsive"/>
    {% endif %}
  </li>
  <li class="flex-item2">
    <a href="{{ note.link }}" target="_blank"><strong>{{ note.title }}</strong></a>
    <br/>{{ note.authors }}
    <br/>{{ note.intro }}
  </li>
  </ul>
  </div>
{% endif %}
{% endfor %}


## <span lang="en" class="lang-en">Tools for Research</span><span lang="zh-CN" class="lang-zh">科研工具</span> {#tools-for-research}
{% for note in site.notes %}
{% if note.type=="tool"%}
  <div class="well-sm publication-entry">
  <ul class="flex-container">
  <li class="flex-item1">
    {% if note.image %}
     <img src="{{ site.url }}{{ site.baseurl }}/notes/{{ note.image }}" class="img-responsive"/>
    {% endif %}
  </li>
  <li class="flex-item2">
    <a href="{{ note.link }}" target="_blank"><strong>{{ note.title }}</strong></a>
    <br/>{{ note.authors }}
    <br/>Intro: {{ note.intro }}
  </li>
  </ul>
  </div>
{% endif %}
{% endfor %}


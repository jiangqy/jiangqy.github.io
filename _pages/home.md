---
title: "Home"
layout: homelay
sitemap: false
permalink: /
---

<style>
code {padding: 6px 8px; font-size: 95%;}
</style>

{% capture bio_en %}{% include home-en.md %}{% endcapture %}
{% capture bio_zh %}{% include home-zh.md %}{% endcapture %}
<div lang="en" class="lang-en" markdown="0">{{ bio_en | markdownify }}</div>
<div lang="zh-CN" class="lang-zh" markdown="0">{{ bio_zh | markdownify }}</div>




#### <strong><span lang="en" class="lang-en">News</span><span lang="zh-CN" class="lang-zh">最新动态</span></strong> {#news}
{% for item in site.data.news -%}
- <span lang="en" class="lang-en"><em>{{ item.en }}</em></span><span lang="zh-CN" class="lang-zh">{{ item.zh | default: item.en }}</span>
{% endfor %}

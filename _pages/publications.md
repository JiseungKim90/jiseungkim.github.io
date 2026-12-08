---
layout: page
permalink: /publications/
title: publications
description: Authors are listed in alphabetical order unless marked with *.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

<h2>Conference Papers</h2>

{% bibliography --query @inproceedings %}

<h2>Journal Papers</h2>

{% bibliography --query @article %}

</div>

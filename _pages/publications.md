---
layout: page
permalink: /publications/
title: Publications
nav_title: publications
description: Authors are listed in alphabetical order unless marked with *.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

<h2>Refereed Conference Papers</h2>

{% bibliography --group_by none --query @inproceedings %}

<h2>Journal Articles</h2>

{% bibliography --group_by none --query @article %}

<h2>Preprints</h2>

{% bibliography --group_by none --query @misc %}

</div>

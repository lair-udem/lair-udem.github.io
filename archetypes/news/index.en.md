---
title: "{{ replace (substr .File.ContentBaseName 11) "-" " " | title }}"
date: {{ substr .File.ContentBaseName 0 10 }}
slug: {{ substr .File.ContentBaseName 11 }}
summary: One or two sentences for news lists.
cover: cover.jpg
# projects: [project-folder-name]
# videos: [youtube:ID]
---

English text.

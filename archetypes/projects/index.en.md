---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
subtitle: Research prototype {{ now.Year }}
date: {{ now.Format "2006-01-02" }}
slug: {{ .File.ContentBaseName }}
category: pavilion   # pavilion | object
# featured: true     # show in the home page slideshow
# weight: 1
cover: cover.jpg
# videos:
#   - youtube:ID
---

Project description, credits and sponsors. Put photos in gallery/ (01-..., 02-...).

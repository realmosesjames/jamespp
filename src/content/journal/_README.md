# Journal articles

One Markdown file per article. The file name is the URL slug (`/journal/<file-name>`), or set `slug:`.

```yaml
---
title: "How we moved TA Scan out of its parent site"   # 10–90 characters
description: "…"                                       # 70–160 characters, used for search and social
author: "James Moses"
pubDate: 2027-01-15
updatedDate: 2027-02-01          # optional
cover: { kind: "image", src: "journal/ta-scan/cover.png", alt: "…" }   # optional, path under src/assets/images
categories: ["Framer", "Case notes"]
services: ["website-revamp"]     # service page ids
related: []                      # other article slugs
canonical: "https://…"           # only if first published elsewhere
draft: true                      # set false when approved
---
```

An article is published only when `draft: false` **and** it has at least 300 words. Published articles
appear in the sitemap, `/rss.xml`, `/llms.txt`, `/journal` and the JSON-LD graph automatically.
This file starts with `_`, so it is never built.

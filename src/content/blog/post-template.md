---
title: "How I write a blog post (template)"
description: "A sample local post. Copy this file to start a new post on this site."
date: 2026-12-19
tags: ["Template"]
draft: true
---

This is a **template post**. It's marked `draft: true`, so it only shows up when you run `npm run dev`, never on the live site.

To write a new post:

1. Copy this file in `src/content/blog/` and rename it, e.g. `my-new-post.md`. The file name becomes the URL: `/blogs/my-new-post`.
2. Change the `title`, `description`, `date` and `tags` at the top.
3. Set `draft: false` when you're ready to publish.
4. Write the post below in Markdown.

## A heading

Normal paragraphs, [links](https://kiduthomas.com), lists and code all work:

```python
import pandas as pd
df = pd.read_csv("data.csv")
print(df.describe())
```

> Posts you publish on Medium appear on the Blogs page automatically. Use local posts for anything you want to host here instead.

# bitarproduction.com

The Bitar Production website, built with Jekyll and hosted on GitHub Pages.
GitHub rebuilds the site automatically every time you commit a change (usually takes 1–2 minutes).

## Where things live

| To change… | Edit this |
|---|---|
| Studio name, tagline, menu, footer links, contact form, newsletter | `_config.yml` |
| A game's page (text, screenshots, trailer, store links) | `_games/<game>.md` |
| About / Press / Contact pages | `about.md`, `press.md`, `contact.md` |
| Devlog posts | `_posts/YYYY-MM-DD-title.md` |
| Colors and fonts | top of `assets/css/main.css` |
| Images you upload | `assets/images/` (post images in `assets/images/posts/`) |

## Write a devlog post

1. Open `_templates/devlog-template.md` and copy its contents.
2. Go to `_posts` → **Add file → Create new file**.
3. Name it `YYYY-MM-DD-short-title.md` (for example `2027-01-15-new-guns.md`).
4. Paste, edit, **Commit changes**. The post is live in a minute or two.

## Embed a YouTube video anywhere

```
{% raw %}{% include youtube.html url="https://www.youtube.com/watch?v=VIDEO_ID" %}{% endraw %}
```

## Add a new game

Copy `_games/machine-of-the-damned.md` to a new file in `_games/`, give it a new `game_id`,
and update the details. Set `featured: true` to show it on the home page.

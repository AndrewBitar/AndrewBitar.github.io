# bitarproduction.com

The Bitar Production website, built with Jekyll and hosted on GitHub Pages.
GitHub rebuilds the site automatically every time you commit a change (usually takes 1–2 minutes).

## Where things live

| To change… | Edit this |
|---|---|
| Studio name, tagline, menu, footer links, contact form, message box key, newsletter | `_config.yml` |
| A game's page (text, screenshots, trailer, store links) | `_games/<game>.md` |
| About / Press / Contact pages | `about.md`, `press.md`, `contact.md` |
| Colors and fonts | top of `assets/css/main.css` |
| Images you upload | `assets/images/` |

## Embed a YouTube video anywhere

```
{% raw %}{% include youtube.html url="https://www.youtube.com/watch?v=VIDEO_ID" %}{% endraw %}
```

## Add a new game

Copy `_games/machine-of-the-damned.md` to a new file in `_games/`, give it a new `game_id`,
and update the details. Set `featured: true` to show it on the home page.

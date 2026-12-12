---
title: Press kit
permalink: /press/
eyebrow: For press & creators
intro: "Facts, descriptions and assets for coverage of Bitar Production and our games."
description: "Press kit for Bitar Production and Machine of the Damned."
---

<!-- Replace the bracketed parts with your own details. -->

## Studio fact sheet

| | |
|---|---|
| **Studio** | Bitar Production |
| **Based in** | [City, Country] |
| **Founded** | [Year] |
| **Website** | [bitarproduction.com](https://bitarproduction.com) |
| **Press contact** | [Contact form](/contact/) |
| **Social** | [YouTube](https://www.youtube.com/@BitarProduction) |

Bitar Production is an independent game studio. [One or two sentences about the studio's focus.]

{% assign press_games = site.games | sort: "order" %}
{% for g in press_games %}
## {{ g.title }}

{{ g.pitch | default: g.tagline }}

| | |
|---|---|
| **Developer** | {{ g.developer | default: site.title }} |
| **Release** | {{ g.release | default: "TBA" }} |
| **Platforms** | {{ g.platforms | join: ", " }} |
| **Genre** | {{ g.genres | join: ", " }} |
| **Store** | [Steam]({{ g.steam_url }}) |
| **Game page** | [{{ g.title }}]({{ g.url }}) |

**Key art:** [Download header image]({{ g.header_image }}){:target="_blank" rel="noopener"}

**Screenshots** (click to open full size, then save):

{% include screenshots.html shots=g.screenshots alt=g.title %}

{% endfor %}

## Usage

<!-- This is a common policy for indie games. Edit it to match what you're comfortable with. -->
Screenshots, key art and footage may be used for coverage, reviews, previews and videos about our games. Monetizing videos of our games on YouTube, Twitch and similar platforms is welcome.

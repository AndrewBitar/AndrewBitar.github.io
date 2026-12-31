---
title: Press kit
permalink: /press/
eyebrow: For press & creators
intro: "Facts, descriptions and assets for coverage of Bitar Production and our games."
description: "Press kit for Bitar Production and Machine of the Damned."
---

## Studio fact sheet

| | |
|---|---|
| **Studio** | Bitar Production |
| **Based in** | Texas, USA |
| **Founded** | 2024 |
| **Website** | [bitarproduction.com](https://bitarproduction.com) |
| **Press contact** | [Send a message](#press-contact) |
| **Social** | [Steam](https://store.steampowered.com/app/3593850/Machine_Of_The_Damned/), [YouTube](https://www.youtube.com/@BitarProduction), [Instagram](https://www.instagram.com/bitar_production/) |

Bitar Production is an independent game studio.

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

## Press contact {#press-contact}

{% include message-form.html subject="Press message from bitarproduction.com" %}

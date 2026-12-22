---
title: Appearance
description: Adamite's colours, themes and logo.
---

The accent colour is the logo's turquoise, `#40e0d0`, with the darker `#0c6e66` on light backgrounds.

## Apps

Adamite defaults to a dark appearance in apps that follow the system preference, including Thunar and supported Flatpak apps.

## Hyprland, niri and labwc

The default configs share one look:

- 10 px gaps between tiled or snapped windows
- 2 px turquoise border around the focused window, dark grey around the rest
- 12 px rounded corners and soft shadows

labwc also adds window title bars.

In Hyprland and labwc, you can use Noctalia's colours by enabling that compositor's template in Noctalia's settings. In labwc, run `labwc -r` to apply them.

## Noctalia and foot

Noctalia has a full-width bar, a top-centred launcher, Fedora's night wallpaper and an "Adamite" palette with dark and light variants. Its bottom dock shows in the overview in niri, and hides when the workspace has windows in Hyprland and labwc.

foot uses the same terminal colours and `JetBrainsMono Nerd Font Mono` at 11 pt.

## Logo

The bipyramid logo and the wordmark are in [`res/branding/`](https://github.com/AdamiteLinux/adamite/tree/main/res/branding) as SVG and PNG. The wordmark's lettering is outlined from [Cantarell](https://gitlab.gnome.org/GNOME/cantarell-fonts) (OFL).

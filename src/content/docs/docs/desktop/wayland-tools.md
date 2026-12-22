---
title: Wayland tools
description: Small Wayland tools included with Adamite.
---

These tools come from Fedora.

## Clipboard, displays and input

| Tool | Use |
| --- | --- |
| `wl-copy`, `wl-paste` | Clipboard from the terminal |
| `wlr-randr`, `wdisplays` | Set up displays from the command line or a window |
| `kanshi` | Switch display profiles when you dock (start it from your config) |
| `wl-mirror` | Mirror a display |
| `wtype` | Type text from scripts |
| `wev` | Show key names for shortcuts |

Display and input tools depend on the protocols your compositor supports. In Hyprland and niri, you can also set up monitors in your [compositor config](/docs/desktop/configure/).

## Optional desktop tools

Noctalia handles launching apps, notifications, night light and media controls by default. These tools are available if you want to use them in your own config.

| Purpose | Tools |
| --- | --- |
| Launcher | `fuzzel`, `wofi` |
| Notifications | `mako`, `dunst` |
| Logout menu | `wlogout` |
| Night light | `wlsunset`, `gammastep` |
| Brightness and media keys | `brightnessctl`, `playerctl` |
| Screenshot editing | `swappy` |

`mako` and `dunst` don't start when a notification arrives. If you replace Noctalia, start your preferred notification daemon from your compositor config.

---
title: Customize desktop defaults
description: Change the desktop settings shipped in your own Adamite image.
---

The main `Containerfile` builds niri, Hyprland and labwc into the same image. All three use Noctalia and are available from Adamite's login screen. **Gaming Mode** is a separate session.

## Edit the shipped configuration

The `Containerfile` copies these files into the image and adapts them during the build:

| Session | Files in the repository | Installed defaults |
| --- | --- | --- |
| niri | [`files/niri/config.kdl`](https://github.com/AdamiteLinux/adamite/blob/main/files/niri/config.kdl) | `/etc/niri/config.kdl` |
| Hyprland | [`files/hypr/hyprland.lua`](https://github.com/AdamiteLinux/adamite/blob/main/files/hypr/hyprland.lua) | `/etc/xdg/hypr/hyprland.lua` |
| labwc | [`files/labwc/`](https://github.com/AdamiteLinux/adamite/tree/main/files/labwc) | `/etc/xdg/labwc/rc.xml` and `/etc/xdg/labwc/autostart` |

Noctalia starts through a user service in niri and Hyprland. In labwc, the shipped `autostart` launches Noctalia, and the build adds a line that starts the systemd session target used by the desktop portal.

## Change the shared shell

Edit [`files/noctalia/`](https://github.com/AdamiteLinux/adamite/tree/main/files/noctalia) to change the shell's defaults. The build installs `config.toml` and the palettes under `/usr/share/adamite/noctalia/`. At login these defaults are copied into `~/.config/noctalia` if that directory is missing or empty.

After editing the defaults, [build and test your image](/docs/build/customize/#test-a-build). Test with a fresh user account so existing user settings don't override the image defaults. For changes to a single account, see [Configure a session](/docs/desktop/configure/).

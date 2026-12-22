---
title: Sessions
description: Hyprland, niri, labwc and Gaming Mode on Adamite.
---

Choose a session on Adamite's login screen, which has a touch keyboard.

| Session | Layout or interface |
| --- | --- |
| Hyprland | Dynamic tiling: each new window splits the space of another |
| niri | Scrollable tiling: windows sit in columns on an endless strip |
| labwc | Stacking: floating windows with title bars |
| Gaming Mode | Steam's console interface in Gamescope |

## Noctalia

Hyprland, niri and labwc all run the [Noctalia](https://noctalia.dev) shell. It provides the bar, launcher, notifications, wallpaper, clipboard history, night light, idle handling and lock screen.

- With Hyprland and niri, `noctalia.service` starts it. It also works with those compositors' own default configs. If your config starts `noctalia` too, the service skips itself.
- With labwc, Adamite's `autostart` starts Noctalia and `labwc-session.target`. Keep both commands if you write your own.

## Shared behaviour

- The oo7 keyring unlocks with your login password, so Brave and other apps can find their saved passwords across desktop sessions.
- Hyprland uses its own screen-sharing portal, niri uses `xdg-desktop-portal-gnome`, and labwc uses `xdg-desktop-portal-wlr`. niri uses the GTK portal for file dialogs.
- **Touch Keyboard** in the app launcher opens the on-screen keyboard. In niri and Hyprland you can also navigate windows with a controller, use the right stick as a mouse, and press it to open the keyboard.

## Gaming Mode

The first time you start Gaming Mode, it offers to install Steam from Flathub. To leave, choose **Switch to Desktop** in Steam. That returns you to the login screen, where you can pick a desktop session.

## Where they come from

Noctalia, niri and labwc come from Fedora. Hyprland and its companion packages, including `hyprpm`, come from [adamite-pkgs](https://github.com/AdamiteLinux/adamite-pkgs), which builds them from pinned upstream sources. The Hyprland package leaves out its default wallpapers.

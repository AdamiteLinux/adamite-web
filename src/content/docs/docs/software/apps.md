---
title: Included apps
description: The apps and command-line tools that come with Adamite.
---

## foot

[foot](https://codeberg.org/dnkl/foot) is a lightweight Wayland terminal from Fedora. It is the default terminal in niri, Hyprland and labwc.

The Foot launcher and Adamite's terminal shortcuts use `adamite-foot`, which starts a shared terminal server on first use for each Wayland display. Run `foot` directly for a standalone window.

## Brave Origin

[Brave Origin](https://brave.com/origin/linux/) comes from Brave's RPM repo and updates with the image.

Adamite launches Brave with `--password-store=gnome-libsecret`, so it uses the oo7 keyring. Saved logins are available in all three desktop sessions when you sign in to the same account. You can override the default by passing your own `--password-store` option.

## ffmpeg

The `ffmpeg-full` package from [adamite-pkgs](https://github.com/AdamiteLinux/adamite-pkgs) provides `ffmpeg` and `ffprobe` with H.264 and H.265 encoding (x264 and x265), AV1, VP9 and Opus, plus VA-API, NVENC and Vulkan acceleration on supported hardware. The two programs use their own copy of the FFmpeg libraries.

## Hex

[Hex](https://anoma.ly/hex/) is a local voice dictation app. Hold its shortcut, speak, and Hex types what you say. It downloads a speech model on first run and works offline after that.

## Flatpak and Bazaar

Flathub is set up, with no Flatpak apps preinstalled. Choose **Install Bazaar** from the launcher or run `adamite install bazaar` to install the [Bazaar](https://github.com/kolunmi/Bazaar) app store for all users.

## More

- Thunar for files and GNOME Disks for drives
- [Homebrew](/docs/software/homebrew/)
- [Nix](/docs/software/nix/)
- [NetBird](/docs/software/netbird/)
- [Wayland tools](/docs/desktop/wayland-tools/)

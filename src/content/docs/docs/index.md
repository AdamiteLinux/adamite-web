---
title: Overview
description: Adamite is a bootable Fedora image for handhelds and controllers.
---

Adamite is a bootable image for handhelds and controllers, built directly on [Fedora bootc](https://docs.fedoraproject.org/en-US/bootc/). You update or roll back the operating system as a whole with `bootc`.

At the touch-friendly login screen, choose a desktop or start Gaming Mode:

- [niri, Hyprland and labwc](/docs/desktop/sessions/) with the [Noctalia](https://noctalia.dev) shell and [Adamite's light and dark palettes](/docs/desktop/appearance/).
- [Gaming Mode](/docs/start/differences/#gaming-mode) for Steam's controller-friendly interface.

The image also includes:

- [Homebrew through brew-proxy](/docs/software/homebrew/), which runs brew commands under a dedicated user.
- [Nix](/docs/software/nix/) with flakes enabled.
- [foot, Brave Origin and ffmpeg](/docs/software/apps/) with H.264 and H.265 encoding, plus [NetBird](/docs/software/netbird/).

SELinux is enforcing and the firewall is enabled. See [package sources and verification](/docs/reference/package-sources/) for what goes into the image.

## Install or build

- [Try Adamite live and install it from USB](/docs/start/install/).
- [Update or roll back Adamite](/docs/start/update/).
- [Build a custom image](/docs/build/customize/).

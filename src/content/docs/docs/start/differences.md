---
title: Fedora base and hardware
description: Adamite's Fedora base, kernel, and setup for handheld gaming.
---

Adamite starts from [Fedora bootc](https://docs.fedoraproject.org/en-US/bootc/) and adds graphics, audio, Wi-Fi, Bluetooth and the [Noctalia desktop sessions](/docs/desktop/sessions/).

## Kernel and graphics

Adamite uses the Open Gaming Collective kernel and matching NVIDIA open modules from [Universal Blue](https://github.com/ublue-os/akmods). If you keep Secure Boot enabled, enroll Universal Blue's key before booting Adamite.

## Gaming Mode

Select **Gaming Mode** at login to open Steam's console interface in [Gamescope](https://github.com/ValveSoftware/gamescope). On first launch, Adamite offers to install Steam from Flathub, which needs an internet connection.

- Steam's quick menu can adjust power and performance on devices SteamOS Manager has a profile for, such as the ROG Ally and Legion Go.
- Handheld Daemon makes supported built-in controls appear as a controller Steam recognizes.

Steam's **Switch to Desktop** returns you to the login screen, where you can choose a desktop. To open Gaming Mode from a desktop session, sign out and select it at login.

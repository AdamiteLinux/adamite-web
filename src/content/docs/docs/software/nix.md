---
title: Nix
description: How Nix is set up on Adamite, and where its store lives.
---

Adamite ships [Nix](https://nixos.org/) from the Fedora repos, in multi-user mode with flakes and the `nix` command turned on.

## Use it

```bash
nix profile add nixpkgs#hello   # install into your profile
nix shell nixpkgs#cowsay        # try something without installing it
nix-collect-garbage -d          # free space in /var/lib/nix
```

The classic commands (`nix-env`, `nix-shell`, `nix-build`) are included too.

## Where the store lives

The image's `/nix` is read-only, so `nix.mount` puts `/var/lib/nix` over it. Your store and profiles survive image updates. `nix-daemon` starts the first time you run a `nix` command.

## SELinux

SELinux stays enforcing. A small policy module labels the store like `/usr/bin`, so system services can run Nix programs, and labels the daemon's socket.

## Limits

Graphical apps that need OpenGL or Vulkan can't find the system's GPU drivers. That is a general Nix limitation outside NixOS: install those apps from Fedora or Flathub instead.

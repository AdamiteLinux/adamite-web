---
title: Update and roll back
description: How Adamite updates, and how to return to the previous version.
---

## Update Adamite

Operating system updates are manual by default. To fetch and stage a new image, run:

```bash
sudo bootc upgrade
```

Restart to use the new version.

Updates normally download only the package layers that changed. The first update after an offline USB install may download the full image.

## Roll back

If an update causes trouble, return to the previous version and restart:

```bash
sudo bootc rollback
```

## What updates with the image

Everything in the image updates together, including Brave Origin and NetBird. They don't update through `dnf`, because their repositories aren't kept in the image.

Homebrew packages are separate. `brew-update.timer` and `brew-upgrade.timer` keep them up to date.

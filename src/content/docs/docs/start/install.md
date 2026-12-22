---
title: Install Adamite
description: Try Adamite live from USB and install it to a disk.
---

## Boot the live USB

1. Download the [latest ISO](https://iso.adamite.org/adamite.iso), or get it with BitTorrent using the [torrent file](https://iso.adamite.org/adamite.torrent). To check the download, get its [SHA-256 file](https://iso.adamite.org/adamite.iso.sha256) into the same folder and run `sha256sum -c adamite.iso.sha256`.
2. Write the ISO to a USB stick with an image writer such as [Fedora Media Writer](https://github.com/FedoraQt/MediaWriter), then boot from it. If Secure Boot is enabled, Adamite requires Universal Blue's key to be enrolled.
3. Adamite starts a live niri session and opens the installer. You can try the desktop without installing anything and open the installer again from the launcher when ready.

## Choose where to install

Back up your files before installing. You can erase an entire disk or install alongside a supported Windows or Linux installation by shrinking its partition. If you're keeping Windows and the installer needs to shrink it, turn off BitLocker and shut Windows down fully first.

The installer normally downloads the latest Adamite image from GitHub Container Registry. For an offline install, select **Install from this USB stick** on the last page. This experimental option copies the image built into the ISO and needs about 4 GB of free memory.

On devices with a TPM 2.0 chip, the installer encrypts Adamite by default. Save the recovery key it shows before restarting. You may need it after a firmware update or a change to Secure Boot.

---
title: Package sources
description: Where Adamite gets its packages and how the build verifies them.
---

Adamite is based on Fedora's `fedora-bootc` image and gets most packages from Fedora. For each third-party RPM repository below, the build:

- Enables package signature checks and supplies the signing key from the project's [`keys/`](https://github.com/AdamiteLinux/adamite/tree/main/keys) folder.
- Limits the repository to the package names it needs.
- Adds the repository to the DNF build command without writing a persistent repository configuration.

| Packages | Source | Key |
| --- | --- | --- |
| `homebrew`, `brew-proxy`, `brew-proxy-selinux` | secureblue's COPR | `secureblue-copr.gpg` |
| `brave-origin`, `brave-keyring` (if needed) | Brave's RPM repo | `brave.gpg` |
| `netbird` | NetBird's RPM repo | `netbird.gpg` |
| Hyprland, `hyprpm`, Hyprland libraries and helpers, `adamite-greeter`, `adamite-keyboard`, `adamite-installer`, `adamite-toolkit`, `steamos-manager`, `vpower`, `hhd`, `ffmpeg-full` | [adamite-pkgs](https://github.com/AdamiteLinux/adamite-pkgs) | `lutvzn-packages.gpg` |
| `nvidia-driver-selinux` | negativo17's NVIDIA repo | `negativo17.gpg` |

For NetBird and adamite-pkgs, the repo metadata is checked as well as the packages.

## Fingerprints

```text
secureblue-copr.gpg   FEE4 CA50 D940 42B7 D9C4  2B8D 33CC 2522 E091 26A6
brave.gpg             DBF1 A116 C220 B8C7 164F  9823 0686 B784 2003 8257
                      47D3 2A74 E9A9 E013 A4B4  926C 68D5 13D3 6A73 CD96
                      B2A3 DCA3 50E6 7256 740D  F904 DE4E C67B E4B0 DCA0
netbird.gpg           AA9C 09AA 9DEA 2F58 112B  40DF DFFE AB2F D267 A61F
lutvzn-packages.gpg   A7CC 0893 6B30 B427 873E  2B2D 15DF 8D57 EA7D 3A64
negativo17.gpg        0C5D 0F47 0484 AE2F C40A  9B65 97F3 0089 93E8 909B
```

Check them yourself in a clone of the repo:

```bash
gpg --show-keys --with-fingerprint keys/*.gpg
```

## Other build inputs

The Open Gaming Collective kernel and matching open NVIDIA driver RPMs come from a [Universal Blue image](https://github.com/ublue-os/akmods) pinned by digest. The build checks that the installed NVIDIA kernel module reports `ublue kernel` as its signer.

The Hex RPM, bitmap Noto Color Emoji and JetBrains Mono Nerd Font come from pinned upstream releases. The build checks their SHA-256 hashes against the values in the Containerfile.

## The image itself

The image is built on GitHub Actions and published to `ghcr.io/adamitelinux/adamite`, which is also served as `i.adamite.org/adamite`. It carries the commit it was built from in the `org.opencontainers.image.revision` label:

```bash
skopeo inspect --no-tags docker://i.adamite.org/adamite \
  | jq -r '.Labels["org.opencontainers.image.revision"]'
```

The build workflow signs the candidate for `ghcr.io/adamitelinux/adamite:latest` and verifies its signature before promoting that digest to `latest`. Use GHCR for [verified installation](https://github.com/AdamiteLinux/adamite#verified-installation) with the [public image signing key](https://github.com/AdamiteLinux/adamite/releases/tag/image-signing-key).

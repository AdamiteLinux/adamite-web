---
title: Build on GitHub
description: Build and publish your own Adamite image with GitHub Actions.
---

## Set up signing

Fork [AdamiteLinux/adamite](https://github.com/AdamiteLinux/adamite) and enable Actions in the fork. Before running the build, use Skopeo and the authenticated GitHub CLI to create a signing key outside the checkout and set the repository secrets. Replace `YOUR_GITHUB_OWNER` with your lowercase GitHub username or organization.

```bash
umask 077
mkdir -p ~/adamite-signing && cd ~/adamite-signing
skopeo generate-sigstore-key --output-prefix adamite
gh secret set SIGNING_KEY --repo YOUR_GITHUB_OWNER/adamite < adamite.private
gh secret set SIGNING_PASSPHRASE --repo YOUR_GITHUB_OWNER/adamite
```

Enter the passphrase you used to generate the key when `gh` prompts for the secret. Keep an offline backup of the private key. On the first successful run, the workflow publishes `adamite-image.pub` in an `image-signing-key` release in your fork. Later runs require the same key.

## Build and publish

In your fork, open **Actions → Build Custom Image → Run workflow** and select the default branch. Enable the scheduled workflow in your fork to check for changes daily. After the first publish, the workflow skips the build when the pinned Fedora base, commit and RPM versions tracked by the workflow are unchanged.

The workflow lints the image, checks compositor configuration and boots the candidate into niri in a VM. Logs and screenshots are attached to the run as `candidate-vm`. The workflow signs and verifies the candidate before promoting it to `ghcr.io/YOUR_GITHUB_OWNER/adamite:latest`. A failed validation leaves `latest` alone.

:::caution
Images on GHCR can be public. Keep passwords, tokens, private keys and personal data out of the image.
:::

## Use your published image

On an Adamite system installed from the Fedora-based ISO, switch to your fork's image and restart:

```bash
sudo bootc switch ghcr.io/YOUR_GITHUB_OWNER/adamite:latest
```

For signature verification, adapt the [verified installation steps](https://github.com/AdamiteLinux/adamite#verified-installation) to use your fork's `adamite-image.pub`, GHCR repository and full image reference. If your host enforces a signature policy, add the matching rule before switching.

Run `sudo bootc upgrade` to fetch updates from the selected image. To rename the image, change `IMAGE_NAME` in [`build.yml`](https://github.com/AdamiteLinux/adamite/blob/main/.github/workflows/build.yml), then switch each system to the new reference after publishing.

## Build an installer ISO

Run [**Build ISO**](https://github.com/AdamiteLinux/adamite/blob/main/.github/workflows/build-iso.yml) manually from the default branch. It builds the image and the live ISO, then replaces the [public download](https://iso.adamite.org/adamite.iso) and its checksum. It doesn't publish an image to GHCR.

To install the build embedded in the ISO, select **Install from this USB stick** in the installer. The default online install downloads the official Adamite image from GHCR.

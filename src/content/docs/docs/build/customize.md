---
title: Customize the image
description: Build your own version of Adamite with a Containerfile.
---

Adamite's [`Containerfile`](https://github.com/AdamiteLinux/adamite/blob/main/Containerfile) starts from `registry.fedoraproject.org/fedora-bootc:45`, pinned by digest. It adds Adamite's desktop sessions, packages and system defaults. Build on an x86-64 machine with Podman.

## Get the source

```bash
git clone https://github.com/AdamiteLinux/adamite.git
cd adamite
```

## Add a package

Add your package before the final package check and cleanup:

```dockerfile
RUN dnf -y install --setopt=install_weak_deps=False btop
```

Keep the cleanup as the last step:

```dockerfile
RUN rm -rf /var && \
    mkdir -p /var/tmp
```

## Test a build

Build and lint the image from the repository root without deploying it:

```bash
podman build -f Containerfile -t localhost/adamite-test .
podman run --rm --network=none localhost/adamite-test bootc container lint
```

## Use a local build

On an Adamite system installed from the Fedora-based ISO, run this from the checkout to build your modified `Containerfile` as `localhost/adamite:latest` and stage it for the next boot:

```bash
./update.sh
```

:::caution
`update.sh` requests root access and changes the host's boot deployment. Run it in a host terminal. Restart to boot the new image, and rerun the script to rebuild it when your source or packages change.
:::

To publish a build instead, see [Build on GitHub](/docs/build/github-actions/).

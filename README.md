# Playlist Forge — project website

The public project page for Playlist Forge, a Linux and macOS desktop app that turns music discoveries into playlists.

**Website:** https://precessing-samarth.github.io/playlist-forge-site/

This repository contains only the static website, original page artwork, demonstration screenshots and deployment workflow. The desktop application source, installers, build instructions and connection guides are in the [private application repository](https://github.com/precessing-samarth/playlist-forge), accessible to invited collaborators. This public repository does not grant access to the application repository.

## Preview locally

No package installation or build step is required:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`.

## Publishing

GitHub Actions publishes only `index.html`, `style.css`, `app.js`, and `assets/` to GitHub Pages when changes reach `main`. Keep application source, installers, credentials, and private account data out of this repository. Review screenshots before publication; current images contain demonstration data only.

The website materials are MIT licensed. Music service names belong to their respective owners. Playlist Forge is an independent personal project.

Linux 3.2 adds a visual metallic finish picker, Small/Normal/Large text, and Fedora 44/45 RPMs alongside Debian/Ubuntu packages. The page has fresh app screenshots and installation controls for each distribution. Mac 3.1 DMGs remain directly shared by the maintainer. All application source and release assets stay in the private app repository.

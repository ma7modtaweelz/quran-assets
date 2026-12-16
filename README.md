# Quran Mushaf assets

Immutable mirror of the Hafs KFGQPC Mushaf SVG artwork and ayah polygon metadata from [quran-ws/quran-svg v1.1.1](https://github.com/quran-ws/quran-svg/releases/tag/v1.1.1).

- Upstream commit: `3ff27b46cecb0c0519d77531d9c868a579d1f623`
- 604 SVG pages and 604 matching JSON coordinate files
- 6,236 canonical ayah polygons; page index derived from the same verified coordinate release
- Every source page file was checked against the upstream release manifest SHA-256 before publication.
- The `deploy-pages` workflow downloads the pinned assets, verifies every checksum, and publishes them to GitHub Pages. The binary payload is generated for Pages deployment rather than stored in Git history.
- Coordinates are served without transformation. JSON page numbers are authoritative for this SVG edition.
- The full upstream license and artwork terms are in [licenses](licenses/). KFGQPC artwork remains subject to its publisher terms reproduced there.

Base path: `mushaf/hafs-kfqc/v1/`.

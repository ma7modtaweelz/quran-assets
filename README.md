# Quran assets

This public repository hosts the Hafs KFGQPC Madani Mushaf pages used by the Quran application.

- 604 original SVG pages and 604 matching Ayah-coordinate JSON files.
- 6,236 canonical Ayahs with polygons checked against each corresponding SVG.
- Artwork and coordinates are pinned to [quran-ws/quran-svg v1.1.1](https://github.com/quran-ws/quran-svg/releases/tag/v1.1.1), commit `3ff27b46cecb0c0519d77531d9c868a579d1f623`.
- Every committed page is checked against the upstream release manifest SHA-256.
- `mushaf/hafs-kfqc/v1/page-index.json` maps canonical `surah:ayah` keys to this edition’s page numbers.
- The Pages workflow uses the assets committed in this repository; it does not contact an upstream asset host.
- Quran.ws metadata and polygon data are CC BY 4.0 with product attribution waived. KFGQPC artwork terms are retained in [`licenses/`](licenses/).

Published base path: `mushaf/hafs-kfqc/v1/`.

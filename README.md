# Rajasthan trip website

A responsive, self-contained itinerary for the 19–26 December 2026 Rajasthan trip.

## Open it

Double-click `index.html`, or drag it into any modern browser. No install or build step is required for the itinerary.

A browser cannot enumerate local folders from a `file://` page. After adding or removing local trip photos, double-click `refresh-gallery.command`, or run:

```bash
python3 scripts/build_photo_manifest.py
```

This refreshes `assets/trip-photos/photos.js`; reload `index.html` if it is already open.

## What is included

- Eight-day itinerary from the supplied tour PDF
- Confirmed hotels and meal plans from the booking voucher
- Destination filters and device-local activity checklists
- Interactive Rajasthan photo-route map with dotted timeline and date markers
- IST birthday countdown with an automatic Tarusi celebration theme on 22 December
- Responsive phone, tablet and desktop layouts
- Print styling for saving the itinerary as a PDF
- Locally stored, optimized destination photography
- Visible Wikimedia Commons photo credits and license links

Private booking references, full customer details and agency contact information are intentionally omitted. The public page includes only the requested first-name and birthday personalization for Tarusi.

## Preview the birthday theme

The countdown uses India Standard Time and switches automatically at midnight on 22 December 2026. To preview the birthday-day colours, greeting and confetti before then, open:

```text
index.html?birthday-preview=1
```

The confetti animation is skipped when the device requests reduced motion.

## Add trip photos from GitHub

The live photo section is hidden until at least one supported image exists. Upload each photo to its date folder under `assets/trip-photos/`:

```text
assets/trip-photos/2026-12-19/01-desert-sunset.jpg
assets/trip-photos/2026-12-20/01-jaisalmer-fort.jpg
...
assets/trip-photos/2026-12-26/01-last-morning.jpg
```

After the GitHub commit completes, refresh the site. It reads the public repository tree through GitHub's API, groups images by date and opens them in a full-screen gallery. The hosted site does not require a manual manifest update, JavaScript edit, API token or Pages rebuild for each upload.

Supported formats: JPG, JPEG, PNG, WebP, GIF and AVIF. Convert HEIC images first. Numbered filename prefixes control display order, and the rest of the filename becomes the caption.

Standard `owner.github.io` URLs are detected automatically. If the site uses a custom domain, set `data-github-owner`, `data-github-repo` and optionally `data-github-branch` on the `<body>` element in `index.html` once.

**Privacy:** every uploaded photo and filename is publicly accessible when the repository is public. Remove location metadata before uploading if you do not want it shared.

## Files

- `index.html` — page content and itinerary
- `styles.css` — responsive design and print layout
- `script.js` — filters, countdown, navigation, checklists, photo discovery and galleries
- `scripts/build_photo_manifest.py` — scans dated folders for local previews
- `refresh-gallery.command` — refreshes local photos and opens the website on macOS
- `assets/images/` — optimized design photography
- `assets/map/rajasthan-outline.svg` — simplified OpenStreetMap-derived Rajasthan outline
- `assets/trip-photos/photos.js` — generated local photo list
- `assets/trip-photos/YYYY-MM-DD/` — dated folders for photos uploaded during the trip

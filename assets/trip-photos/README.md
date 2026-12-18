# Live trip photos

Upload browser-friendly images into the folder for the day they were taken:

- `2026-12-19/` — Day 1
- `2026-12-20/` — Day 2
- `2026-12-21/` — Day 3
- `2026-12-22/` — Day 4
- `2026-12-23/` — Day 5
- `2026-12-24/` — Day 6
- `2026-12-25/` — Day 7
- `2026-12-26/` — Day 8

Supported formats are JPG, JPEG, PNG, WebP, GIF and AVIF. Convert HEIC photos before uploading because browser support is inconsistent.

The hosted website discovers these files through GitHub's public API. It groups them by folder date and uses the filename as the caption. Prefix filenames with numbers to control their order, for example:

```text
01-desert-sunset.jpg
02-camp-dinner.jpg
03-morning-at-the-fort.webp
```

For a local `file://` preview, refresh the generated photo list after changing these folders:

```bash
python3 scripts/build_photo_manifest.py
```

On macOS, you can instead double-click `refresh-gallery.command` in the project root. The hosted GitHub Pages site continues to discover new uploads automatically.

All files committed here are public when the repository is public. Avoid photos or filenames containing information you do not want publicly visible.

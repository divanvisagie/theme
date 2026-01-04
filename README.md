# divanv.com theme

A minimal theme package for divanv.com projects.

## What's Included

- **CSS** - Variables, typography, components (light/dark mode)
- **Fonts** - IBM Plex Serif (body), IBM Plex Mono (code), Ubuntu Mono (logo/buttons)
- **JS** - Mermaid diagrams, KaTeX auto-render, code copy button

## Typography Rules

- **Published content** (documents, articles, long-form notes): use IBM Plex Serif for prose and IBM Plex Mono for code.
- **Interactive system UI** (buttons, navigation, controls, file trees, breadcrumbs): use Ubuntu Mono.

## Usage

```html
<!-- CSS -->
<link rel="stylesheet" href="https://divanv.com/theme/divanv.css">

<!-- JS (optional) -->
<script src="https://divanv.com/theme/divanv.js"></script>
```

## Theme Variables

| Variable | Light | Dark |
|----------|-------|------|
| `--accent-color` | #d65d0e | #d65d0e |
| `--background-color` | #ffffff | #282828 |
| `--text-color` | #1f1b18 | #e6e0d6 |
| `--link-color` | #1a4fb5 | #7fa6ff |

## Contrast Guidance

- Use WCAG contrast ratios as the baseline: 4.5:1 for normal text and 3:1 for large text, with 7:1 as an enhanced target.
- Light mode comfort: aim for body text around 12-15:1 against the background and avoid pure black on pure white to reduce glare.
- Dark mode comfort: aim for body text around 9-12:1 to avoid "glow" while keeping ample readability.
- Dark mode uses a gruvbox-style background to reduce eye strain during long reading sessions.

## Accent Notes

- Current accent is a gruvbox-style deep orange: #d65d0e
- Previous accent was #e05a00 (kept here for quick rollback)

## License

MIT

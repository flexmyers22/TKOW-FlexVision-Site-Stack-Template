# Flex-Vision Newsletter Comic Click-View Placement

**Revision:** A  
**Date:** 2026-12-01  
**Status:** Proposed  
**Applies to:** `/newsletter` published editions with a placed comic image

## Intent

Readers can open the edition comic at full size from the newsletter page. Placement stays tied to the edition record created in the admin portal; this revision only changes how the placed file is shown.

## Placement on the page

| Surface | Location | Behavior |
| --- | --- | --- |
| Feature placement | Top of **In this issue**, newest edition only when `image` is set | Full-width comic with “Click to view”; opens a dialog |
| Issue-list thumbnail | Right column of each story row that has `image` | Compact thumb with “Click to view”; same dialog |
| Marketing header | Banner at top of the document | Unchanged; not the comic |

## Click view

1. Reader activates the feature image or a story thumbnail.
2. A modal dialog opens with the same `public/newsletter/images/<edition-id>-…` file, the edition title, and the stored image description (`alt`).
3. Reader closes with **Close**, Escape, or a click on the backdrop.

No separate image route is required. The dialog uses the already deployed public copy.

## Admin placement (unchanged)

1. Save the file under `Newsletter\Comic images` (or `NEWSLETTER_IMAGE_DIR`).
2. In admin **Newsletter**, pick **Comic image** and an **Image description**, then **Generate draft** or **Place image** / **Update image**.
3. Publish the edition, then deploy so `data/newsletter-editions.json` and `public/newsletter/images/` ship together.

## Files

| Path | Role |
| --- | --- |
| `components/newsletter-comic-image.tsx` | Clickable thumb/feature + dialog |
| `components/newsletter-page.tsx` | Feature placement for the lead edition; thumbs in the issue list |
| `app/flexvision-home.css` | Placement and dialog styles |
| `docs/newsletter-generation.md` | Comic folder and place/update flow |

## Verification

1. Open `/newsletter` while signed in.
2. Confirm the December edition shows a feature comic under the lead copy when an image is placed.
3. Click the feature image and a story thumb; the full comic opens and closes cleanly on desktop and mobile.

# Caption and media approval workflow

This workflow applies to photos, video, illustrations, product imagery, and publication covers used on the website. It records editorial provenance; it does not create an asset CMS or imply that an activity took place.

## Required record for documentary media

Before publication, record the asset path and ID, creator/source, rights or license, subject consent where people are identifiable, verified location and date, what the media actually shows, its relationship to Farm Lift, credit line, descriptive alt text, proposed caption, reviewer, approval date, and next review date. Keep the underlying consent and source evidence in the appropriate private project records; do not put personal contact details into public repository files.

## Review sequence

1. Confirm the source, ownership, permitted channels, and any expiry or attribution terms.
2. Review the actual media and verify every factual statement in the proposed caption against a source record.
3. Confirm informed publication consent for identifiable people and accurate names/roles only where approved.
4. Write concise alt text that describes visible content and purpose without inferring identity, location, outcome, or affiliation.
5. Have the content owner approve the caption, alt text, credit, and context together; record who approved and when.
6. Recheck the asset and its caption when the page, product, guide edition, or permission changes.

## Current illustrative drafts

The four SVG assets in `apps/web/public/media/` are original vector illustrations with no external image source. They are marked `illustrative draft` in `apps/web/lib/content/media.ts`; their visible captions and alt text must remain. They do not show actual Farm Lift activity and do not require participant consent because their figures are fictional. Do not promote them to documentary status or use them as evidence of outcomes, installations, services, events, or beneficiaries.

## Caption templates

Use `IMAGE_CAPTION_AND_ALT_TEXT_LIBRARY.csv` for descriptive templates. Replace every bracketed field with verified information before publishing documentary media. If a fact cannot be verified, omit it rather than guessing. Candidate guide covers and product imagery remain unpublished until their accuracy, rights, and owner approval are recorded.

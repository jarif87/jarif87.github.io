# Changelog — Light Cyan Revision

- Aligned the navigation shell to the same 1200px container as every page section.
- Removed the dark/light theme toggle and all dark-theme switching logic.
- Replaced the initials mark with a circular portrait in header and footer (later refined to the original repository headshot).
- Replaced the large hero portrait panel image with a centered circular portrait (later switched to the original repository headshot).
- Applied a light-cyan, white, and teal palette throughout all routes.
- Removed section serials, expertise serials, project serials, and experience serials.
- Removed decorative heading links and the resume text link; retained genuine navigation, contact, archive, and repository actions.
- Converted skill tags from external links into static informational pills.
- Standardized badge heights, single-line labels, and fixed two-line description slots.
- Updated the 404 and experience/project pages to share the same light-only header and avatar.
- Preserved the existing route structure, skills data, project data, education image, and other supplied assets.


## Visual refinement — original portrait and fixed text slots
- Replaced the generated cartoon with the original headshot from the supplied repository, optimized as a transparent WebP and cropped circularly throughout the site.
- Restored the original Google Drive résumé-folder destination with a dedicated profile action.
- Removed skill-category counters and other decorative count pills; preserved useful project search/filter feedback without numeric totals.
- Deepened body and metadata text contrast, standardized fixed-height title/description/tag slots, and rebuilt the footer with a signature panel and larger Back to top control.
- Corrected a dangling CSS selector that could invalidate following responsive rules.


## Contact and skills layout correction
- Rebuilt the skills display into two equal-width content-sized columns to remove large blank card areas.
- Standardized skill badge height, padding, border, icon size, typography, and 10px row/column spacing.
- Removed full-viewport section border lines; all card outlines now share one consistent 1px token, radius, and content width.
- Restored the original site's contact form fields (name, email, optional phone, message) with a modern light-cyan design.
- Restored the original EmailJS service/template/public-key configuration using the provider's form endpoint with native `fetch` (no EmailJS SDK dependency).
- Added accessible submission status, disabled/loading button state, and a direct `mailto:` fallback.

- Standardized all site-wide pills and badges to a 34px fixed height with consistent padding and spacing.
- Used the original circular profile image in the contact form heading mark as well as the existing site identity placements.

## Layout, badge and contact correction
- Rewrote `assets/css/style.css` as one consolidated stylesheet; removed `projects/style.css`.
- Unified card outline (2px) and radius across all sections; every section uses the same 1200px width.
- Fixed clipped headings ("Engineering with purpose.", hero title, footer heading).
- Skill badges: fixed 36px height, equal-width grid, 12px gaps; skill cards paired by size so rows match.
- Added the email card + message form ("Start a conversation") to Experience and Projects.
- Moved the form handler to `assets/js/contact.js`.
- Rewrote the profile summary from both résumés.

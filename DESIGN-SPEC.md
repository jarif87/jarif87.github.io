# Portfolio Design Specification — Light Cyan Executive

## One system, no overrides
`assets/css/style.css` is a single consolidated stylesheet (the old stacked override layers and `projects/style.css` were removed).

## Geometry tokens
- Container: 1200px for the header, every section, the contact panel and the footer.
- Card outline: `2px solid #b4d6db` (`--outline`) on every section card, project card, skill card, contact panel and footer panel.
- Card radius: 26px (`--radius-card`).
- Grid gap between cards: 20px.

## Badges (one format everywhere)
- Height 36px, single line, 12px gap horizontally and vertically (`--badge-h`, `--badge-gap`).
- Skill badges sit in an equal-width two-column grid inside each skill card, so every badge has the same size. On phones (<=600px) they keep the same height and gap and size to their label.
- Skill cards are ordered so each row pairs similar-sized groups; cards in a row are equal width and equal height.

## Headings
Titles use `line-height >= 1.12`, bottom padding and no `overflow:hidden`, so descenders (g, p, y) are never clipped.

## Contact / start a conversation
The email card, social badges and message form appear on Home, Experience and Projects. Form logic lives in `assets/js/contact.js`.

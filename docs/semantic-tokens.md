# Semantic colour tokens

Status: done on 2026-12-08. `Semantic / Color` (Option 1, by property) exists in Figma, the components and screens are bound to it, and the code uses the same 21 aliases.

## Starting point

- Before this change, Figma had 60 colour primitives (`Color` collection) with Light and Dark modes, no aliases and no paint styles. An empty `Collection` (one mode) is also in the file.
- The screens used 17 of those primitives, with no colour left unbound. The code read the same 17, in 67 places.
- Words come from the "Dictionary (variants)" image on the Screens page.

## Words picked from the dictionary

One word per meaning.

| Meaning | Picked | Not used |
| --- | --- | --- |
| The plain value | `default` | normal, standard, base |
| Text ranking | `primary`, `secondary` | tertiary (no third level on screen) |
| Strength | `subtle`, `muted` | soft, emphasis, strong |
| Brand colour | `accent` | |
| Feedback | `success`, `warning`, `danger`, `neutral` | positive, negative, error, critical, severe, done, completed |
| States | `selected`, `focus` | active (already a vehicle status), hover and inactive (not designed) |

`information` has no token because no screen uses it. Size words don't apply to colour.

The components say the same thing three ways: Sidebar Item `Current`, Tab `Active`, Filter Chip `Selected`. The tokens use `selected`.

## Structures considered

| | Option 1: by property (picked) | Option 2: by role |
| --- | --- | --- |
| Groups | `bg`, `fg`, `border` | `surface`, `text`, `border`, `accent`, `feedback` |
| For | One Figma scope per group, one CSS property per group | The accent and each status read as one set |
| Against | One status is split across groups | Fills, text and strokes are mixed, so scopes are set one variable at a time |

`fg` covers text and icons. Component tokens (`button/primary/bg`) are left out: with four screens they would add many names and no new colour.

## The collection

`Semantic / Color` (collection `113:868`): one mode named `Value`, 21 aliases, no raw hex. The hex values are shown only to identify each primitive. The CSS name and the Figma Web code syntax follow the primitives: `bg/default` is `var(--color-bg-default)`.

| Token | Alias of | Light / Dark | Used on | Code |
| --- | --- | --- | --- | --- |
| `bg/default` | slate/0 | #ffffff / #0b1020 | screens, sidebar, secondary button, chips, inputs, KPI cards | index.css (body), Button, Sidebar |
| `bg/subtle` | slate/100 | #e7ecf2 / #192438 | list item icon box | ListItem |
| `bg/muted` | slate/200 | #d1dae5 / #25334a | table header, "Out of service" badge, photo and map placeholders | VehicleTable, StatusBadge, VehicleDetail |
| `bg/accent` | indigo/700 | #4b41db / #bdc9ff | primary button, selected chip, logo monogram, chart bars | Button, FilterChip, Sidebar, Dashboard |
| `bg/accent-subtle` | indigo/50 | #f0f3fe / #1e1d48 | current sidebar item, avatar | Sidebar |
| `bg/success-subtle` | green/50 | #e2faef / #0d2b20 | "Active" badge | StatusBadge |
| `bg/warning-subtle` | amber/50 | #fdf3d4 / #32220c | "Maintenance" badge | StatusBadge |
| `bg/danger-subtle` | red/50 | #feefef / #36171c | "Alert" badge | StatusBadge |
| `fg/primary` | slate/900 | #131b2e / #e7edf5 | titles, values, secondary button | index.css (body), Button, VehicleTable |
| `fg/secondary` | slate/600 | #55647a / #adbcd0 | subtitles, captions, table cells, inactive nav and tabs, icons | most screens and components |
| `fg/accent` | indigo/700 | #4b41db / #bdc9ff | ghost button, current nav, active tab, breadcrumb, avatar | Button, Sidebar, Tab, VehicleDetail |
| `fg/on-accent` | slate/0 | #ffffff / #0b1020 | primary button, selected chip, monogram | Button, FilterChip, Sidebar |
| `fg/on-accent-muted` | indigo/100 | #dce4fe / #2c295f | count on the selected chip | FilterChip |
| `fg/success` | green/600 | #058b62 / #82e5ba | "Active" badge, positive KPI delta | StatusBadge, KpiCard |
| `fg/warning` | amber/500 | #cf700a / #f5c87d | "Maintenance" badge | StatusBadge |
| `fg/danger` | red/600 | #d32b2a / #ffafae | "Alert" badge, negative delta, field error | StatusBadge, KpiCard, TextField |
| `fg/neutral` | slate/700 | #3b495c / #c1cdde | "Out of service" badge | StatusBadge |
| `border/default` | slate/300 | #b3bfcf / #71839e | cards, sidebar, table rows, inputs, buttons, chips, dividers | index.css (card), Button, FilterChip, ListItem, Settings, Sidebar, TextField, VehicleDetail, VehicleTable |
| `border/selected` | indigo/700 | #4b41db / #bdc9ff | active tab underline | Tab |
| `border/focus` | indigo/600 | #5d5eed / #aab8ff | focused field | TextField |
| `border/danger` | red/600 | #d32b2a / #ffafae | invalid field | TextField |

Scopes:

| Group | Scopes |
| --- | --- |
| `bg/*` | frame fill, shape fill |
| `fg/*` | text fill, shape fill (status dots), stroke (icons are stroked vectors) |
| `border/*` | stroke; `border/default` also frame and shape fill, because dividers are 1px fills |

Icons are SVG files with their colour baked in, so in code the tokens only reach text, fills and borders.

### Modes

One mode is enough: the primitives already switch between Light and Dark, and the aliases follow.

A `Semantic / Color` collection with its own Light and Dark modes works only if `Color` stays in Light. With both set to Dark, the two flips can cancel out and the screen looks light again.

## Steps taken

1. **Create the collection in Figma.** Done on 2026-12-08. Existing variables, layers and the empty `Collection` were not touched.
2. **Rebind component and screen layers** from primitive to alias. Done on 2026-12-08: no layer on the Components page or the four screens is bound to a primitive, their renders are pixel-identical and instance overrides did not change. Foundations and AI Exercises were not touched.
3. **Mirror the aliases in `src/styles/tokens.css`** and replace the primitive references in the code. Done on 2026-12-08: 67 references replaced; the build passes and computed colours on the four screens are unchanged in Light and Dark.

## In the code

The aliases sit at the end of `src/styles/tokens.css`. An alias resolves where it is declared, so the block is under both selectors, which keeps a Dark subtree working:

```css
:root,
[data-theme='dark'] {
  --color-bg-default: var(--color-slate-0);
  /* … */
}
```

Write them as `text-[color:var(--color-fg-secondary)]`, `bg-[var(--color-bg-muted)]`, `border-[var(--color-border-default)]`. Primitives appear only in `tokens.css`.

## Contrast gaps in the current design

Light mode only; all of these pass in Dark. These are design decisions, separate from the token change. Badges and KPI deltas don't rely on colour alone (a label or a +/− sign sits next to the dot or arrow), so these gaps are about legibility.

| Where | Today | Ratio | Needed | Possible fix | Ratio after |
| --- | --- | --- | --- | --- | --- |
| "Maintenance" badge text | amber/500 on amber/50 | 3.17 | 4.5 | `fg/warning` to amber/700 | 5.90 |
| "Active" badge text | green/600 on green/50 | 3.93 | 4.5 | `fg/success` to green/700 | 5.41 |
| Positive KPI delta | green/600 on slate/0 | 4.31 | 4.5 | same change | 5.93 |
| Table header labels | slate/600 on slate/200 | 4.26 | 4.5 | header uses `bg/subtle` | 5.07 |
| Input border | slate/300 on slate/0 | 1.86 | 3 | new `border/input` on slate/500 | 3.96 |

Dots and trend icons are SVG files, so they would need a new export to follow the first three changes.

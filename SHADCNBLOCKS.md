# shadcnblocks used in this mock

Installed via `npx shadcn add @shadcnblocks/...` with `SHADCNBLOCKS_API_KEY`, then adapted into Fitpage-specific components. Reference copies live in `_shadcnblocks_reference/` (excluded from the app build).

| Block | How it informed the mock |
|---|---|
| `stats-card1` / `stats-card2` / `stats-card7` | Geckoboard-style KPI cards with sparklines → `components/fitpage/kpi-card.tsx` |
| `data-table12` | Faceted filters, column visibility, row selection patterns → participants table |
| `application-shell1` | Sidebar shell + breadcrumbs layout → `app-sidebar` + `page-frame` |
| `sidebar1` | Grouped sidebar navigation structure |
| `settings-profile1` | Organisation profile form layout |
| `settings-members1` | Team & roles table patterns |
| `dashboard3` | Revenue/KPI dashboard composition for Home / Event overview |
| `dashboard28` | Directory + sheet editor patterns for participants detail drawer |
| `onboarding1` | Multi-step wizard / progress patterns for Create event |

Also used stock shadcn/ui: sidebar, sheet, table, tabs, dialog, switch, progress, empty, command, and related primitives.

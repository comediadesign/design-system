# Comedia design system

One design system for the Comedia suite: Mail (with Outreach), Slides, Patterns and Builder. Its tokens (colours, type, radii, shadows) and its shared components (the shadcn set and the suite's app switcher) live here. Change them here and every app picks them up on its next update.

**Source of truth:** the Figma library **Comedia Suite Design System** ([file](https://www.figma.com/design/5WsKy0WS3ipkyWLLTkfZRG)). This repo turns its variables and styles into code. It holds no design decisions of its own.

## What's in it

| File | What it is |
| --- | --- |
| `tokens/figma.json` | The raw export from Figma: every variable, mode, text style and shadow. |
| `scripts/figma-export.js` | The Figma script that produces that export. |
| `scripts/build.mjs` | Turns the export into `dist/`. |
| `dist/theme.css` | The Tailwind v4 theme: colours, radii, fonts, shadows and text styles. |
| `dist/vars.css` | The same tokens as plain `--cds-*` variables (no Tailwind utilities), for apps with a theme of their own. |
| `dist/tokens.js` | The same values for JavaScript (`tokens`, `cssVar`, `apps`). |
| `dist/tokens.json` | Resolved values for anything else. |

`dist/` is committed, so apps install the package without building it.

## Using it in an app

```bash
npm install "@comedia/design-system@https://codeload.github.com/comediadesign/design-system/tar.gz/refs/tags/v0.2.0"
```

Use the release download (https), not `github:…`: npm records that as a git+ssh address, which Vercel's build can't fetch.

```css
/* app/globals.css: after Tailwind, before the app's own CSS */
@import "tailwindcss";
@import "@comedia/design-system/theme.css";
```

That gives every token as a CSS variable and a Tailwind utility: `bg-panel`, `text-text-mid`, `border-border-subtle`, `rounded-pill`, `shadow-panel`, `text-body-small`, `font-sans`. In inline styles, use `var(--color-panel)`, or `cssVar['color-panel']` from `@comedia/design-system/tokens`.

**Apps with their own theme** (Patterns, whose prototypes have their own `--color-*` palette) import `vars.css` instead and map what their suite chrome needs: `--sc-background: var(--cds-color-panel)`. The `--cds-` prefix means nothing collides with the app's own names.

```css
@import "@comedia/design-system/vars.css";
```

Apps use the **tokens** (`--color-*`, `--radius-*`, `--shadow-*`, `--text-*`, `--font-*`), never the `--palette-*` colours underneath. That's what lets a theme swap the palette without touching components.

## Apps on it

| App | Repo | How |
| --- | --- | --- |
| Mail (and Outreach) | chrisbcn/comedia-email | `theme.css` + `ui.css` in `app/globals.css`; shared components imported directly; `components/suite/AppSwitcher.tsx` wraps the shared switcher |
| Slides | comediadesign/comedia-deck-system | `theme.css` + `ui.css` in `src/app/globals.css`, before Slides' own `@theme` (its deck palette wins on shared names); components and switcher as in Mail |
| Patterns | comediadesign/patterns | `vars.css` imported in `apps/web/app/layout.tsx`, mapped onto the app's own names in `globals.css`; the shared app switcher in its top bar. Workflow updates `apps/web` on `main` |
| Samsung gallery, Builder | comediadesign/concept-prototypes (`suite/shared-ui`, `suite/demo-data`) | `vars.css` + `ui.css` in `packages/suite-ui/src/tokens.css`, mapped onto the suite chrome's names; `suite-ui/src/ui/*` re-export the shared components; its `AppSwitcher` wraps the shared one |

## Shared components

The 20 shadcn components every app uses (`avatar`, `badge`, `button`, `card`, `checkbox`, `dialog`, `dropdown-menu`, `input`, `label`, `popover`, `scroll-area`, `select`, `separator`, `sheet`, `sidebar`, `skeleton`, `table`, `tabs`, `textarea`, `tooltip`), plus the suite's app switcher and page frame (`SuiteFrame`, `PageHeader`: the sidebar-and-header layout Mail's Outreach uses). They ship as TypeScript source, so they are styled by the tokens above and compiled by each app.

```ts
import { Button } from '@comedia/design-system/ui/button';
import { AppSwitcher, suiteApps, PRODUCTION_URLS } from '@comedia/design-system/suite';
import { cn } from '@comedia/design-system/lib/utils';
```

**The floating format toolbar** (`ui/floating-toolbar`, v0.7.0) is the pill
that appears over a text selection in anything editable — Mail's composer,
Slides' edit-in-place. It exports the surface (`FloatingToolbar`,
`ToolbarButton`, `ToolbarDivider`, `FloatingLinkInput`, the icons) and the
when-and-where (`useSelectionToolbar` + `closestEditable`); what the buttons
*do* stays per app, because Mail writes real HTML while Slides folds edits to
its plain-text markup. Unlike the shadcn set it is self-contained — inline
styles over the tokens with resolved fallbacks — so it needs no `ui.css`
entry and works before an app adopts `theme.css`.

**The suite loader** (`ui/loader`, v0.8.0) is the ninja-panda karate loop
(transparent animated WebP in `assets/loader/`) for every loading state.
`useDelayedLoading(loading)` holds the flash guards — nothing shows for loads
under 300 ms, and once shown it stays ≥600 ms — so render `<SuiteLoader>` from
the hook's value, never from the raw flag. `<SuiteLoader size label>` is the
animation (static poster under `prefers-reduced-motion`); `<PandaPull
progress refreshing>` is the mobile pull-to-refresh indicator — since v0.9.0
the panda in front of a brushed rising sun, feet on a brush stroke, kicks
breaking out past the rim — scrubbing the loop with pull distance and playing
it while the refresh is in flight. The app owns the gesture, the component
renders the character. Under reduced motion the scrub still tracks the finger
(it is user-driven) and refreshing becomes a gentle pulse on a still frame. Assets import as
static files, so Next's `transpilePackages` setup covers them.

**Comment threads** (`ui/comments`, v0.10.0) are Slides' comments, lifted so
Patterns' teardowns use the same ones: `ThreadView` (a thread with replies,
resolve, edit and delete on your own, reactions), `NewThreadView`,
`CommentComposer` (Enter sends, `@` mentions), `CommentAvatar`,
`AvatarStack`, `MentionText`, and the pure helpers (`threadsOf`,
`threadNumbers`, `isThreadUnread`, `mentionsIn`, `namesFor`, `personName`,
`timeLabel`). The storage stays in each app: map your rows to `SuiteComment`
and pass `ThreadActions` that call your own server actions; an action you
leave out hides its button. `variant="card"` is Slides' floating card;
`variant="plain"` drops the rules and header row for pages that build
hierarchy from type and space. Pins, panels and sign-in stay per app.

**The suite's paintings** (`art`, v0.11.0) are the 19 public-domain
paintings on the Figma library's Art page, as WebP files in `assets/art/`
(2000–2400px, plus 480px thumbnails, 7.6MB in all). `ARTWORKS` lists each one
with its set (`ART_SETS`: Landscapes; Kandinsky, Klee, Mondrian; Klimt),
title, artist, date and an optional `focus` (CSS background-position); `artSrc`
and `artThumb` give URLs, `artMuseum` and `artLink` the credit. Each is Open
Access (CC0) at its museum: the checks are listed in `art/index.ts`. Mail shows
them behind its glass panel (Settings → Background). The files import as static
assets, so an app's bundler only serves the ones it shows.

```ts
import { ARTWORKS, artSrc, artMuseum } from '@comedia/design-system/art';
```

Each app also needs:

- **Tailwind:** `@import "@comedia/design-system/ui.css";` after the theme, so Tailwind generates the classes these files use.
- **Next.js:** `transpilePackages: ['@comedia/design-system']` in `next.config.ts`. Vite compiles it as is.
- **Peer dependencies:** `react`, `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react` (the apps already have them).

`AppSwitcher` takes the app list and the signed-in email as props: `<AppSwitcher apps={suiteApps(urls)} email={email} current="mail" />`. Each app keeps a small wrapper that supplies its own addresses (from env) and session. `@comedia/design-system/suite/apps` has the list without the component, for server code such as middleware. The icons are built in as data URIs, so no app needs copies in `public/`.

To change a component, edit it here, run `npx tsc --noEmit`, and release. App-specific components stay in the apps.

## Changing the design system

1. Change the variables or styles in the Figma library, and publish the library so the design files get the change too.
2. Export: run `scripts/figma-export.js` against the library. Claude can do this through its Figma connection ("export the design system tokens"), or you can paste the script into a Figma plugin console. Save the result as `tokens/figma.json`.
3. Build: `npm run build`. CI fails a push whose `dist/` doesn't match the export.
4. Release: `scripts/release.sh 0.3.0`. It checks `dist/`, sets the version, commits, tags `v0.3.0`, pushes, and starts every app's update.
5. Each app updates itself (below) and deploys.

## How apps stay current

Each app repo has `.github/workflows/design-system-update.yml` (copied from `templates/`). Every hour, and whenever `release.sh` starts it, it reads the newest `v*` tag here. If the app is behind, the workflow moves its `package.json` and lockfile to that release and pushes, and Vercel deploys. This repo is public, so the workflow needs no tokens; it pushes with the app repo's own built-in permission.

If a release breaks an app's build, Vercel keeps that app's last good deployment live, and the failed build shows in Vercel. Fix forward with a new release.

| App | Workflow updates | Notes |
| --- | --- | --- |
| Mail | `main` | |
| Slides | `main` | |
| Patterns, Builder | `suite/shared-ui`, then merges into `suite/demo-data` | The workflow file lives on `main` (GitHub runs scheduled workflows from the default branch); `main` itself has no suite chrome yet. |

To add an app: install the package, copy the template into its `.github/workflows/`, set the four `env` lines, and add the repo to `APPS` in `scripts/release.sh`.

How a token gets its CSS name: from the variable's **Web code syntax** in Figma (`var(--color-panel)`). Variables without one get a name from their path (`color/badge/client-bg` → `--color-badge-client-bg`). Shadows take theirs from a `code: --shadow-x` line in the style's description. A code syntax that isn't a `var()` (spacing's `calc(var(--spacing) * 4)`, a radius of `2px`) means code writes that value directly, so nothing is emitted: spacing stays Tailwind's 4px scale.

## Per-app themes

Each app can look the same but different, for example with its own accent. To set one up:

1. In Figma, add a mode to the **Color** collection named after the app (`Slides`), and change only the variables that differ.
2. Export and build. Each extra mode becomes a `[data-app="slides"]` block holding just those overrides.
3. The app sets `<html data-app="slides">`.

Every app keeps the same components, spacing and type. Only the overridden tokens change.

## Versions

- **v0.11.0**: `art`, the suite's 19 paintings (the Figma library's Art page) with their titles, artists, dates and museum credits, moved here from Mail so every app can use them.
- **v0.10.0**: `ui/comments`, the comment threads from Slides, with no deck code left in: Slides and Patterns share the surface and keep their own tables and actions.
- **v0.6.0**: the colour cleanup (Figma: Colour cleanup page). 54 primitives become 31: near-identical greys, yellows, blues, off-whites and white steps merged; the greys renumbered in order. Badges follow one rule, a status colour at 15% behind text in that colour, with their own tokens (`--color-badge-<kind>-bg/-fg`); `pink/300` (#FF6BA6) is the reminder text so it passes contrast. Clearer CSS names: `--color-accent-star`, `--color-accent-active`, `--color-danger`, `--color-accent-unread`, `--color-accent-send`, `--color-row-hover`, `--color-row-band`, `--color-text-on-yellow`. The old names still work for this release (`tokens/deprecated.json`) and go in v0.7. Links, the unread dot and "cold" now use the accent blues; surface is the shell; the send button is gold.
- **v0.5.1**: two React lint fixes from Slides: `useIsMobile` reads the media query through `useSyncExternalStore` (no effect, no first-render flash), and the sidebar skeleton's random width is fixed once with `useState`.
- **v0.5.0**: five colours the apps hard-coded are now tokens, added in Figma: `--color-nav-pill` (the desktop nav pill, #D9D9D9 at 5% over the panel), `--color-nav-pill-phone`, `--color-menu` (the switcher's menu and the mark's disc), `--color-account` (the account initial) and `--color-text-warm` (the Comedia mark, email bodies). The app switcher uses them.
- **v0.4.1**: `PageHeader` keeps the title whole; the muted line truncates instead.
- **v0.4.0**: `SuiteFrame` and `PageHeader` in `suite`: the suite's page layout (a shadcn sidebar, then a header with the 16px bold title, count, actions and the app switcher), as Mail's Outreach lays it out. `ui.css` carries Email's table rows (`.cm-rows`).
- **v0.3.1**: "Patterns" in the app switcher is the Patterns product (comediadesign/patterns: comedia-patterns.vercel.app, localhost:3200), not the Samsung concept-prototypes gallery, which is a client project.
- **v0.3.0**: shared components: the 20 shadcn components (`ui/*`), `cn()`, the mobile hook, and the suite's app switcher with its app list and icons (`suite`). `ui.css` for Tailwind.
- **v0.2.1**: release dry run, no changes.
- **v0.2.0**: `vars.css`, the tokens as namespaced `--cds-*` variables for apps with their own theme. `theme.css` is unchanged.
- **v0.1.1**: tokens whose Figma code syntax is a plain value (radius `2px`, `40px`) are no longer emitted, so Tailwind's own `rounded-xs` is untouched.
- **v0.1.0**: the tokens from Comedia Mail, matched one for one with Mail's previous `app/globals.css` theme. Mail is the first app on it.

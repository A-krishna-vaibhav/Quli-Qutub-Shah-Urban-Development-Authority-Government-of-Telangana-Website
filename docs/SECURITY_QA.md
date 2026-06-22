# QQSUDA — security & QA notes (static site)

The site is **fully static**: no backend, no database, no server-side code. That
shapes the security picture.

## Security model
- **No server, no data store** → there is no server attack surface and no private
  data to leak. All published content is public by design.
- **Admin login is a SOFT GATE.** The credentials live in the shipped JavaScript
  (`src/admin/staticAuth.ts`; the password is stored only as a SHA‑256 hash, never
  plaintext). It keeps casual visitors out of the editor but is **not**
  server-enforced — anyone can read the hashed credential in the bundle. This is
  acceptable here because the editor only writes to the visitor's *own* browser
  (localStorage) and the published content is public anyway. Don't reuse a sensitive
  password.
- **Editing is local.** `/admin` edits persist only in that browser; they reach the
  public site only after Export → commit `published.json` → redeploy
  (see [EDITING.md](EDITING.md)). So a stranger "getting into" the admin cannot
  change what other visitors see.
- **CSP** is shipped (baked into `index.html` + recommended as a header) — see
  [DEPLOY.md](DEPLOY.md) §4.

## Images
No upload storage. Photos are files in `src/assets`; the editor's image picker
chooses among them. There's nothing to size/scan server-side.

## Accessibility
The admin and editors are keyboard- and screen-reader-friendly: every control is
labelled, images have alt text, dialogs use `role="dialog"`/`aria-modal` with focus
management, toasts use `aria-live`. (Audited during the editor build.)

## Data layer
Content still flows through a single `ContentRepository` interface
(`src/content/`), now backed by `LocalContentRepository` (localStorage + the
baked-in code defaults). The abstraction means a real backend could be re-introduced
later as a new adapter without touching components. `npm run test:repo` exercises
the interface contract.

# QQSUDA — editing the site content

This is a **static site with no backend or database**. All content (text + photos)
lives in the code, and there are two ways to change it:

1. **The admin UI** at `/admin` — a friendly editor for the text. Edits are saved in
   *your browser*; you then **Export** a file and commit it to publish for everyone.
2. **Editing the files directly** — for photos (and quick text tweaks).

Either way, a change goes live for visitors only after a **rebuild + redeploy**.

---

## A. The admin editor (`/admin`)

1. Open **`/admin`** (or click the discreet **Staff Login** in the footer).
2. Sign in:
   - **Email:** `qqsuda@admin`
   - **Password:** `qqsuad1234`
   > This login is a *soft gate* — the credentials are in the site's code, so it
   > keeps casual visitors out but isn't real security. To change it, see
   > `src/admin/staticAuth.ts` (set a new email + the SHA‑256 of a new password:
   > `printf '%s' 'newpass' | shasum -a 256`).
3. Edit any area (Hero, Stats, Projects, Contact, …). Changes are saved in your
   browser as you go, and you'll see them on the public site **in this browser**.
4. To publish to **everyone**, go to the dashboard's **Publishing** panel →
   **Export content**. This downloads `published.json`.
5. Put that file at **`src/content/published.json`** in the project (replace the
   existing one), then **rebuild & redeploy** (see [DEPLOY.md](DEPLOY.md)).
6. Done — every visitor now sees the new content.

**Import / Revert:** the Publishing panel can also load a previously-exported
`published.json` back into your browser, or revert your local edits to the
currently-published content.

## B. Changing photos

Photos live in **`src/assets/`**. There is no upload storage, so:

- **Replace a photo** (same image, new file): drop the new file into `src/assets`
  using the **same filename**, then rebuild & redeploy. Nothing else to change.
- **Add a new photo**: put the file in `src/assets`. It then appears in the admin's
  image picker (the "Choose image" button) so you can assign it to a project,
  trail, archive plate, etc. Export + redeploy as above to publish.
- In the editor, image fields show **Choose image / Change image**, which pick from
  whatever is in `src/assets`.

## C. Quick text-only edits in code (optional)

If you'd rather not use the admin UI, the seed text is in
**`src/content/seedData.ts`** — edit the strings there, rebuild & redeploy.
(`published.json`, when present, overrides this seed; an empty `{}` means "use the
seed".)

---

### Where things are
| What | Where |
|---|---|
| Login credentials | `src/admin/staticAuth.ts` |
| Default text content | `src/content/seedData.ts` |
| Published overrides (from Export) | `src/content/published.json` |
| Photos | `src/assets/` |
| Map shapes (not editable in UI) | `src/sections/mapData*.ts` |

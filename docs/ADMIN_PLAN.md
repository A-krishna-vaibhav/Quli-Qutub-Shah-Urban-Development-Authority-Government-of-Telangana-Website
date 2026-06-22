QQSUDA Admin — Design & Claude Code Build Brief
Adds a small in-site admin so named QQSUDA staff log in with email/password and edit any content — projects (add/edit/delete), stats, section text, contact details, links, social, partners, photos — with no code. Built on Firebase, behind a swappable data layer so it can be re-pointed at a self-hosted backend if government policy requires.

0. Read first — principles & the deployment reality

Hosting ≠ backend. The static build is served by the government server; the browser talks to Firebase (Auth/Firestore/Storage) over HTTPS. Firebase does not constrain where the site is hosted.
Gov checklist to confirm before go-live: (1) is third-party cloud allowed for content + staff auth, or must all data stay on gov infra; (2) does the gov network allow browser egress to Firebase domains (esp. for admins inside the network); (3) HTTPS + CSP allowlist + SPA fallback routing on the server. If (1) fails → swap the adapter (see §2).
Resilience: the public site keeps the current content baked in as defaults and overrides with published Firestore content. If Firestore is briefly unreachable, the site still renders. Non-negotiable for a government site.
Security first: Firestore/Storage rules enforce public reads only of published content and writes only by authenticated staff. The Firebase web API key in the bundle is an identifier, not a secret — security lives in the rules + Auth.
Keep the non-tech bar: plain-language labels, confirm-before-delete, autosave drafts, explicit Publish, "last edited by/when." No Markdown/JSON exposed to editors.


1. Scope
Editable by staff (via admin): projects/monuments (CRUD, reorder, status, type, images, before/after), the 4 stat figures + labels, hero text, about text, heritage intro, tourist info, properties text, contact (address, phone numbers, email, map), social links, partners, footer text.
NOT editable (stays in code, too technical): the map geometry (SVG zones), layout, design system, motion. Editors can change which project sits in a zone and all its content — just not redraw the map.
Roles: editor (edit + submit/publish content) and admin (everything + manage users). Optional approval workflow: draft → pending → published.

2. Architecture (Firebase default, swappable)
Public site (static, on gov server)
  └─ reads PUBLISHED content via ContentRepository  ──► (defaults baked in, override from store)
Admin (/admin, same app, auth-gated)
  └─ writes via ContentRepository ──► FirebaseContentRepository ──► Firestore + Storage + Auth

ContentRepository (interface)         ← the swap point
  ├─ FirebaseContentRepository (default)
  └─ RestContentRepository (future: Supabase self-host / Directus / Strapi on gov server)

Data layer abstraction is mandatory. All reads/writes go through ContentRepository (getProjects, saveProject, deleteProject, reorderProjects, getSiteContent(section), saveSiteContent, uploadImage, listMedia, getUsers, setUserRole…). Public components and admin both depend on the interface, never on Firebase directly. Pivoting backends = new adapter only.
Firestore region: create the database in asia-south1 (Mumbai) for India residency.
Auth: Email/Password provider only. Admin creates staff accounts (no public sign-up). Password reset enabled. Roles via a users/{uid} doc { email, role, name } (and/or custom claims).


3. Content model (Firestore)
projects/{id}            // each monument/project
  name, slug, neighbourhood, type ('Monument'|'Market'|'Riverfront'|'Infrastructure'|'Stadium'),
  status ('Completed'|'Ongoing'|'Proposed'), zoneId (links to map zone),
  blurb (short), body (long), images: [storagePath], beforeImage?, afterImage?,
  progress?, cost?, funder?, order (int), published (bool),
  updatedAt, updatedBy

siteContent/{section}    // singletons: hero, about, stats, heritageIntro, tourist, properties, contact, footer
  hero:    { eyebrow, headlineTop, headlineAccent, subhead, primaryCta:{label,target}, secondaryCta:{...} }
  stats:   { items: [ {value, label}, x4 ] }
  contact: { address, phones:[..], email, mapEmbedUrl }
  social:  { items: [ {label, url} ] }
  partners:{ items: [ {name, logoPath?} ] }
  about/heritageIntro/...: { eyebrow, heading, body, ... }
  (each) published, updatedAt, updatedBy

users/{uid}              // role mapping
  email, name, role ('editor'|'admin')

media/{id}               // optional index of uploads (Storage holds the files)
  path, url, alt, uploadedBy, uploadedAt
Map geometry (SILHOUETTE, ZONE_GEO) stays in code; projects reference it via zoneId.

4. Security rules (sketch — harden during build)
// Firestore
match /projects/{id} {
  allow read: if resource.data.published == true || isStaff();
  allow write: if isStaff();
}
match /siteContent/{s} {
  allow read: if resource.data.published == true || isStaff();
  allow write: if isStaff();
}
match /users/{uid} {
  allow read: if isStaff();
  allow write: if isAdmin();            // only admins manage roles
}
function isStaff() { return request.auth != null &&
  exists(/databases/$(db)/documents/users/$(request.auth.uid)); }
function isAdmin() { return isStaff() &&
  get(/databases/$(db)/documents/users/$(request.auth.uid)).data.role == 'admin'; }

// Storage: public read; writes only staff; images only; size cap
match /media/{file} {
  allow read: if true;
  allow write: if request.auth != null
    && request.resource.size < 8 * 1024 * 1024
    && request.resource.contentType.matches('image/.*');
}

5. Admin UX (non-tech friendly)

Login (email/password, "forgot password"). No public sign-up.
Dashboard: cards for Projects, Stats, Hero, About, Heritage, Tourist, Properties, Contact, Social, Partners, Footer. Each shows "last edited by/when."
Projects manager: searchable list; Add/Edit/Delete (confirm on delete); drag-to-reorder; status & type dropdowns; image upload with preview + alt text; before/after fields; Save draft / Publish; inline preview.
Section editors: plain forms with field labels and helper text (e.g. character guidance for the hero headline). Stats editor = four value+label pairs.
Contact editor: address, repeatable phone rows, email, map URL.
Media: uploaded images with alt text; reuse across projects.
Users (admin only): invite staff, set role, deactivate.
Behaviour: autosave drafts, explicit Publish, optimistic UI, clear success/error toasts, full keyboard/a11y, mobile-usable.


6. Government deployment notes

Serve over HTTPS; add SPA fallback (all unknown routes → index.html) so /admin resolves.
Set CSP allowlisting Firebase: connect-src for *.googleapis.com *.firebaseio.com *.firebaseapp.com firestore.googleapis.com identitytoolkit.googleapis.com securetoken.googleapis.com, plus Storage; img-src for the Storage/CDN domain.
Firebase web config via build-time env (.env), documented in README.
Confirm admin staff can reach Firebase from inside the gov network.
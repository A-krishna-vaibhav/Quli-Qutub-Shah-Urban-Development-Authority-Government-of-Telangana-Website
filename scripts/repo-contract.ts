// ContentRepository contract test (run: `npm run test:repo`).
//
// Exercises an adapter through the WHOLE ContentRepository interface and asserts
// the behavioural contract — including that every write stamps updatedAt. It runs
// against StubContentRepository here (a backend independent of Firebase and of the
// in-memory/seed modules), which proves two things at once:
//   1. the data layer is genuinely swappable — a brand-new adapter satisfies the
//      same contract the admin + public site depend on; and
//   2. updatedAt is written on every create/update/reorder.
// The same admin UI is separately exercised against this stub in the browser.
import { StubContentRepository } from '../src/content/StubContentRepository';
import { seedProjects, seedSiteContent } from '../src/content/seedData';
import type { Project, User } from '../src/content/types';

let passed = 0;
let failed = 0;
const ok = (label: string, cond: boolean) => {
  if (cond) {
    passed++;
    console.log(`  ✓ ${label}`);
  } else {
    failed++;
    console.error(`  ✗ ${label}`);
  }
};

const isFreshIso = (v: unknown, since: number): boolean =>
  typeof v === 'string' && !Number.isNaN(Date.parse(v)) && Date.parse(v) >= since - 1000;

async function run() {
  const startedAt = Date.now();
  const users: User[] = [{ uid: 'u1', email: 'admin@qqsuda.test', name: 'Admin', role: 'admin' }];
  const repo = new StubContentRepository({
    projects: seedProjects,
    siteContent: seedSiteContent,
    users,
  });

  console.log('ContentRepository contract — StubContentRepository\n');

  // --- projects: read ---
  const list = await repo.listProjects();
  ok('listProjects returns the seed', list.length === seedProjects.length);
  ok('listProjects is sorted by order', list.every((p, i) => i === 0 || list[i - 1].order <= p.order));
  const first = await repo.getProject(list[0].id);
  ok('getProject returns a known project', first?.id === list[0].id);
  ok('getProject(unknown) is null', (await repo.getProject('nope')) === null);

  // --- projects: create stamps updatedAt ---
  const draft: Project = {
    id: 'contract-test', name: 'Contract Test', slug: 'contract-test',
    neighbourhood: 'QA', type: 'Monuments', status: 'Proposed', zoneId: 'charminar',
    blurb: 'x', images: [], order: 99,
  };
  const created = await repo.saveProject(draft);
  ok('saveProject (create) stamps a fresh updatedAt', isFreshIso(created.updatedAt, startedAt));
  ok('saveProject (create) is persisted', (await repo.listProjects()).some((p) => p.id === 'contract-test'));

  // --- projects: update re-stamps updatedAt ---
  await new Promise((r) => setTimeout(r, 5));
  const updated = await repo.saveProject({ ...created, blurb: 'edited' });
  ok('saveProject (update) re-stamps updatedAt', isFreshIso(updated.updatedAt, startedAt) && updated.updatedAt !== created.updatedAt);

  // --- projects: reorder stamps updatedAt ---
  const ids = (await repo.listProjects()).map((p) => p.id).reverse();
  await repo.reorderProjects(ids);
  const reordered = await repo.listProjects();
  ok('reorderProjects applies the new order', reordered[0].id === ids[0]);
  ok('reorderProjects stamps updatedAt on moved items', reordered.every((p) => isFreshIso(p.updatedAt, startedAt)));

  // --- projects: delete ---
  await repo.deleteProject('contract-test');
  ok('deleteProject removes the project', !(await repo.listProjects()).some((p) => p.id === 'contract-test'));

  // --- siteContent: round-trip + updatedAt ---
  const hero = await repo.getSiteContent('hero');
  ok('getSiteContent returns a section', typeof hero.eyebrow === 'string');
  await repo.saveSiteContent('hero', { ...hero, eyebrow: 'QA EDIT' });
  const hero2 = await repo.getSiteContent('hero');
  ok('saveSiteContent persists the change', hero2.eyebrow === 'QA EDIT');
  ok('saveSiteContent stamps updatedAt', isFreshIso(hero2.updatedAt, startedAt));

  // --- media ---
  const file = new File([new Uint8Array([1, 2, 3])], 'photo.png', { type: 'image/png' });
  const item = await repo.uploadMedia(file, { alt: 'a test photo' });
  ok('uploadMedia returns a url + uploadedAt', !!item.url && isFreshIso(item.uploadedAt, startedAt));
  ok('listMedia includes the upload', (await repo.listMedia()).some((m) => m.id === item.id));

  // --- users ---
  const changed = await repo.setUserRole('u1', 'editor');
  ok('setUserRole updates the role', changed.role === 'editor');

  // --- proof the stub actually served every call ---
  ok('the stub recorded all operations', repo.calls.length >= 14);

  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed) process.exit(1);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

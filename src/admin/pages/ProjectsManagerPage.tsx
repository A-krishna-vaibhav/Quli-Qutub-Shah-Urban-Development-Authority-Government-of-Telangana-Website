// Projects manager (docs/ADMIN_PLAN.md §5): searchable list, add/edit/delete with
// confirm, and drag- OR keyboard-reorder that persists via the repository.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  GripVertical,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';

import type { Project } from '../../content';
import { useAdminRepo } from '../AdminRepoContext';
import { useToast } from '../ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';
import styles from '../admin.module.css';

export default function ProjectsManagerPage() {
  const { repo, demo } = useAdminRepo();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [projects, setProjects] = useState<Project[] | null>(null);
  const [query, setQuery] = useState('');
  const [pendingDelete, setPendingDelete] = useState<Project | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      setProjects(await repo.listProjects());
    } catch {
      setProjects([]);
      toast('Could not load projects.', 'error');
    }
  }, [repo, toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    if (!projects) return [];
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) =>
      [p.name, p.neighbourhood, p.type, p.status].join(' ').toLowerCase().includes(q),
    );
  }, [projects, query]);

  // Reorder only makes sense on the full, unfiltered list.
  const canReorder = query.trim() === '' && !!projects;

  const persistOrder = async (next: Project[]) => {
    setProjects(next);
    try {
      await repo.reorderProjects(next.map((p) => p.id));
      toast('Order saved.', 'success');
    } catch {
      toast('Could not save the new order.', 'error');
      void load();
    }
  };

  const move = (from: number, to: number) => {
    if (!projects || to < 0 || to >= projects.length) return;
    const next = projects.slice();
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    void persistOrder(next);
  };

  const onDragEnter = (i: number) => {
    if (dragIndex === null || dragIndex === i || !projects) return;
    const next = projects.slice();
    const [item] = next.splice(dragIndex, 1);
    next.splice(i, 0, item);
    setProjects(next);
    setDragIndex(i);
  };

  const onDrop = () => {
    if (projects && dragIndex !== null) void persistOrder(projects);
    setDragIndex(null);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const { id } = pendingDelete;
    setPendingDelete(null);
    try {
      await repo.deleteProject(id);
      setProjects((list) => (list ? list.filter((p) => p.id !== id) : list));
      toast('Project deleted.', 'success');
    } catch {
      toast('Could not delete the project.', 'error');
    }
  };

  return (
    <>
      <main className={styles.page}>
        <div className={styles.pageHead}>
          <div>
            <Link className={styles.backLink} to="/">
              ← Dashboard
            </Link>
            <h1 className={styles.h1}>Projects</h1>
            {demo && (
              <span className={styles.demoBadge}>Demo mode — changes stay in this tab</span>
            )}
          </div>
          <Link className={styles.primaryBtn} to="new">
            <Plus size={16} aria-hidden="true" /> Add project
          </Link>
        </div>

        <label className={styles.searchField}>
          <span className={styles.label}>Search projects</span>
          <input
            className={styles.input}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, district, type or status"
          />
        </label>

        {!projects ? (
          <p className={styles.muted} role="status">
            Loading projects…
          </p>
        ) : filtered.length === 0 ? (
          <p className={styles.muted}>
            {query ? 'No projects match your search.' : 'No projects yet — add the first one.'}
          </p>
        ) : (
          <>
            {canReorder && (
              <p className={styles.help}>
                Drag the handle, or use the ↑/↓ buttons, to reorder. Order is saved
                automatically.
              </p>
            )}
            <ul className={styles.rows}>
              {filtered.map((project, i) => (
                <li
                  key={project.id}
                  className={styles.row}
                  draggable={canReorder}
                  onDragStart={canReorder ? () => setDragIndex(i) : undefined}
                  onDragEnter={canReorder ? () => onDragEnter(i) : undefined}
                  onDragOver={canReorder ? (e) => e.preventDefault() : undefined}
                  onDragEnd={canReorder ? onDrop : undefined}
                  onDrop={canReorder ? onDrop : undefined}
                  aria-grabbed={canReorder ? dragIndex === i : undefined}
                >
                  {canReorder && (
                    <span className={styles.rowGrip} aria-hidden="true" title="Drag to reorder">
                      <GripVertical size={16} />
                    </span>
                  )}
                  <div className={styles.rowMain}>
                    <span className={styles.rowName}>{project.name || 'Untitled project'}</span>
                    <span className={styles.rowMeta}>
                      {project.neighbourhood} · {project.type} · {project.status}
                    </span>
                  </div>

                  {canReorder && (
                    <span className={styles.rowReorder}>
                      <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => move(i, i - 1)}
                        disabled={i === 0}
                        aria-label={`Move ${project.name} up`}
                      >
                        <ChevronUp size={16} />
                      </button>
                      <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => move(i, i + 1)}
                        disabled={i === filtered.length - 1}
                        aria-label={`Move ${project.name} down`}
                      >
                        <ChevronDown size={16} />
                      </button>
                    </span>
                  )}

                  <span className={styles.rowActions}>
                    <button
                      type="button"
                      className={styles.iconBtn}
                      onClick={() => navigate(project.id)}
                      aria-label={`Edit ${project.name}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className={styles.iconBtnDanger}
                      onClick={() => setPendingDelete(project)}
                      aria-label={`Delete ${project.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>

      {pendingDelete && (
        <ConfirmDialog
          title="Delete this project?"
          message={`“${pendingDelete.name || 'Untitled project'}” will be removed from the public site. This can’t be undone.`}
          confirmLabel="Delete project"
          onConfirm={() => void confirmDelete()}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </>
  );
}

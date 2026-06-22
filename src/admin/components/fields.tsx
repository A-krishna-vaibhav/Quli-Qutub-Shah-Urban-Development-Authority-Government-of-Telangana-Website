// Reusable form primitives for the section editors. Plain, labelled controls
// with helper text and optional character guidance, plus repeatable rows for
// lists (phone numbers, links, stats, venues…). Kept declarative so each editor
// reads like the content it edits.
import { cloneElement, isValidElement, useId } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { ChevronDown, ChevronUp, Plus, X } from 'lucide-react';

import type { Cta, EmphTitle } from '../../content';
import styles from '../admin.module.css';

/* --------------------------------------------------------------------- Field */

export function Field({
  label,
  htmlFor,
  hint,
  required,
  error,
  count,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  required?: boolean;
  error?: string;
  count?: { value: number; max: number };
  children: ReactNode;
}) {
  // Associate the label with its control even when the caller passes a bare input
  // (no htmlFor / id): generate an id and attach it to the single child. This keeps
  // every field labelled for assistive tech without per-field boilerplate.
  const autoId = useId();
  const childId = isValidElement(children)
    ? (children.props as { id?: string }).id
    : undefined;
  const controlId = htmlFor ?? childId ?? autoId;
  const control =
    !htmlFor && !childId && isValidElement(children)
      ? cloneElement(children as ReactElement, { id: controlId })
      : children;
  const over = count ? count.value > count.max : false;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={controlId}>
        {label}
        {required && <abbr title="required"> *</abbr>}
      </label>
      {control}
      {(hint || count) && (
        <div className={styles.fieldFoot}>
          {hint ? <span className={styles.help}>{hint}</span> : <span />}
          {count && (
            <span
              className={over ? `${styles.charCount} ${styles.charCountOver}` : styles.charCount}
              aria-live="polite"
            >
              {count.value}/{count.max}
            </span>
          )}
        </div>
      )}
      {error && (
        <span className={styles.fieldError} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- TextField */

export function TextField({
  label,
  value,
  onChange,
  hint,
  required,
  max,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  required?: boolean;
  max?: number;
  placeholder?: string;
  type?: string;
}) {
  const id = useId();
  return (
    <Field
      label={label}
      htmlFor={id}
      hint={hint}
      required={required}
      count={max ? { value: value.length, max } : undefined}
    >
      <input
        id={id}
        className={styles.input}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  hint,
  required,
  max,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  required?: boolean;
  max?: number;
  rows?: number;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <Field
      label={label}
      htmlFor={id}
      hint={hint}
      required={required}
      count={max ? { value: value.length, max } : undefined}
    >
      <textarea
        id={id}
        className={styles.input}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

/* ------------------------------------------------------------ EmphTitleField */
// A heading shown as `{pre}<em>{em}</em>{post}` — the middle phrase is styled
// in the accent. Three inputs plus a live preview of the result.

export function EmphTitleField({
  label,
  value,
  onChange,
  hint = 'The middle phrase is shown emphasised, in the accent style.',
}: {
  label: string;
  value: EmphTitle;
  onChange: (v: EmphTitle) => void;
  hint?: string;
}) {
  const base = useId();
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{label}</legend>
      <p className={styles.help}>{hint}</p>
      <div className={styles.inlineThree}>
        <Field label="Before" htmlFor={`${base}-pre`}>
          <input
            id={`${base}-pre`}
            className={styles.input}
            value={value.pre}
            onChange={(e) => onChange({ ...value, pre: e.target.value })}
          />
        </Field>
        <Field label="Emphasised" htmlFor={`${base}-em`}>
          <input
            id={`${base}-em`}
            className={styles.input}
            value={value.em}
            onChange={(e) => onChange({ ...value, em: e.target.value })}
          />
        </Field>
        <Field label="After" htmlFor={`${base}-post`}>
          <input
            id={`${base}-post`}
            className={styles.input}
            value={value.post}
            onChange={(e) => onChange({ ...value, post: e.target.value })}
          />
        </Field>
      </div>
      <p className={styles.emphPreview} aria-hidden="true">
        {value.pre}
        <em>{value.em}</em>
        {value.post}
      </p>
    </fieldset>
  );
}

/* ------------------------------------------------------------------ CtaField */

const TARGET_SUGGESTIONS = ['about', 'heritage', 'projects', 'tourist', 'properties', 'contact'];

export function CtaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Cta;
  onChange: (v: Cta) => void;
}) {
  const base = useId();
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.fieldRow2}>
        <Field label="Button text" htmlFor={`${base}-label`} count={{ value: value.label.length, max: 28 }}>
          <input
            id={`${base}-label`}
            className={styles.input}
            value={value.label}
            onChange={(e) => onChange({ ...value, label: e.target.value })}
          />
        </Field>
        <Field
          label="Scrolls to section"
          htmlFor={`${base}-target`}
          hint="The section this button jumps to."
        >
          <input
            id={`${base}-target`}
            className={styles.input}
            list={`${base}-targets`}
            value={value.target}
            onChange={(e) => onChange({ ...value, target: e.target.value })}
          />
          <datalist id={`${base}-targets`}>
            {TARGET_SUGGESTIONS.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </Field>
      </div>
    </fieldset>
  );
}

/* ---------------------------------------------------------- row action group */

function RowActions({
  index,
  count,
  onMove,
  onRemove,
  removeLabel,
  canRemove = true,
  reorder = true,
}: {
  index: number;
  count: number;
  onMove?: (from: number, to: number) => void;
  onRemove: () => void;
  removeLabel: string;
  canRemove?: boolean;
  reorder?: boolean;
}) {
  return (
    <div className={styles.repeatActions}>
      {reorder && onMove && (
        <>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => onMove(index, index - 1)}
            disabled={index === 0}
            aria-label="Move up"
          >
            <ChevronUp size={16} />
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => onMove(index, index + 1)}
            disabled={index === count - 1}
            aria-label="Move down"
          >
            <ChevronDown size={16} />
          </button>
        </>
      )}
      <button
        type="button"
        className={styles.iconBtnDanger}
        onClick={onRemove}
        disabled={!canRemove}
        aria-label={removeLabel}
      >
        <X size={16} />
      </button>
    </div>
  );
}

/* ----------------------------------------------------------- StringListField */
// Repeatable single- or multi-line text rows (phone numbers, address lines,
// paragraphs, amenities…).

export function StringListField({
  label,
  hint,
  values,
  onChange,
  multiline = false,
  addLabel = 'Add',
  placeholder,
  itemNoun = 'item',
  min = 0,
}: {
  label: string;
  hint?: string;
  values: string[];
  onChange: (v: string[]) => void;
  multiline?: boolean;
  addLabel?: string;
  placeholder?: string;
  itemNoun?: string;
  min?: number;
}) {
  const update = (i: number, v: string) => onChange(values.map((x, j) => (j === i ? v : x)));
  const remove = (i: number) => onChange(values.filter((_, j) => j !== i));
  const move = (from: number, to: number) => {
    if (to < 0 || to >= values.length) return;
    const next = values.slice();
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };
  const add = () => onChange([...values, '']);

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{label}</legend>
      {hint && <p className={styles.help}>{hint}</p>}
      {values.length > 0 && (
        <ul className={styles.repeatList}>
          {values.map((v, i) => (
            <li key={i} className={styles.repeatRow}>
              {multiline ? (
                <textarea
                  className={styles.input}
                  rows={2}
                  value={v}
                  placeholder={placeholder}
                  aria-label={`${label} — ${itemNoun} ${i + 1}`}
                  onChange={(e) => update(i, e.target.value)}
                />
              ) : (
                <input
                  className={styles.input}
                  value={v}
                  placeholder={placeholder}
                  aria-label={`${label} — ${itemNoun} ${i + 1}`}
                  onChange={(e) => update(i, e.target.value)}
                />
              )}
              <RowActions
                index={i}
                count={values.length}
                onMove={move}
                onRemove={() => remove(i)}
                removeLabel={`Remove ${itemNoun} ${i + 1}`}
                canRemove={values.length > min}
              />
            </li>
          ))}
        </ul>
      )}
      <button type="button" className={styles.secondaryBtn} onClick={add}>
        <Plus size={14} aria-hidden="true" /> {addLabel}
      </button>
    </fieldset>
  );
}

/* --------------------------------------------------------- RepeatableField<T> */
// Repeatable rows of a structured item (links, stats, venues, partners…). The
// caller renders each item's fields via `renderItem`, receiving an updater that
// shallow-merges a patch into that item.

export function RepeatableField<T extends object>({
  label,
  hint,
  items,
  onChange,
  makeEmpty,
  renderItem,
  itemTitle,
  addLabel = 'Add',
  reorder = true,
  min = 0,
  max,
}: {
  label: string;
  hint?: string;
  items: T[];
  onChange: (v: T[]) => void;
  makeEmpty: () => T;
  renderItem: (item: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
  itemTitle?: (item: T, index: number) => string;
  addLabel?: string;
  reorder?: boolean;
  min?: number;
  max?: number;
}) {
  const setItem = (i: number, v: T) => onChange(items.map((x, j) => (j === i ? v : x)));
  const update = (i: number) => (patch: Partial<T>) =>
    setItem(i, { ...items[i], ...patch } as T);
  const remove = (i: number) => onChange(items.filter((_, j) => j !== i));
  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = items.slice();
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };
  const add = () => onChange([...items, makeEmpty()]);

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{label}</legend>
      {hint && <p className={styles.help}>{hint}</p>}
      {items.length > 0 && (
        <ul className={styles.repeatList}>
          {items.map((item, i) => (
            <li key={i} className={styles.repeatItem}>
              <div className={styles.repeatItemHead}>
                <span className={styles.repeatItemTitle}>
                  {itemTitle?.(item, i) ?? `${label} ${i + 1}`}
                </span>
                <RowActions
                  index={i}
                  count={items.length}
                  onMove={reorder ? move : undefined}
                  onRemove={() => remove(i)}
                  removeLabel={`Remove ${itemTitle?.(item, i) ?? `item ${i + 1}`}`}
                  canRemove={items.length > min}
                  reorder={reorder}
                />
              </div>
              <div className={styles.repeatItemBody}>{renderItem(item, update(i), i)}</div>
            </li>
          ))}
        </ul>
      )}
      {(max === undefined || items.length < max) && (
        <button type="button" className={styles.secondaryBtn} onClick={add}>
          <Plus size={14} aria-hidden="true" /> {addLabel}
        </button>
      )}
    </fieldset>
  );
}

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Edit3, Loader2, Plus, Trash2, X } from 'lucide-react';

function normalizeToFormValue(field, value) {
  if (field.type === 'tags') {
    return Array.isArray(value) ? value.join(', ') : value || '';
  }
  if (field.type === 'lines') {
    return Array.isArray(value) ? value.join('\n') : value || '';
  }
  if (field.type === 'checkbox') {
    return Boolean(value);
  }
  if (field.type === 'number') {
    return value ?? field.defaultValue ?? 0;
  }
  return value ?? field.defaultValue ?? '';
}

function parseFormPayload(fields, formState) {
  const payload = {};
  for (const field of fields) {
    const raw = formState[field.name];
    if (field.type === 'tags') {
      payload[field.name] = String(raw || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (field.type === 'lines') {
      payload[field.name] = String(raw || '')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (field.type === 'number') {
      payload[field.name] = Number(raw) || 0;
    } else if (field.type === 'checkbox') {
      payload[field.name] = Boolean(raw);
    } else {
      payload[field.name] = typeof raw === 'string' ? raw.trim() : raw;
    }
  }
  return payload;
}

export default function ResourceCrudTab({
  title,
  subtitle,
  singularName,
  items = [],
  fields = [],
  api,
  onRefresh,
  renderItem,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formState, setFormState] = useState({});
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const openCreateModal = () => {
    const initial = {};
    for (const f of fields) {
      initial[f.name] = normalizeToFormValue(f, f.defaultValue);
    }
    setEditingItem(null);
    setFormState(initial);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    const initial = {};
    for (const f of fields) {
      initial[f.name] = normalizeToFormValue(f, item[f.name]);
    }
    setEditingItem(item);
    setFormState(initial);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = parseFormPayload(fields, formState);
      if (editingItem) {
        await api.update(editingItem._id, payload);
        toast.success(`${singularName} updated successfully`);
      } else {
        await api.create(payload);
        toast.success(`${singularName} added successfully`);
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      toast.error(err.message || `Failed to save ${singularName.toLowerCase()}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete this ${singularName.toLowerCase()}?`)) return;
    setDeletingId(id);
    try {
      await api.remove(id);
      toast.success(`${singularName} deleted`);
      await onRefresh();
    } catch (err) {
      toast.error(err.message || `Failed to delete ${singularName.toLowerCase()}`);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Add {singularName}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No {title.toLowerCase()} added yet. Click &ldquo;Add {singularName}&rdquo; to create one.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-5"
            >
              <div>{renderItem(item)}</div>
              <div className="flex items-center justify-end gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  disabled={deletingId === item._id}
                  onClick={() => handleDelete(item._id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-400"
                >
                  {deletingId === item._id ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {editingItem ? `Edit ${singularName}` : `Add ${singularName}`}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {fields.map((field) => (
                <div key={field.name}>
                  {field.type === 'checkbox' ? (
                    <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={Boolean(formState[field.name])}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, [field.name]: e.target.checked }))
                        }
                        className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      {field.label}
                    </label>
                  ) : (
                    <>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        {field.label}
                        {field.required && <span className="ml-1 text-rose-500">*</span>}
                      </label>
                      {field.type === 'textarea' || field.type === 'lines' ? (
                        <textarea
                          rows={field.rows || 3}
                          required={field.required}
                          placeholder={field.placeholder || ''}
                          value={formState[field.name] ?? ''}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, [field.name]: e.target.value }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                        />
                      ) : field.type === 'select' ? (
                        <select
                          required={field.required}
                          value={formState[field.name] ?? ''}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, [field.name]: e.target.value }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                        >
                          {field.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type || 'text'}
                          required={field.required}
                          min={field.min}
                          max={field.max}
                          placeholder={field.placeholder || ''}
                          value={formState[field.name] ?? ''}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, [field.name]: e.target.value }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                        />
                      )}
                    </>
                  )}
                </div>
              ))}

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingItem ? 'Save Changes' : `Create ${singularName}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

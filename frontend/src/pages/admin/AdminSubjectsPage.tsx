import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Edit3, Plus, RefreshCw, Save, Trash2, X } from 'lucide-react';
import api from '../../services/api';

interface Subject {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
}

interface Level {
  id: string;
  name: string;
  code: string;
  subjectId: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  levelId: string | null;
  subjectId: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

interface SubjectFormState {
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
}

interface LevelFormState {
  name: string;
  code: string;
}

interface CategoryFormState {
  name: string;
  slug: string;
  levelId: string;
}

const emptySubjectForm: SubjectFormState = {
  name: '',
  slug: '',
  description: '',
  isActive: true,
};

const emptyLevelForm: LevelFormState = {
  name: '',
  code: '',
};

const emptyCategoryForm: CategoryFormState = {
  name: '',
  slug: '',
  levelId: '',
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return 'Request failed';
}

export function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [subjectForm, setSubjectForm] = useState<SubjectFormState>(emptySubjectForm);
  const [levelForm, setLevelForm] = useState<LevelFormState>(emptyLevelForm);
  const [categoryForm, setCategoryForm] = useState<CategoryFormState>(emptyCategoryForm);
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [editingLevelId, setEditingLevelId] = useState<string | null>(null);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const selectedSubject = useMemo(
    () => subjects.find((subject) => subject.id === selectedSubjectId) ?? null,
    [selectedSubjectId, subjects],
  );

  const loadSubjects = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await api.get<ApiResponse<Subject[]>>('/admin/subjects');
      setSubjects(response.data.data);
      setSelectedSubjectId((current) => current || response.data.data[0]?.id || '');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  const loadSubjectDetails = async (subjectId: string) => {
    if (!subjectId) {
      setLevels([]);
      setCategories([]);
      return;
    }

    setError('');
    try {
      const [levelsResponse, categoriesResponse] = await Promise.all([
        api.get<ApiResponse<Level[]>>(`/admin/subjects/${subjectId}/levels`),
        api.get<ApiResponse<Category[]>>(`/admin/subjects/${subjectId}/categories`),
      ]);
      setLevels(levelsResponse.data.data);
      setCategories(categoriesResponse.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  useEffect(() => {
    void loadSubjects();
  }, []);

  useEffect(() => {
    void loadSubjectDetails(selectedSubjectId);
  }, [selectedSubjectId]);

  const resetSubjectForm = () => {
    setSubjectForm(emptySubjectForm);
    setEditingSubjectId(null);
  };

  const resetLevelForm = () => {
    setLevelForm(emptyLevelForm);
    setEditingLevelId(null);
  };

  const resetCategoryForm = () => {
    setCategoryForm(emptyCategoryForm);
    setEditingCategoryId(null);
  };

  const saveSubject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    try {
      const payload = {
        name: subjectForm.name,
        slug: subjectForm.slug || slugify(subjectForm.name),
        description: subjectForm.description || undefined,
        isActive: subjectForm.isActive,
      };

      if (editingSubjectId) {
        await api.put(`/admin/subjects/${editingSubjectId}`, payload);
        setMessage('Subject updated');
      } else {
        await api.post('/admin/subjects', payload);
        setMessage('Subject created');
      }

      resetSubjectForm();
      await loadSubjects();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const editSubject = (subject: Subject) => {
    setEditingSubjectId(subject.id);
    setSubjectForm({
      name: subject.name,
      slug: subject.slug,
      description: subject.description ?? '',
      isActive: subject.isActive,
    });
  };

  const deleteSubject = async (subjectId: string) => {
    setSaving(true);
    setError('');
    setMessage('');

    try {
      await api.delete(`/admin/subjects/${subjectId}`);
      setMessage('Subject deleted');
      if (selectedSubjectId === subjectId) {
        setSelectedSubjectId('');
      }
      await loadSubjects();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const saveLevel = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSubjectId) return;

    setSaving(true);
    setError('');
    setMessage('');

    try {
      if (editingLevelId) {
        await api.put(`/admin/levels/${editingLevelId}`, levelForm);
        setMessage('Level updated');
      } else {
        await api.post(`/admin/subjects/${selectedSubjectId}/levels`, levelForm);
        setMessage('Level created');
      }

      resetLevelForm();
      await loadSubjectDetails(selectedSubjectId);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const editLevel = (level: Level) => {
    setEditingLevelId(level.id);
    setLevelForm({ name: level.name, code: level.code });
  };

  const deleteLevel = async (levelId: string) => {
    if (!selectedSubjectId) return;

    setSaving(true);
    setError('');
    setMessage('');

    try {
      await api.delete(`/admin/levels/${levelId}`);
      setMessage('Level deleted');
      await loadSubjectDetails(selectedSubjectId);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const saveCategory = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSubjectId) return;

    setSaving(true);
    setError('');
    setMessage('');

    try {
      const payload = {
        name: categoryForm.name,
        slug: categoryForm.slug || slugify(categoryForm.name),
        levelId: categoryForm.levelId || undefined,
      };

      if (editingCategoryId) {
        await api.put(`/admin/categories/${editingCategoryId}`, {
          ...payload,
          levelId: categoryForm.levelId || null,
        });
        setMessage('Category updated');
      } else {
        await api.post(`/admin/subjects/${selectedSubjectId}/categories`, payload);
        setMessage('Category created');
      }

      resetCategoryForm();
      await loadSubjectDetails(selectedSubjectId);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const editCategory = (category: Category) => {
    setEditingCategoryId(category.id);
    setCategoryForm({
      name: category.name,
      slug: category.slug,
      levelId: category.levelId ?? '',
    });
  };

  const deleteCategory = async (categoryId: string) => {
    if (!selectedSubjectId) return;

    setSaving(true);
    setError('');
    setMessage('');

    try {
      await api.delete(`/admin/categories/${categoryId}`);
      setMessage('Category deleted');
      await loadSubjectDetails(selectedSubjectId);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300">
              <ArrowLeft className="h-4 w-4" />
              Admin
            </Link>
            <h1 className="mt-3 text-3xl font-semibold">Subjects</h1>
          </div>
          <button
            type="button"
            title="Refresh"
            onClick={() => void loadSubjects()}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-medium text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </header>

        {(message || error) && (
          <div
            className={`mt-5 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm ${
              error ? 'border-red-400/30 bg-red-500/10 text-red-200' : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
            }`}
          >
            {error ? <X className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
            {error || message}
          </div>
        )}

        <div className="mt-6 grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <section className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Subject List</h2>
              <span className="text-sm text-slate-400">{subjects.length}</span>
            </div>

            <form onSubmit={saveSubject} className="mt-4 space-y-3 border-t border-white/10 pt-4">
              <input
                className="h-11 w-full rounded-lg border border-white/10 bg-slate-900 px-3 text-sm outline-none focus:border-cyan-400"
                placeholder="Name"
                value={subjectForm.name}
                onChange={(event) =>
                  setSubjectForm((current) => ({
                    ...current,
                    name: event.target.value,
                    slug: current.slug || slugify(event.target.value),
                  }))
                }
              />
              <input
                className="h-11 w-full rounded-lg border border-white/10 bg-slate-900 px-3 text-sm outline-none focus:border-cyan-400"
                placeholder="Slug"
                value={subjectForm.slug}
                onChange={(event) => setSubjectForm((current) => ({ ...current, slug: slugify(event.target.value) }))}
              />
              <textarea
                className="min-h-24 w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-3 text-sm outline-none focus:border-cyan-400"
                placeholder="Description"
                value={subjectForm.description}
                onChange={(event) => setSubjectForm((current) => ({ ...current, description: event.target.value }))}
              />
              <label className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-300">
                Active
                <input
                  type="checkbox"
                  checked={subjectForm.isActive}
                  onChange={(event) => setSubjectForm((current) => ({ ...current, isActive: event.target.checked }))}
                  className="h-4 w-4 accent-cyan-400"
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {editingSubjectId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {editingSubjectId ? 'Save' : 'Create'}
                </button>
                {editingSubjectId && (
                  <button
                    type="button"
                    title="Cancel"
                    onClick={resetSubjectForm}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 hover:border-slate-400"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>

            <div className="mt-5 space-y-2">
              {loading ? (
                <p className="rounded-lg border border-white/10 px-3 py-4 text-sm text-slate-400">Loading...</p>
              ) : subjects.length ? (
                subjects.map((subject) => (
                  <button
                    type="button"
                    key={subject.id}
                    onClick={() => setSelectedSubjectId(subject.id)}
                    className={`w-full rounded-lg border px-3 py-3 text-left transition ${
                      selectedSubjectId === subject.id
                        ? 'border-cyan-400/70 bg-cyan-400/10'
                        : 'border-white/10 bg-slate-900/70 hover:border-white/30'
                    }`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span>
                        <span className="block font-medium">{subject.name}</span>
                        <span className="mt-1 block text-xs text-slate-400">{subject.slug}</span>
                      </span>
                      <span className={`rounded px-2 py-1 text-xs ${subject.isActive ? 'bg-emerald-400/10 text-emerald-200' : 'bg-slate-500/20 text-slate-300'}`}>
                        {subject.isActive ? 'Active' : 'Off'}
                      </span>
                    </span>
                  </button>
                ))
              ) : (
                <p className="rounded-lg border border-white/10 px-3 py-4 text-sm text-slate-400">No subjects</p>
              )}
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm text-slate-400">Selected subject</p>
                  <h2 className="mt-1 text-2xl font-semibold">{selectedSubject?.name ?? 'None'}</h2>
                  {selectedSubject && <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{selectedSubject.description || selectedSubject.slug}</p>}
                </div>
                {selectedSubject && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      title="Edit subject"
                      onClick={() => editSubject(selectedSubject)}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 text-sm hover:border-cyan-400"
                    >
                      <Edit3 className="h-4 w-4" />
                      Edit
                    </button>
                    <button
                      type="button"
                      title="Delete subject"
                      onClick={() => void deleteSubject(selectedSubject.id)}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-red-400/30 px-3 text-sm text-red-200 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Levels</h2>
                  <span className="text-sm text-slate-400">{levels.length}</span>
                </div>
                <form onSubmit={saveLevel} className="mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-[1fr_120px_auto]">
                  <input
                    className="h-10 rounded-lg border border-white/10 bg-slate-900 px-3 text-sm outline-none focus:border-cyan-400"
                    placeholder="Name"
                    value={levelForm.name}
                    onChange={(event) => setLevelForm((current) => ({ ...current, name: event.target.value }))}
                    disabled={!selectedSubject}
                  />
                  <input
                    className="h-10 rounded-lg border border-white/10 bg-slate-900 px-3 text-sm outline-none focus:border-cyan-400"
                    placeholder="Code"
                    value={levelForm.code}
                    onChange={(event) => setLevelForm((current) => ({ ...current, code: event.target.value }))}
                    disabled={!selectedSubject}
                  />
                  <button
                    type="submit"
                    title={editingLevelId ? 'Save level' : 'Create level'}
                    disabled={saving || !selectedSubject}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {editingLevelId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {editingLevelId ? 'Save' : 'Add'}
                  </button>
                </form>
                {editingLevelId && (
                  <button type="button" onClick={resetLevelForm} className="mt-2 text-sm text-slate-400 hover:text-cyan-300">
                    Cancel level edit
                  </button>
                )}
                <div className="mt-4 divide-y divide-white/10 rounded-lg border border-white/10">
                  {levels.length ? (
                    levels.map((level) => (
                      <div key={level.id} className="flex items-center justify-between gap-3 px-3 py-3">
                        <div>
                          <p className="font-medium">{level.name}</p>
                          <p className="text-xs text-slate-400">{level.code}</p>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" title="Edit level" onClick={() => editLevel(level)} className="rounded p-2 text-slate-300 hover:bg-white/10">
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button type="button" title="Delete level" onClick={() => void deleteLevel(level.id)} className="rounded p-2 text-red-200 hover:bg-red-500/10">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="px-3 py-4 text-sm text-slate-400">No levels</p>
                  )}
                </div>
              </section>

              <section className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Categories</h2>
                  <span className="text-sm text-slate-400">{categories.length}</span>
                </div>
                <form onSubmit={saveCategory} className="mt-4 space-y-3 border-t border-white/10 pt-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      className="h-10 rounded-lg border border-white/10 bg-slate-900 px-3 text-sm outline-none focus:border-cyan-400"
                      placeholder="Name"
                      value={categoryForm.name}
                      onChange={(event) =>
                        setCategoryForm((current) => ({
                          ...current,
                          name: event.target.value,
                          slug: current.slug || slugify(event.target.value),
                        }))
                      }
                      disabled={!selectedSubject}
                    />
                    <input
                      className="h-10 rounded-lg border border-white/10 bg-slate-900 px-3 text-sm outline-none focus:border-cyan-400"
                      placeholder="Slug"
                      value={categoryForm.slug}
                      onChange={(event) => setCategoryForm((current) => ({ ...current, slug: slugify(event.target.value) }))}
                      disabled={!selectedSubject}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <select
                      className="h-10 rounded-lg border border-white/10 bg-slate-900 px-3 text-sm outline-none focus:border-cyan-400"
                      value={categoryForm.levelId}
                      onChange={(event) => setCategoryForm((current) => ({ ...current, levelId: event.target.value }))}
                      disabled={!selectedSubject}
                    >
                      <option value="">No level</option>
                      {levels.map((level) => (
                        <option key={level.id} value={level.id}>
                          {level.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      title={editingCategoryId ? 'Save category' : 'Create category'}
                      disabled={saving || !selectedSubject}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {editingCategoryId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      {editingCategoryId ? 'Save' : 'Add'}
                    </button>
                  </div>
                </form>
                {editingCategoryId && (
                  <button type="button" onClick={resetCategoryForm} className="mt-2 text-sm text-slate-400 hover:text-cyan-300">
                    Cancel category edit
                  </button>
                )}
                <div className="mt-4 divide-y divide-white/10 rounded-lg border border-white/10">
                  {categories.length ? (
                    categories.map((category) => {
                      const level = levels.find((item) => item.id === category.levelId);
                      return (
                        <div key={category.id} className="flex items-center justify-between gap-3 px-3 py-3">
                          <div>
                            <p className="font-medium">{category.name}</p>
                            <p className="text-xs text-slate-400">{level ? `${category.slug} · ${level.name}` : category.slug}</p>
                          </div>
                          <div className="flex gap-2">
                            <button type="button" title="Edit category" onClick={() => editCategory(category)} className="rounded p-2 text-slate-300 hover:bg-white/10">
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              title="Delete category"
                              onClick={() => void deleteCategory(category.id)}
                              className="rounded p-2 text-red-200 hover:bg-red-500/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="px-3 py-4 text-sm text-slate-400">No categories</p>
                  )}
                </div>
              </section>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

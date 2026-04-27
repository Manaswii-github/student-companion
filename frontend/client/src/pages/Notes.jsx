import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/auth';

function Notes() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', subject: '', tags: '' });

  const load = async () => {
    const data = await apiFetch('/notes');
    setNotes(data || []);
  };

  useEffect(() => { load(); }, []);

  const saveNote = async (e) => {
    e.preventDefault();
    const note = await apiFetch('/notes', { method: 'POST', body: { ...form, tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean) } });
    setNotes((prev) => [note, ...prev]);
    setForm({ title: '', content: '', subject: '', tags: '' });
  };

  const togglePinned = async (note) => {
    const updated = await apiFetch(`/notes/${note._id}`, { method: 'PUT', body: { pinned: !note.pinned, title: note.title, content: note.content, subject: note.subject, tags: note.tags } });
    setNotes((prev) => prev.map((n) => (n._id === note._id ? updated : n)));
  };

  return (
    <div className="px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Notes</h1>
        <p className="text-slate-400">Write markdown notes, tag subjects, and pin important ideas.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold mb-4">Your notes</h2>
          <div className="space-y-4">
            {notes.map((note) => (
              <div key={note._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{note.title}</h3>
                    <p className="text-slate-400 text-sm mt-1">{note.subject || 'General'} · {new Date(note.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => togglePinned(note)} className="text-brand">{note.pinned ? 'Unpin' : 'Pin'}</button>
                </div>
                <p className="mt-3 text-slate-300 whitespace-pre-line">{note.content}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
                  {note.tags?.map((tag) => (<span key={tag} className="rounded-full bg-slate-800 px-3 py-1">#{tag}</span>))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold mb-4">New note</h2>
          <form className="space-y-4" onSubmit={saveNote}>
            <label className="block text-slate-300">
              Title
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Subject
              <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Tags (comma separated)
              <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Content
              <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows="6" className="mt-2 w-full px-4 py-3" />
            </label>
            <button className="w-full rounded-2xl bg-brand px-4 py-3 text-white hover:bg-indigo-500">Save Note</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Notes;

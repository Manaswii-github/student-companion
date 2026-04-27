import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/auth';

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({ title: '', subject: '', dueDate: '', priority: 'Medium' });

  const load = async () => {
    const data = await apiFetch('/assignments');
    setAssignments(data || []);
  };

  useEffect(() => { load(); }, []);

  const createAssignment = async (e) => {
    e.preventDefault();
    const assignment = await apiFetch('/assignments', { method: 'POST', body: form });
    setAssignments((prev) => [...prev, assignment]);
    setForm({ title: '', subject: '', dueDate: '', priority: 'Medium' });
  };

  const toggleComplete = async (assignment) => {
    const updated = await apiFetch(`/assignments/${assignment._id}`, { method: 'PUT', body: { completed: !assignment.completed } });
    setAssignments((prev) => prev.map((a) => (a._id === assignment._id ? updated : a)));
  };

  const removeAssignment = async (id) => {
    await apiFetch(`/assignments/${id}`, { method: 'DELETE' });
    setAssignments((prev) => prev.filter((a) => a._id !== id));
  };

  return (
    <div className="px-6 py-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Assignments</h1>
          <p className="text-slate-400">Track deadlines and stay ahead.</p>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold mb-4">Upcoming assignments</h2>
          <div className="space-y-3">
            {assignments.map((assignment) => (
              <div key={assignment._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4 flex items-start justify-between gap-4">
                <div>
                  <button onClick={() => toggleComplete(assignment)} className={`mr-3 inline-flex h-5 w-5 items-center justify-center rounded-full border ${assignment.completed ? 'border-brand bg-brand' : 'border-slate-700'}`}>
                    {assignment.completed ? '✓' : ''}
                  </button>
                  <div className={`${assignment.completed ? 'line-through text-slate-500' : 'text-slate-100'} font-medium`}>{assignment.title}</div>
                  <p className="text-sm text-slate-400 mt-2">{assignment.subject} · Due {new Date(assignment.dueDate).toLocaleDateString()}</p>
                </div>
                <button onClick={() => removeAssignment(assignment._id)} className="text-red-400 hover:text-red-300">Delete</button>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold mb-4">New assignment</h2>
          <form className="space-y-4" onSubmit={createAssignment}>
            <label className="block text-slate-300">
              Title
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Subject
              <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Due date
              <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Priority
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="mt-2 w-full px-4 py-3">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <button className="w-full rounded-2xl bg-brand px-4 py-3 text-white hover:bg-indigo-500">Add Assignment</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Assignments;

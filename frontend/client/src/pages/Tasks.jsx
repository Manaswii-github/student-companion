import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/auth';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', estimate: 25, priority: 'Medium' });

  const load = async () => {
    const data = await apiFetch('/tasks');
    setTasks(data || []);
  };

  useEffect(() => { load(); }, []);

  const createTask = async (e) => {
    e.preventDefault();
    const task = await apiFetch('/tasks', { method: 'POST', body: form });
    setTasks((prev) => [...prev, task]);
    setForm({ title: '', estimate: 25, priority: 'Medium' });
  };

  const toggleComplete = async (task) => {
    const updated = await apiFetch(`/tasks/${task._id}`, { method: 'PUT', body: { completed: !task.completed } });
    setTasks((prev) => prev.map((t) => (t._id === task._id ? updated : t)));
  };

  const removeTask = async (id) => {
    await apiFetch(`/tasks/${id}`, { method: 'DELETE' });
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  return (
    <div className="px-6 py-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Daily Tasks</h1>
          <p className="text-slate-400">Organize your tasks and earn XP.</p>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold mb-4">Task list</h2>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4 flex items-start justify-between gap-4">
                <div>
                  <button onClick={() => toggleComplete(task)} className={`mr-3 inline-flex h-5 w-5 items-center justify-center rounded-full border ${task.completed ? 'border-brand bg-brand' : 'border-slate-700'}`}>
                    {task.completed ? '✓' : ''}
                  </button>
                  <span className={`${task.completed ? 'line-through text-slate-500' : 'text-slate-100'} font-medium`}>{task.title}</span>
                  <p className="text-sm text-slate-400 mt-2">Estimate {task.estimate} min · {task.priority}</p>
                </div>
                <button onClick={() => removeTask(task._id)} className="text-red-400 hover:text-red-300">Delete</button>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold mb-4">Add task</h2>
          <form className="space-y-4" onSubmit={createTask}>
            <label className="block text-slate-300">
              Title
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Estimate (min)
              <input type="number" min="5" value={form.estimate} onChange={(e) => setForm({ ...form, estimate: Number(e.target.value) })} className="mt-2 w-full px-4 py-3" />
            </label>
            <label className="block text-slate-300">
              Priority
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="mt-2 w-full px-4 py-3">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <button className="w-full rounded-2xl bg-brand px-4 py-3 text-white hover:bg-indigo-500">Add Task</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Tasks;

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { apiFetch } from '../utils/auth';

const quotes = [
  'Plan your work and work your plan.',
  'Small progress each day adds up to big results.',
  'Focus on being productive instead of busy.',
  'The secret of getting ahead is getting started.'
];

function Dashboard({ user }) {
  const [analytics, setAnalytics] = useState(null);
  const [deadlineCount, setDeadlineCount] = useState(0);
  const [tasksCount, setTasksCount] = useState(0);

  useEffect(() => {
    apiFetch('/analytics/weekly').then((data) => setAnalytics(data));
    apiFetch('/tasks').then((tasks) => setTasksCount(tasks.length));
    apiFetch('/assignments').then((assignments) => setDeadlineCount(assignments.filter((a) => !a.completed).length));
  }, []);

  const chartData = analytics
    ? [
        { name: 'Tasks', value: analytics.completedTasks },
        { name: 'Deadlines', value: analytics.upcomingDeadlines },
        { name: 'Quiz Avg', value: analytics.quizScores.length ? analytics.quizScores[0].score : 0 },
      ]
    : [];

  return (
    <div className="px-6 py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand">Good study session</p>
          <h1 className="text-4xl font-bold">Dashboard</h1>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-lg shadow-black/20">
          <p className="text-slate-400">Quote of the day</p>
          <p className="mt-3 text-xl text-white">{quotes[Math.floor(Math.random() * quotes.length)]}</p>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">XP Points</p>
          <p className="mt-3 text-4xl font-bold">{user.xp}</p>
          <p className="mt-2 text-slate-400">Level {user.level}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Today’s tasks</p>
          <p className="mt-3 text-4xl font-bold">{tasksCount}</p>
          <p className="mt-2 text-slate-400">Tasks pending</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Upcoming deadlines</p>
          <p className="mt-3 text-4xl font-bold">{deadlineCount}</p>
          <p className="mt-2 text-slate-400">Assignments due</p>
        </div>
      </div>
      {analytics && (
        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold mb-4">Weekly Analytics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

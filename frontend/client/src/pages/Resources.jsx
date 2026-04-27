import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/auth';

const subjects = ['JavaScript', 'React'];

function Resources() {
  const [subject, setSubject] = useState('JavaScript');
  const [resources, setResources] = useState([]);

  const load = async () => {
    const data = await apiFetch(`/resources/${subject}`);
    setResources(data || []);
  };

  useEffect(() => {
    load();
  }, [subject]);

  return (
    <div className="px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Placement Resources</h1>
        <p className="text-slate-400">Curated videos and links by subject.</p>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <span className="text-slate-400">Select subject</span>

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-2xl bg-slate-950 px-4 py-3"
          >
            {subjects.map((sub) => (
              <option key={sub}>{sub}</option>
            ))}
          </select>
        </div>

        <div className="space-y-4">
          {resources.map((resource) => (
            <a
              key={resource._id}
              href={resource.link}
              target="_blank"
              rel="noreferrer"
              className="block rounded-3xl border border-slate-800 bg-slate-950 p-5 transition hover:border-brand"
            >
              <h2 className="text-lg font-semibold text-white">
                {resource.title}
              </h2>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Resources;
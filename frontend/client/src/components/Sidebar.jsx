import { Link, useLocation } from 'react-router-dom';
import { Home, ClipboardList, BookOpen, FileText, Award, Star, User } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: Home },
  { label: 'Tasks', path: '/tasks', icon: ClipboardList },
  { label: 'Assignments', path: '/assignments', icon: BookOpen },
  { label: 'Notes', path: '/notes', icon: FileText },
  { label: 'Quizzes', path: '/quizzes', icon: Award },
  { label: 'Resources', path: '/resources', icon: Star },
  { label: 'Profile', path: '/profile', icon: User },
];

function Sidebar({ onLogout, user }) {
  const location = useLocation();

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 p-6 overflow-y-auto hidden md:block">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-white">Student Companion</h1>
        <p className="text-slate-400 mt-2">Hello, {user?.name}</p>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                active ? 'bg-brand/20 text-white' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <button onClick={onLogout} className="mt-8 w-full rounded-xl bg-brand px-4 py-3 text-white hover:bg-indigo-500">
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;

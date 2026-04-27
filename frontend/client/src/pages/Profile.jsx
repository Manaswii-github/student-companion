function Profile({ user }) {
  return (
    <div className="px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-slate-400">Manage your account and view progress.</p>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 max-w-3xl">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-xl font-semibold text-white">Account</h2>
            <p className="mt-3 text-slate-400">Name: {user.name}</p>
            <p className="text-slate-400">Email: {user.email}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-xl font-semibold text-white">Progress</h2>
            <p className="mt-3 text-slate-400">Level: {user.level}</p>
            <p className="text-slate-400">XP: {user.xp}</p>
            <p className="text-slate-400">Streak: {user.streak} days</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

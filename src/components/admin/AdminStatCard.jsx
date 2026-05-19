export const AdminStatCard = ({ label, value, icon }) => {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-sky-900/20">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-200">
        {icon}
      </div>
      <p className="text-sm text-slate-300">{label}</p>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
    </article>
  );
};

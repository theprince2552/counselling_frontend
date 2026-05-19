export const Spinner = ({ label = "Loading" }) => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 shadow-2xl shadow-black/20">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-slate-500/30 border-t-sky-400" />
      <p className="text-sm text-slate-300">{label}...</p>
    </div>
  </div>
);

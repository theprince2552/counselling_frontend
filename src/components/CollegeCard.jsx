import { Button } from "./Button";
export const CollegeCard = ({ college, onJoin, showJoin = true }) => (
  <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-900/20">
    
    <div className="relative h-56 overflow-hidden">
      <img
        src={college.image}
        alt={college.name}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071625] via-transparent to-transparent" />
    </div>

    <div className="space-y-4 p-5">
      <div>
        <h3 className="text-lg font-semibold text-white">{college.name}</h3>
        <p className="text-sm text-slate-300">{college.location}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-slate-200">
        <div className="rounded-2xl bg-slate-950/50 p-3">
          <p className="text-slate-400">Fees</p>
          <p className="font-medium">{college.fees}</p>
        </div>
        <div className="rounded-2xl bg-slate-950/50 p-3">
          <p className="text-slate-400">Cutoff</p>
          <p className="font-medium">{college.cutoff}</p>
        </div>
      </div>

      {/* 🔥 CONDITIONAL BUTTON */}
      {showJoin && (
        <Button className="w-full" onClick={() => onJoin(college)}>
          Join Now
        </Button>
      )}
    </div>
  </article>
);
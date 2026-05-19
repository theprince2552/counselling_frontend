import { Button } from "../components/Button";
import { useAppContext } from "../context/useAppContext";

export const DashboardPage = () => {
  const { user, counsellingEntries, notification, setNotification } =
    useAppContext();

  const handleMockAction = (message) => {
    setNotification(message);
  };

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="glass-panel rounded-[32px] p-5 lg:min-h-[70vh]">
          <div className="rounded-[28px] bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
              Student
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              {user.name}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{user.email}</p>
          </div>

          <nav className="mt-6 space-y-2 text-sm font-medium text-slate-200">
            {["Dashboard", "My Counselling", "Profile"].map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => handleMockAction(`${item} selected`)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition hover:bg-white/10 ${index === 0 ? "bg-white/10" : "bg-transparent"}`}
              >
                <span>{item}</span>
                <span className="text-slate-500">→</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="space-y-6">
          {notification ? (
            <div className="rounded-[28px] border border-emerald-400/20 bg-emerald-400/10 px-5 py-4 text-emerald-100 shadow-lg shadow-emerald-950/20">
              {notification}
            </div>
          ) : null}

          <div className="glass-panel rounded-[32px] p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
                  My Counselling
                </p>
                <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                  Your submitted applications
                </h1>
              </div>
              <div className="text-sm text-slate-300">
                Total applications:{" "}
                <span className="font-semibold text-white">
                  {counsellingEntries.length}
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {counsellingEntries.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-white/15 bg-white/5 px-6 py-12 text-center text-slate-300">
                  No counselling entries yet. Start from the counselling page to
                  see your cards here.
                </div>
              ) : (
                counsellingEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-[28px] border border-white/10 bg-slate-950/50 p-5 shadow-lg transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-sky-900/20"
                  >
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-white">
                          {entry.collegeName}
                        </h3>
                        <div className="flex flex-wrap gap-2 text-sm text-slate-300">
                          <span className="rounded-full bg-white/5 px-3 py-1">
                            Category: {entry.category}
                          </span>
                          <span className="rounded-full bg-white/5 px-3 py-1">
                            Rank: {entry.rank}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 ${entry.paymentStatus === "Paid" ? "bg-emerald-400/15 text-emerald-200" : "bg-amber-400/15 text-amber-200"}`}
                          >
                            Payment: {entry.paymentStatus}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <Button
                          variant="secondary"
                          onClick={() =>
                            handleMockAction(
                              `PDF download started for ${entry.collegeName}`,
                            )
                          }
                        >
                          Download PDF
                        </Button>
                        <Button
                          onClick={() =>
                            handleMockAction(
                              `Viewing details for ${entry.collegeName}`,
                            )
                          }
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};

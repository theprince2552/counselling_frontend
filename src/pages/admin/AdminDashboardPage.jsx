import { AdminStatCard } from "../../components/admin/AdminStatCard";
import { useAppContext } from "../../context/useAppContext";

const iconClass = "h-5 w-5";

export const AdminDashboardPage = () => {
  const { adminStats } = useAppContext();

  return (
    <section className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AdminStatCard
          label="Total Students"
          value={adminStats.totalStudents}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className={iconClass}
            >
              <path
                d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                strokeWidth="2"
              />
              <circle cx="8.5" cy="7" r="4" strokeWidth="2" />
              <path d="M20 8v6M23 11h-6" strokeWidth="2" />
            </svg>
          }
        />
        <AdminStatCard
          label="Total Counselling Applications"
          value={adminStats.totalCounsellingApplications}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className={iconClass}
            >
              <path
                d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                strokeWidth="2"
              />
            </svg>
          }
        />
        <AdminStatCard
          label="Total Payments Completed"
          value={adminStats.totalPaymentsCompleted}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className={iconClass}
            >
              <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2" />
              <path d="M2 10h20" strokeWidth="2" />
            </svg>
          }
        />
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold text-white">Admin Overview</h2>
        <p className="mt-2 text-slate-300">
          This dashboard provides a quick snapshot of students, counselling
          applications, and payment completion status. Use the sidebar to manage
          detailed sections.
        </p>
      </div>
    </section>
  );
};

import { AdminTable } from "../../components/admin/AdminTable";
import { useAppContext } from "../../context/useAppContext";

export const AdminCounsellingPage = () => {
  const { adminCounsellingRecords } = useAppContext();

  const columns = [
    { key: "studentName", label: "Student Name" },
    { key: "college", label: "College" },
    { key: "category", label: "Category" },
    { key: "rank", label: "Rank" },
    {
      key: "paymentStatus",
      label: "Payment Status",
      render: (row) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            row.paymentStatus === "Paid"
              ? "bg-emerald-500/20 text-emerald-200"
              : "bg-amber-500/20 text-amber-200"
          }`}
        >
          {row.paymentStatus}
        </span>
      ),
    },
  ];

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-300">
        Track all counselling applications with category, rank, and payment
        status.
      </div>
      <AdminTable columns={columns} rows={adminCounsellingRecords} />
    </section>
  );
};

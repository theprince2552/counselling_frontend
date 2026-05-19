import { AdminTable } from "../../components/admin/AdminTable";
import { useAppContext } from "../../context/useAppContext";

export const AdminPaymentsPage = () => {
  const { adminPayments } = useAppContext();

  const columns = [
    { key: "studentName", label: "Student Name" },
    { key: "college", label: "College" },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            row.status === "Paid"
              ? "bg-emerald-500/20 text-emerald-200"
              : "bg-amber-500/20 text-amber-200"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "paymentId",
      label: "Payment ID",
      render: (row) => (
        <span className="font-mono text-sky-200">{row.paymentId}</span>
      ),
    },
  ];

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-300">
        Payment tracking for completed and pending transactions.
      </div>
      <AdminTable columns={columns} rows={adminPayments} />
    </section>
  );
};

import { useMemo, useState } from "react";
import { AdminTable } from "../../components/admin/AdminTable";
import { InputField } from "../../components/InputField";
import { useAppContext } from "../../context/useAppContext";

const roleOptions = [
  { label: "All Roles", value: "All" },
  { label: "Student", value: "Student" },
  { label: "Counsellor", value: "Counsellor" },
];

export const AdminStudentsPage = () => {
  const { adminStudents } = useAppContext();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const filteredRows = useMemo(() => {
    return adminStudents.filter((student) => {
      const matchSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === "All" || student.role === roleFilter;
      return matchSearch && matchRole;
    });
  }, [adminStudents, search, roleFilter]);

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    {
      key: "role",
      label: "Role",
      render: (row) => (
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
          {row.role}
        </span>
      ),
    },
  ];

  return (
    <section className="space-y-6">
      <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 md:grid-cols-[1fr_220px]">
        <InputField
          label="Search student"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or email"
        />
        <InputField
          label="Filter by role"
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
          selectOptions={roleOptions}
        />
      </div>

      <AdminTable
        columns={columns}
        rows={filteredRows}
        emptyText="No students match your filters."
      />
    </section>
  );
};

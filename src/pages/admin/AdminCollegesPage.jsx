import { useMemo, useState } from "react";
import { AdminTable } from "../../components/admin/AdminTable";
import { Button } from "../../components/Button";
import { InputField } from "../../components/InputField";
import { Modal } from "../../components/Modal";
import { useAppContext } from "../../context/useAppContext";

const initialForm = { name: "", location: "", fees: "", cutoff: "" };

export const AdminCollegesPage = () => {
  const {
    adminColleges,
    addAdminCollege,
    updateAdminCollege,
    deleteAdminCollege,
  } = useAppContext();

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCollege, setEditingCollege] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const rows = useMemo(() => {
    return adminColleges.filter(
      (college) =>
        college.name.toLowerCase().includes(search.toLowerCase()) ||
        college.location.toLowerCase().includes(search.toLowerCase()),
    );
  }, [adminColleges, search]);

  const openAddModal = () => {
    setEditingCollege(null);
    setForm(initialForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (college) => {
    setEditingCollege(college);
    setForm({
      name: college.name,
      location: college.location,
      fees: college.fees,
      cutoff: college.cutoff,
    });
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.location.trim() ||
      !form.fees.trim() ||
      !form.cutoff.trim()
    ) {
      setError("All fields are required.");
      return;
    }

    if (editingCollege) {
      updateAdminCollege(editingCollege.id, form);
    } else {
      addAdminCollege(form);
    }

    setModalOpen(false);
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "location", label: "Location" },
    { key: "fees", label: "Fees" },
    { key: "cutoff", label: "Cutoff" },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex gap-2">
          <Button
            variant="secondary"
            className="px-3 py-2"
            onClick={() => openEditModal(row)}
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            className="px-3 py-2 text-rose-200 hover:bg-rose-500/15"
            onClick={() => deleteAdminCollege(row.id)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-lg">
          <InputField
            label="Search college"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name or location"
          />
        </div>
        <Button onClick={openAddModal}>Add College</Button>
      </div>

      <AdminTable
        columns={columns}
        rows={rows}
        emptyText="No college records found."
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCollege ? "Edit College" : "Add College"}
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputField
            label="Name"
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
            placeholder="College name"
          />
          <InputField
            label="Location"
            value={form.location}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                location: event.target.value,
              }))
            }
            placeholder="College location"
          />
          <InputField
            label="Fees"
            value={form.fees}
            onChange={(event) =>
              setForm((current) => ({ ...current, fees: event.target.value }))
            }
            placeholder="e.g. INR 150000 / year"
          />
          <InputField
            label="Cutoff"
            value={form.cutoff}
            onChange={(event) =>
              setForm((current) => ({ ...current, cutoff: event.target.value }))
            }
            placeholder="e.g. 90 percentile"
          />

          {error ? <p className="text-sm text-rose-300">{error}</p> : null}

          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editingCollege ? "Update" : "Add"}</Button>
          </div>
        </form>
      </Modal>
    </section>
  );
};

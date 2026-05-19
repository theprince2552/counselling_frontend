import { useState } from "react";
import { Button } from "../../components/Button";
import { InputField } from "../../components/InputField";
import { useAppContext } from "../../context/useAppContext";

export const AdminMessagesPage = () => {
  const { adminMessages, addAdminMessage } = useAppContext();
  const [form, setForm] = useState({ title: "", message: "" });
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.message.trim()) {
      setError("Title and message are required.");
      return;
    }

    addAdminMessage({ title: form.title, message: form.message });
    setForm({ title: "", message: "" });
    setError("");
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[380px_1fr]">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-xl font-semibold text-white">Send Notification</h2>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <InputField
            label="Title"
            value={form.title}
            onChange={(event) =>
              setForm((current) => ({ ...current, title: event.target.value }))
            }
            placeholder="Notification title"
          />

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-200">Message</span>
            <textarea
              className="w-full rounded-2xl border border-slate-700/80 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
              rows={5}
              value={form.message}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  message: event.target.value,
                }))
              }
              placeholder="Write your notification"
            />
          </label>

          {error ? <p className="text-sm text-rose-300">{error}</p> : null}

          <Button type="submit" className="w-full">
            Send Message
          </Button>
        </form>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-xl font-semibold text-white">Sent Messages</h2>
        <div className="mt-5 space-y-4">
          {adminMessages.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 py-8 text-center text-slate-300">
              No messages sent yet.
            </div>
          ) : (
            adminMessages.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-white/10 bg-slate-950/55 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="text-xs text-slate-400">
                    {item.createdAt}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{item.message}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

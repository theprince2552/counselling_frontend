import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";
import { InputField } from "../../components/InputField";
import { useAppContext } from "../../context/useAppContext";

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { loginAdmin } = useAppContext();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError("Email and password are required.");
      return;
    }

    const response = loginAdmin({ email: form.email, password: form.password });

    if (!response.ok) {
      setError(response.message);
      return;
    }

    navigate("/admin/dashboard", { replace: true });
  };

  return (
    <section className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-panel rounded-[32px] p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
            Admin Access
          </p>
          <h1 className="mt-3 text-4xl font-bold text-white">
            Sign in to the Admin Panel
          </h1>
          <p className="mt-4 text-slate-300">
            Use admin credentials to manage students, colleges, counselling
            records, payment tracking, and message broadcasts.
          </p>
          <div className="mt-8 rounded-2xl border border-sky-400/20 bg-sky-400/10 p-4 text-sm text-sky-100">
            <p className="font-semibold">Demo credentials</p>
            <p className="mt-1">Email: admin@counselling.com</p>
            <p>Password: Admin@123</p>
          </div>
        </div>

        <div className="glass-panel rounded-[32px] p-6 sm:p-8">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <InputField
              label="Email"
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  email: event.target.value,
                }))
              }
              placeholder="Enter admin email"
            />
            <InputField
              label="Password"
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  password: event.target.value,
                }))
              }
              placeholder="Enter admin password"
            />
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            <Button type="submit" className="w-full">
              Login as Admin
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

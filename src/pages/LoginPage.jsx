import { useState } from "react";
import { Button } from "../components/Button";
import { InputField } from "../components/InputField";
import { validateEmail } from "../utils/helpers";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Spinner } from "../components/Spinner";
export const LoginPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!validateEmail(form.email))
      nextErrors.email = "Enter a valid email address.";
    if (!form.password.trim())
      nextErrors.password = "Password is required.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {

        // 👉 optional: store user
        localStorage.setItem("user", JSON.stringify(data.user));

        // 👉 redirect to counselling
        navigate("/counselling");
      } else {
        setErrors({ email: data.error });
      }
    } catch (error) {
      setErrors({ email: "Server error. Try again." });
    } finally {
      setLoading(false); // 👉 stop loading
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-140px)] max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full gap-8 lg:max-w-4xl lg:grid-cols-[0.95fr_1.05fr]">

        <div className="glass-panel rounded-[32px] p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
            Login
          </p>
          <h1 className="mt-3 text-4xl font-bold text-white">
            Welcome back
          </h1>
          <p className="mt-4 text-slate-300">
            Use your registered email and password to open your dashboard.
          </p>
          <div className="mt-4 text-center">
            <p className="text-slate-400 text-sm">
              Don’t have an account?
            </p>

            <Link
              to="/register"
              className="mt-2 inline-block text-sky-500 hover:text-white font-semibold px-4 py-2 rounded-xl border border-sky-400/40 hover:border-sky-300 transition duration-200 hover:bg-sky-500/10"
            >
              Create Account
            </Link>
          </div>
        </div>

        <div className="glass-panel rounded-[32px] p-6 sm:p-8">
          <form className="space-y-5" onSubmit={handleSubmit}>

            <InputField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              error={errors.email}
            />

            <InputField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              error={errors.password}
            />

            <Button
              type="submit"
              className="w-full flex justify-center items-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
            {success && (
              <p className="text-sm text-emerald-300">{success}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
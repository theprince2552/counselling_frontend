import { useState } from "react";
import { Button } from "../components/Button";
import { InputField } from "../components/InputField";
import { validateEmail } from "../utils/helpers";
import { useNavigate } from "react-router-dom";

export const RegisterPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("form");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!validateEmail(form.email))
      nextErrors.email = "Enter a valid email address.";
    if (form.password.length < 6)
      nextErrors.password = "Password must be at least 6 characters.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // 🔥 SEND OTP
  const handleSendOtp = async (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStep("otp");
        setSuccess("OTP sent to your email");
        setErrors({});
      } else {
        setErrors({ email: data.error });
      }
    } catch {
      setErrors({ email: "Server error. Try again." });
    } finally {
      setLoading(false);
    }
  };

  // 🔥 VERIFY OTP + AUTO LOGIN + REDIRECT
  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/verify-otp/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          otp: otp,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess("Registration successful!");
        setErrors({});
        setStep("form");

        // ✅ AUTO LOGIN
        localStorage.setItem(
          "user",
          JSON.stringify({
            email: form.email,
            name: form.name,
          })
        );

        // ✅ DIRECT REDIRECT
        navigate("/counselling");
      } else {
        setErrors({ otp: data.error });
      }
    } catch {
      setErrors({ otp: "Server error. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-140px)] max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-[0.9fr_1.1fr]">

        <div className="glass-panel rounded-[32px] p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
            Register
          </p>
          <h1 className="mt-3 text-4xl font-bold text-white">
            Create your profile
          </h1>
          <p className="mt-4 max-w-xl text-slate-300">
            Sign up to access personalized counselling and track your journey.
          </p>
        </div>

        <div className="glass-panel rounded-[32px] p-6 sm:p-8">
          {step === "form" ? (
            <form className="space-y-5" onSubmit={handleSendOtp}>

              <InputField
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                error={errors.name}
              />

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
                placeholder="Create a strong password"
                error={errors.password}
              />

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
                    Sending...
                  </span>
                ) : (
                  "Send OTP"
                )}
              </Button>

              {success && (
                <p className="text-sm text-emerald-300">{success}</p>
              )}
            </form>
          ) : (
            <form className="space-y-5" onSubmit={handleVerifyOtp}>

              <InputField
                label="6-digit OTP"
                name="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                error={errors.otp}
                maxLength={6}
              />

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
                    Verifying...
                  </span>
                ) : (
                  "Verify OTP"
                )}
              </Button>

              {success && (
                <p className="text-sm text-emerald-300">{success}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
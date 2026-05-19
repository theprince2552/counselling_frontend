import { useState } from "react";
import { Button } from "../components/Button";
import { CollegeCard } from "../components/CollegeCard";
import { InputField } from "../components/InputField";
import { Modal } from "../components/Modal";
import { useAppContext } from "../context/useAppContext";
import { validatePhone, formatCategory } from "../utils/helpers";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const categoryOptions = [
  { label: "General", value: "General" },
   { label: "EWS", value: "EWS" },
  { label: "OBC", value: "OBC" },
  { label: "SC", value: "SC" },
  { label: "ST", value: "ST" },
  
];

export const CounsellingPage = () => {
  const { colleges, addCounsellingEntry, setNotification } = useAppContext();
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [form, setForm] = useState({
    category: "General",
    rank: "",
    branch: "",
    state: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});

  const handleJoin = (college) => {
    setSelectedCollege(college);
    setShowPayment(false);
    setForm({
      category: "General",
      rank: "",
      branch: "",
      state: "",
      phone: "",
    });
    setErrors({});
  };

  const closeModal = () => {
    setSelectedCollege(null);
    setShowPayment(false);
    setErrors({});
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.rank || Number.isNaN(Number(form.rank)) || Number(form.rank) <= 0)
      nextErrors.rank = "Enter a valid rank.";
    if (!form.branch.trim())
      nextErrors.branch = "Preferred branch is required.";
    if (!form.state.trim()) nextErrors.state = "State is required.";
    if (!validatePhone(form.phone))
      nextErrors.phone = "Enter a valid 10-digit phone number.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  if (!validateForm()) return;

  const user = JSON.parse(localStorage.getItem("user"));

  try {
    const res = await fetch("http://127.0.0.1:8000/submit-counselling/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: user.email,
        category: form.category,
        rank: form.rank,
        preferred_branch: form.branch,
        state: form.state,
        phone: form.phone,
        // payment_id: null, // optional
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Form submitted & saved ✅");
      closeModal();
    } else {
      alert(data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Server error ❌");
  }

  // ❌ OLD FLOW (PAYMENT)
  // setShowPayment(true);
};
  const handleProceedToPayment = async () => {
  const loaded = await loadRazorpay();

  if (!loaded) {
    alert("Razorpay failed to load");
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));

  try {
    const res = await fetch("http://127.0.0.1:8000/create-order/", {
      method: "POST",
    });

    const order = await res.json();

    const options = {
      key: "rzp_test_SiUkWhOUMqQlJT", // 🔥 test key yaha daal
      amount: order.amount,
      currency: order.currency,
      name: "Gravity Space",
      description: "Counselling Payment",
      order_id: order.id,

      handler: async function (response) {
        // 🔥 payment success → DB save
        await fetch("http://127.0.0.1:8000/submit-counselling/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: user.email,
            category: form.category,
            rank: form.rank,
            preferred_branch: form.branch,
            state: form.state,
            phone: form.phone,
            payment_id: response.razorpay_payment_id,
          }),
        });

        alert("Payment Successful");
        closeModal();
      },

      prefill: {
        email: user.email,
      },

      theme: {
        color: "#0ea5e9",
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function () {
      alert("Payment Failed ");
    });

    rzp.open();
  } catch (err) {
    console.error(err);
    alert("Error in payment ");
  }
};

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
            Counselling
          </p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Choose a college and submit your preferences
          </h1>
          <p className="max-w-3xl text-slate-300">
            Review college details, enter your counselling data, and move
            through a mock payment summary before the application is stored.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {colleges.map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
              onJoin={handleJoin}
            />
          ))}
        </div>
      </div>

      <Modal
        open={Boolean(selectedCollege) && !showPayment}
        onClose={closeModal}
        title={selectedCollege?.name ?? "Join Now"}
      >
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField
              label="Category"
              name="category"
              value={form.category}
              onChange={handleInputChange}
              selectOptions={categoryOptions}
            />
            <InputField
              label="Rank"
              name="rank"
              type="number"
              value={form.rank}
              onChange={handleInputChange}
              placeholder="Enter your rank"
              error={errors.rank}
            />
          </div>
          <InputField
            label="Preferred Branch"
            name="branch"
            value={form.branch}
            onChange={handleInputChange}
            placeholder="e.g. Computer Science"
            error={errors.branch}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField
              label="State"
              name="state"
              value={form.state}
              onChange={handleInputChange}
              placeholder="Enter your state"
              error={errors.state}
            />
            <InputField
              label="Phone Number"
              name="phone"
              value={form.phone}
              onChange={handleInputChange}
              placeholder="10-digit phone number"
              error={errors.phone}
              maxLength={10}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button
              variant="secondary"
              onClick={closeModal}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button type="submit" className="w-full sm:w-auto">
              Submit
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(selectedCollege) && showPayment}
        onClose={closeModal}
        title="Payment Summary"
        maxWidth="max-w-xl"
      >
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
              College
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              {selectedCollege?.name}
            </h3>
            <p className="mt-2 text-slate-300">{selectedCollege?.location}</p>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-slate-200">
              <span>Fees</span>
              <span className="font-semibold">{selectedCollege?.fees}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button
              variant="secondary"
              onClick={closeModal}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              onClick={handleProceedToPayment}
              className="w-full sm:w-auto"
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
};

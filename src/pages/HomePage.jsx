import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { CollegeCard } from "../components/CollegeCard";
import { useAppContext } from "../context/useAppContext";

const features = [
  {
    title: "Easy process",
    description:
      "Apply, verify, and track all counselling actions in a focused flow.",
  },
  {
    title: "Trusted guidance",
    description:
      "Mock counselling steps built to feel familiar, clear, and reliable.",
  },
  {
    title: "Secure payment UI",
    description: "Review fees in a clean summary before proceeding to payment.",
  },
  {
    title: "Fast dashboard",
    description:
      "See your applications, payment states, and next actions at a glance.",
  },
];

export const HomePage = () => {
  const { colleges } = useAppContext();
  const user = JSON.parse(localStorage.getItem("user"));
  return (
    <>
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="absolute inset-0 soft-grid opacity-30" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-200">
              <span className="h-2 w-2 rounded-full bg-sky-300" />
              Admissions planning made clean and simple
            </div>
            <div className="space-y-5">
              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Find the Best College Counselling
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Explore colleges, submit your preferences, mock a payment flow,
                and keep every application organized in one modern student
                dashboard.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button as={Link} to="/counselling" className="w-full sm:w-auto">
                Start Counselling
              </Button>
              <Button
                as={Link}
                to="/dashboard"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Open Dashboard
              </Button>
            </div>
          </div>

          <div className="glass-panel relative overflow-hidden rounded-[32px] p-4 shadow-2xl shadow-black/30">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-transparent" />
            <img
              src={colleges[0].image}
              alt={colleges[0].name}
              className="h-80 w-full rounded-[28px] object-cover"
            />
            <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-slate-950/75 p-5 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.35em] text-sky-300">
                Featured counselling
              </p>
              <h2 className="mt-2 text-xl font-semibold text-white">
                {colleges[0].name}
              </h2>
              <p className="text-sm text-slate-300">{colleges[0].location}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
              About
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Everything a student needs before applying
            </h2>
            <p className="text-slate-300">
              The interface stays focused on admissions flow, with reusable
              cards, clean typography, and responsive sections that work on
              mobile first.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-900/20"
              >
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 max-w-2xl space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
              Features
            </p>

            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              What You Get With Our Counselling
            </h2>

            <p className="text-slate-300">
              We provide complete support from start to end of your counselling journey.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">

            {/* FEATURE CARD */}
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-lg hover:shadow-sky-900/20 transition">
              <ul className="space-y-3 text-slate-300 text-sm">

                <li className="flex gap-2">
                  <span className="text-sky-400">✔</span>
                  Full support till counselling end
                </li>

                <li className="flex gap-2">
                  <span className="text-sky-400">✔</span>
                  Unlimited call & WhatsApp support
                </li>

                <li className="flex gap-2">
                  <span className="text-sky-400">✔</span>
                  Best college suggestion according to your rank
                </li>

                <li className="flex gap-2">
                  <span className="text-sky-400">✔</span>
                  Personalized choice filling by our team
                </li>

                <li className="flex gap-2">
                  <span className="text-sky-400">✔</span>
                  Zoom video call doubt session
                </li>

              </ul>
            </div>

            {/* OPTIONAL SECOND CARD (design balance) */}
            <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-sky-500/10 to-transparent p-6 shadow-lg">
              <h3 className="text-white text-lg font-semibold">
                Why Choose Us?
              </h3>
              <p className="mt-3 text-slate-300 text-sm">
                Our team ensures you don’t miss any opportunity and get the best possible college based on your rank and preferences.
              </p>
            </div>

          </div>
        </div>
      </section>
      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
                College preview
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Popular choices on the platform
              </h2>
            </div>
            <Button
              as={Link}
              to="/counselling"
              variant="secondary"
              className="hidden sm:inline-flex"
            >
              Browse all
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {colleges.slice(0, 3).map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                showJoin={false} // 🔥 hide button
              />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-gradient-to-r from-slate-950/90 to-sky-950/70 p-8 shadow-2xl shadow-black/20">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">

            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
                Contact
              </p>

              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Need help choosing a college?
              </h2>

              <p className="mt-3 max-w-2xl text-slate-300">
                Reach out to us on WhatsApp or explore guidance videos on YouTube.
              </p>

              {/* 🔥 CONTACT LINKS */}
              <div className="mt-4 flex gap-3">

                {/* 📞 Phone */}
                <a
                  href="tel:+917007621524"
                  className="text-sky-400 hover:text-sky-300"
                >
                  📞 +91 7007621524
                </a>

                {/* 💬 WhatsApp */}
                <a
                  href="https://wa.me/917007621524?text=Hi%20I%20need%20help%20with%20counselling"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 font-semibold"
                >
                  💬 Chat on WhatsApp
                </a>

                {/* ▶️ YouTube */}
                <a
                  href="https://www.youtube.com/@gravityspace-ck9ls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-400 hover:text-red-300"
                >
                  ▶️ Watch on YouTube
                </a>


              </div>
            </div>

            {/* 👉 Register button only if NOT logged in */}
            {!user ? (
              <Button as={Link} to="/register" className="w-full sm:w-auto">
                Create account
              </Button>
            ) : null}

          </div>
        </div>
      </section>
    </>
  );
};




import Link from "next/link";

const features = [
  {
    icon: "📚",
    title: "Smart Question Bank",
    description:
      "Practise thousands of examination questions with explanations and instant feedback.",
  },
  {
    icon: "🎯",
    title: "CBT Practice",
    description:
      "Experience realistic computer-based examinations and improve your preparation.",
  },
  {
    icon: "🤖",
    title: "AI Learning Assistant",
    description:
      "Understand difficult topics with intelligent learning support.",
  },
  {
    icon: "📊",
    title: "Performance Analytics",
    description:
      "Track your progress, identify weak subjects and monitor your improvement.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight text-blue-700">
            Examora<span className="text-purple-600">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#features" className="hover:text-blue-700">Features</a>
            <a href="#exams" className="hover:text-blue-700">Examinations</a>
            <a href="#about" className="hover:text-blue-700">About</a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden rounded-xl px-4 py-2 font-semibold hover:bg-slate-100 sm:block">
              Sign in
            </Link>
            <Link href="/register" className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-800">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-800 px-6 py-24 text-white md:py-32">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
              Your future starts with preparation.
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Prepare smarter.
              <span className="block text-blue-300">Achieve more.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Welcome to Examora, your intelligent learning platform for
              examination preparation, practice, performance tracking and
              academic growth.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/register" className="rounded-xl bg-white px-7 py-4 font-bold text-blue-800 shadow-xl hover:bg-blue-50">
                Start Learning →
              </Link>
              <Link href="/login" className="rounded-xl border border-white/40 px-7 py-4 font-bold text-white hover:bg-white/10">
                Student Login
              </Link>
            </div>

            <p className="mt-8 text-sm text-blue-200">
              Learn at your pace. Track your progress. Reach your goals.
            </p>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-200">EXAMORA LEARNING</p>
                <h2 className="mt-2 text-2xl font-bold">Your progress matters.</h2>
              </div>
              <span className="rounded-2xl bg-blue-400/20 p-4 text-3xl">🎓</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["01", "Learn"],
                ["02", "Practise"],
                ["03", "Improve"],
                ["04", "Succeed"],
              ].map(([number, label]) => (
                <div key={number} className="rounded-2xl border border-white/10 bg-white/10 p-5">
                  <p className="text-3xl font-black text-blue-300">{number}</p>
                  <p className="mt-2 font-semibold">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-white p-5 text-slate-900">
              <p className="text-sm font-semibold text-slate-500">THE EXAMORA METHOD</p>
              <p className="mt-2 text-lg font-bold">Learn. Practise. Measure. Improve.</p>
              <div className="mt-4 h-2 rounded-full bg-slate-100">
                <div className="h-2 w-3/4 rounded-full bg-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="exams" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-blue-700">Examination preparation</p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">Prepare for your next big opportunity.</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            Access dedicated preparation environments for important examinations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { name: "JAMB", description: "Prepare for UTME with practice questions and CBT sessions.", href: "/jamb", color: "bg-blue-50 text-blue-700", icon: "🎓" },
            { name: "WAEC", description: "Strengthen your understanding across important subjects.", href: "/waec", color: "bg-purple-50 text-purple-700", icon: "📖" },
            { name: "NECO", description: "Build confidence through structured examination practice.", href: "/waec", color: "bg-emerald-50 text-emerald-700", icon: "📝" },
          ].map((exam) => (
            <Link key={exam.name} href={exam.href} className="group rounded-3xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
              <span className={`inline-flex rounded-2xl p-4 text-3xl ${exam.color}`}>{exam.icon}</span>
              <h3 className="mt-6 text-2xl font-black">{exam.name}</h3>
              <p className="mt-3 leading-7 text-slate-500">{exam.description}</p>
              <p className="mt-6 font-bold text-blue-700">Explore preparation →</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="features" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-blue-700">Why Examora?</p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">
              Everything you need to learn more effectively.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="text-4xl">{feature.icon}</span>
                <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-700 px-8 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-black md:text-5xl">Your academic journey deserves a better platform.</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Take control of your preparation with Examora. Build knowledge,
            practise consistently and measure your progress.
          </p>
          <Link href="/register" className="mt-9 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-800 hover:bg-blue-50">
            Create Your Account →
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xl font-black text-blue-700">Examora.</p>
          <p className="text-sm text-slate-500">Learn. Practise. Improve. Succeed.</p>
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} Examora.</p>
        </div>
      </footer>
    </main>
  );
}

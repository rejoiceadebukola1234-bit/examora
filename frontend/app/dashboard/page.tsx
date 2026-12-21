import LogoutButton from "../../components/LogoutButton";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  ChartNoAxesColumnIncreasing,
  Clock,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Target,
  Trophy,
} from "lucide-react";

const quickActions = [
  {
    title: "JAMB Preparation",
    description: "Practise UTME subjects and questions.",
    href: "/jamb",
    icon: GraduationCap,
  },
  {
    title: "WAEC Preparation",
    description: "Revise subjects and prepare for WAEC.",
    href: "/waec",
    icon: BookOpen,
  },
  {
    title: "Practice Questions",
    description: "Test your knowledge with practice.",
    href: "/questions",
    icon: Brain,
  },
  {
    title: "Mock Examination",
    description: "Experience a timed CBT examination.",
    href: "/simulator",
    icon: Clock,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <aside className="fixed hidden h-screen w-64 flex-col border-r bg-white p-6 lg:flex">
        <Link href="/" className="text-2xl font-black text-blue-600">
          Examora<span className="text-amber-500">.</span>
        </Link>

        <div className="mt-12 space-y-2">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <Link href="/dashboard" className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-600">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link href="/jamb" className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100">
            <GraduationCap size={19} />
            JAMB
          </Link>

          <Link href="/waec" className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100">
            <BookOpen size={19} />
            WAEC
          </Link>

          <Link href="/analytics" className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100">
            <ChartNoAxesColumnIncreasing size={19} />
            Analytics
          </Link>

          <Link href="/profile" className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100">
            <Settings size={19} />
            Profile
          </Link>
        </div>

        <div className="mt-auto rounded-2xl bg-slate-950 p-5 text-white">
          <Trophy className="text-amber-400" size={25} />
          <h3 className="mt-4 font-bold">Keep improving</h3>
          <p className="mt-2 text-xs leading-6 text-slate-400">
            Consistent practice helps you build confidence.
          </p>
        </div>
      </aside>

      <div className="lg:ml-64">
        <header className="flex items-center justify-between border-b bg-white px-6 py-5">
          <div>
            <p className="text-sm text-slate-500">Student workspace</p>
            <h1 className="text-xl font-black text-slate-900">
              Dashboard
            </h1>
          </div>

          <Link
            href="/profile"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700"
          >
            S
          </Link>
        </header>

        <div className="mx-auto max-w-7xl p-6 md:p-9">
          <section className="rounded-3xl bg-gradient-to-r from-blue-700 to-blue-500 p-8 text-white md:p-10">
            <p className="text-sm font-semibold text-blue-100">
              YOUR LEARNING SPACE
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              Welcome to Examora!
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-blue-100">
              Your preparation journey starts here. Explore subjects,
              practise questions and work towards your academic goals.
            </p>

            <Link
              href="/jamb"
              className="mt-7 inline-flex items-center rounded-xl bg-white px-6 py-3 font-bold text-blue-700 hover:bg-blue-50"
            >
              Start learning <ArrowRight className="ml-2" size={18} />
            </Link>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-black text-slate-900">
              Your overview
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Questions attempted", value: "0", icon: BookOpen },
                { label: "Practice sessions", value: "0", icon: Brain },
                { label: "Average score", value: "—", icon: Target },
                { label: "Study time", value: "0 hrs", icon: Clock },
              ].map((stat) => {
                const Icon = stat.icon;

                return (
                  <div key={stat.label} className="rounded-2xl border bg-white p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-500">{stat.label}</p>
                      <Icon size={20} className="text-blue-600" />
                    </div>
                    <p className="mt-5 text-3xl font-black text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-slate-400">
              These are initial placeholder values. Real statistics will come from your account activity.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-black text-slate-900">
              Continue your preparation
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    href={action.href}
                    key={action.title}
                    className="group rounded-2xl border bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        <Icon size={24} />
                      </div>
                      <ArrowRight className="text-slate-400 transition group-hover:text-blue-600" />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-slate-900">
                      {action.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {action.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}


import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  ChartNoAxesColumnIncreasing,
  Clock,
  GraduationCap,
  Target,
  Trophy,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Extensive Question Bank",
    description:
      "Practise exam-style questions across subjects and topics.",
  },
  {
    icon: Clock,
    title: "CBT Examination Simulator",
    description:
      "Experience timed examinations with an easy-to-use CBT interface.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Performance Analytics",
    description:
      "Understand your progress and identify topics that need more practice.",
  },
  {
    icon: Brain,
    title: "Smarter Learning",
    description:
      "Learn from explanations and improve your understanding.",
  },
];

const exams = [
  {
    name: "JAMB UTME",
    description: "Prepare for your university entrance examination.",
    subjects: "Science, Arts and Commercial subjects",
    href: "/jamb",
  },
  {
    name: "WAEC",
    description: "Strengthen your knowledge and prepare for WAEC.",
    subjects: "Core and elective subjects",
    href: "/waec",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight text-examora-primary">
            Examora<span className="text-amber-500">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="#features" className="hover:text-blue-600">Features</Link>
            <Link href="#exams" className="hover:text-blue-600">Examinations</Link>
            <Link href="#about" className="hover:text-blue-600">About</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:block"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Get started <ArrowRight className="ml-1 inline" size={16} />
            </Link>
          </div>
        </nav>
      </header>

      <section className="relative bg-slate-950 px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-200">
              <GraduationCap size={17} />
              Your journey to academic excellence starts here
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Prepare smarter.
              <span className="block text-blue-400">Perform better.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              A smarter way to prepare for JAMB and WAEC. Practise questions,
              simulate examinations and understand your performance — all in
              one platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Start preparing <ArrowRight className="ml-2 inline" size={18} />
              </Link>
              <Link
                href="#exams"
                className="rounded-xl border border-slate-600 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore examinations
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <Target size={17} className="text-blue-400" />
                Focused practice
              </span>
              <span className="flex items-center gap-2">
                <Trophy size={17} className="text-amber-400" />
                Track improvement
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Your learning space</p>
                  <h2 className="mt-1 text-xl font-bold">Examora Dashboard</h2>
                </div>
                <div className="rounded-xl bg-blue-500/20 p-3 text-blue-300">
                  <GraduationCap size={25} />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/5 p-5">
                  <BookOpen className="text-blue-400" />
                  <p className="mt-4 text-2xl font-bold">Practice</p>
                  <p className="mt-1 text-sm text-slate-400">Topic by topic</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-5">
                  <Clock className="text-amber-400" />
                  <p className="mt-4 text-2xl font-bold">Mock CBT</p>
                  <p className="mt-1 text-sm text-slate-400">Timed exams</p>
                </div>
                <div className="col-span-2 rounded-2xl bg-blue-600/20 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Learning progress</p>
                    <ChartNoAxesColumnIncreasing className="text-blue-300" />
                  </div>
                  <div className="mt-5 flex h-16 items-end gap-2">
                    {[35, 55, 45, 75, 60, 90, 70, 100, 80, 95].map(
                      (height, index) => (
                        <div
                          key={index}
                          style={{ height: `${height}%` }}
                          className="flex-1 rounded-t-md bg-blue-400/80"
                        />
                      )
                    )}
                  </div>
                  <p className="mt-3 text-xs text-slate-400">
                    A preview of the progress-tracking experience
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 -z-10 h-40 w-40 rounded-full bg-blue-500/30 blur-3xl" />
          </div>
        </div>
      </section>

      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-blue-600">
              Why Examora?
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
              Everything you need to prepare with confidence.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              More than just questions. A complete learning experience built
              around your examination goals.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Icon size={25} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="exams" className="bg-slate-100 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-blue-600">
              Choose your destination
            </p>
            <h2 className="mt-4 text-3xl font-black text-slate-900 md:text-5xl">
              What are you preparing for?
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {exams.map((exam) => (
              <div
                key={exam.name}
                className="rounded-3xl border border-slate-200 bg-white p-9 shadow-sm"
              >
                <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600">
                  <GraduationCap size={32} />
                </div>
                <h3 className="mt-6 text-2xl font-black text-slate-900">
                  {exam.name}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {exam.description}
                </p>
                <p className="mt-3 text-sm text-slate-500">{exam.subjects}</p>
                <Link
                  href={exam.href}
                  className="mt-8 inline-flex items-center font-bold text-blue-600 hover:text-blue-800"
                >
                  Explore {exam.name} <ArrowRight className="ml-2" size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-black text-slate-900 md:text-4xl">
            Your goals deserve a smarter preparation strategy.
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Examora is being built to make quality examination preparation
            more organised, accessible and effective for students.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-8 py-4 font-bold text-white hover:bg-blue-700"
          >
            Join Examora <ArrowRight className="ml-2" size={18} />
          </Link>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
          <p className="text-xl font-black text-white">
            Examora<span className="text-amber-500">.</span>
          </p>
          <p>Prepare smarter. Perform better.</p>
          <p>© {new Date().getFullYear()} Examora. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

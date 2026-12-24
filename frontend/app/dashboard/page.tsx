
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen, LayoutDashboard, BarChart3, User, Settings,
  Clock, Target, Menu, X, GraduationCap, ClipboardList,
  ArrowRight, PlayCircle, Trophy, CalendarDays, Sparkles,
  Flame, Brain, Award, ChevronRight, Zap, BookMarked
} from "lucide-react";

import LogoutButton from "../../components/LogoutButton";
import { getStudentProfile } from "../../lib/api";

type Student = {
  id: number;
  full_name: string;
  email: string;
};

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "JAMB Preparation", href: "/jamb", icon: BookOpen },
  { label: "WAEC Preparation", href: "/waec", icon: GraduationCap },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardPage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      const token = sessionStorage.getItem("examora_access");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      try {
        const profile = await getStudentProfile(token);
        setStudent(profile);
      } catch {
        sessionStorage.removeItem("examora_access");
        sessionStorage.removeItem("examora_refresh");
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const firstName = student?.full_name?.split(" ")[0] || "Student";

  const stats = [
    {
      title: "Questions attempted",
      value: "0",
      note: "Start your first practice",
      icon: BookOpen,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Average score",
      value: "—",
      note: "Awaiting first examination",
      icon: Target,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Study time",
      value: "0 hrs",
      note: "Tracking coming soon",
      icon: Clock,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Tests completed",
      value: "0",
      note: "Your test history",
      icon: Trophy,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  const subjects = [
    "English Language",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
  ];

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Mobile header */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-slate-950 p-4 text-white md:hidden">
        <Link href="/" className="text-2xl font-black">
          Examora<span className="text-amber-400">.</span>
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          className="rounded-lg p-2 hover:bg-slate-800"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`${
        menuOpen ? "block" : "hidden"
      } z-30 w-full bg-slate-950 p-5 text-white md:sticky md:top-0 md:block md:h-screen md:w-64 md:shrink-0`}>

        <Link href="/" className="text-2xl font-black">
          Examora<span className="text-amber-400">.</span>
        </Link>

        <p className="mb-8 mt-2 text-xs text-slate-400">
          Your academic success platform.
        </p>

        <div className="mb-8 rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold">
              {student?.full_name?.charAt(0).toUpperCase() || "S"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">
                {student?.full_name || "Loading profile..."}
              </p>
              <p className="text-xs text-slate-400">Student account</p>
            </div>
          </div>
        </div>

        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/dashboard";

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl p-3 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <LogoutButton />
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-9">

        {/* Welcome */}
        <header className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              STUDENT WORKSPACE
            </p>

            <h1 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
              Welcome back, {firstName}!
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Your journey towards academic excellence continues here.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              {student?.full_name?.charAt(0).toUpperCase() || "S"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                {loading ? "Loading..." : student?.full_name}
              </p>
              <p className="truncate text-xs text-slate-500">
                {student?.email}
              </p>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-6 text-white sm:p-9">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold">
              <Sparkles size={15} />
              YOUR ACADEMIC JOURNEY
            </div>

            <h2 className="text-3xl font-black leading-tight sm:text-4xl">
              Learn smarter.
              <br />
              Practice harder.
              <br />
              Achieve excellence.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-blue-100">
              Your academic command centre for examination preparation,
              personalized learning and measurable progress.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/jamb"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50"
              >
                Start learning <ArrowRight size={17} />
              </Link>

              <Link
                href="/waec"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore WAEC
              </Link>
            </div>
          </div>

          <GraduationCap
            size={180}
            className="absolute -bottom-8 -right-8 hidden text-white/10 sm:block"
          />
        </section>

        {/* Statistics */}
        <section className="mb-9">
          <div className="mb-5">
            <h2 className="text-xl font-black text-slate-900">
              Academic overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your learning performance at a glance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`mb-4 inline-flex rounded-xl p-3 ${stat.bg}`}>
                    <Icon size={23} className={stat.color} />
                  </div>

                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <h3 className="mt-2 text-3xl font-black text-slate-900">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Learning tools */}
        <section className="mb-9">
          <h2 className="mb-5 text-xl font-black text-slate-900">
            Your learning tools
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {[
              {
                title: "Daily practice",
                desc: "Strengthen your understanding.",
                icon: BookOpen,
                color: "bg-blue-100 text-blue-700",
                href: "/jamb",
              },
              {
                title: "Mock examinations",
                desc: "Prepare with examination practice.",
                icon: ClipboardList,
                color: "bg-emerald-100 text-emerald-700",
                href: "/jamb",
              },
              {
                title: "Performance analytics",
                desc: "Understand your progress.",
                icon: BarChart3,
                color: "bg-purple-100 text-purple-700",
                href: "/analytics",
              },
              {
                title: "Study planner",
                desc: "Organize your learning goals.",
                icon: CalendarDays,
                color: "bg-amber-100 text-amber-700",
                href: "/dashboard",
              },
            ].map((tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  href={tool.href}
                  key={tool.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`mb-4 inline-flex rounded-xl p-3 ${tool.color}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-slate-900">{tool.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {tool.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600">
                    Explore <ChevronRight size={15} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Study progress */}
        <section className="mb-9 grid grid-cols-1 gap-5 xl:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  Subject-wise progress
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your examination subjects.
                </p>
              </div>
              <BookMarked className="text-blue-600" size={25} />
            </div>

            <div className="space-y-5">
              {subjects.map((subject) => (
                <div key={subject}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">
                      {subject}
                    </span>
                    <span className="text-xs text-slate-400">
                      Not started
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-0 rounded-full bg-blue-600" />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-xl bg-blue-50 p-4 text-xs leading-5 text-blue-700">
              Your subject progress will update as you complete practice
              questions and examinations.
            </p>
          </div>

          {/* Study streak */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">
                Study consistency
              </h2>
              <Flame className="text-orange-500" size={25} />
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 p-5">
              <p className="text-sm font-medium text-slate-600">
                Current study streak
              </p>
              <h3 className="mt-2 text-4xl font-black text-slate-900">
                0 <span className="text-base font-semibold">days</span>
              </h3>
              <p className="mt-2 text-xs text-slate-500">
                Start practising to build your streak.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-slate-100 p-4">
              <div className="flex items-center gap-3">
                <Award className="text-purple-600" size={24} />
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Your first achievement
                  </p>
                  <p className="text-xs text-slate-500">
                    Complete your first practice test.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Examination preparation */}
        <section className="mb-9">
          <h2 className="mb-5 text-xl font-black text-slate-900">
            Examination centre
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

            {[
              {
                title: "JAMB / UTME",
                desc: "Prepare for university entrance examinations.",
                href: "/jamb",
                icon: GraduationCap,
                color: "text-blue-600 bg-blue-50",
              },
              {
                title: "WAEC",
                desc: "Strengthen your understanding across subjects.",
                href: "/waec",
                icon: BookOpen,
                color: "text-emerald-600 bg-emerald-50",
              },
              {
                title: "NECO",
                desc: "Build confidence through structured practice.",
                href: "/waec",
                icon: ClipboardList,
                color: "text-purple-600 bg-purple-50",
              },
            ].map((exam) => {
              const Icon = exam.icon;

              return (
                <Link
                  href={exam.href}
                  key={exam.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${exam.color}`}>
                      <Icon size={27} />
                    </div>
                    <ArrowRight className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600" />
                  </div>

                  <h3 className="text-xl font-black text-slate-900">
                    {exam.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {exam.desc}
                  </p>
                  <p className="mt-5 text-sm font-bold text-blue-600">
                    Explore preparation →
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* AI learning assistant */}
        <section className="mb-9 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-600 p-3 text-white">
                <Brain size={28} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Intelligent learning
                </p>
                <h2 className="mt-2 text-xl font-black text-slate-900">
                  Meet your AI learning assistant.
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
                  Get help understanding difficult topics, explaining
                  solutions and improving your examination preparation.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-sm">
              <Sparkles size={17} />
              Coming soon
            </div>
          </div>
        </section>

        {/* Recent activity */}
        <section className="mb-9">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">
              Recent activity
            </h2>
            <Zap className="text-blue-600" size={22} />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <CalendarDays size={27} />
            </div>

            <h3 className="font-bold text-slate-900">
              Your learning journey starts here
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your practice sessions, examination results and learning
              activities will appear here.
            </p>

            <Link
              href="/jamb"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              Start practising <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <footer className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Examora. Prepare smarter. Perform better.
        </footer>

      </main>
    </div>
  );
}

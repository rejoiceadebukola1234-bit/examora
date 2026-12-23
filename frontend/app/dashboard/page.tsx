

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  LayoutDashboard,
  BarChart3,
  User,
  Settings,
  Clock,
  Target,
  Menu,
  X,
  GraduationCap,
  ClipboardList,
  ArrowRight,
  PlayCircle,
  FileText,
  Trophy,
  CalendarDays,
  Sparkles,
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
      description: "Your practice journey starts here",
      icon: BookOpen,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Average score",
      value: "—",
      description: "Available after your first test",
      icon: Target,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Study time",
      value: "0 hrs",
      description: "Study tracking coming soon",
      icon: Clock,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Tests completed",
      value: "0",
      description: "Your completed tests appear here",
      icon: Trophy,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Mobile header */}
      <header className="flex items-center justify-between bg-slate-950 p-5 text-white md:hidden">
        <Link href="/" className="text-2xl font-black">
          Examora<span className="text-amber-500">.</span>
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
      <aside
        className={`${
          menuOpen ? "block" : "hidden"
        } w-full bg-slate-950 p-6 text-white md:block md:min-h-screen md:w-64 md:shrink-0`}
      >
        <Link href="/" className="hidden text-2xl font-black md:block">
          Examora<span className="text-amber-500">.</span>
        </Link>

        <p className="mb-8 mt-2 hidden text-xs text-slate-400 md:block">
          Prepare smarter. Perform better.
        </p>

        <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">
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
          Main menu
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
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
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

      {/* Main dashboard */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">

        {/* Welcome section */}
        <header className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              STUDENT DASHBOARD
            </p>

            <h1 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
              Welcome back, {firstName}!
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Ready to make progress towards your examination goals?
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

        {/* Hero banner */}
        <section className="relative mb-9 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white sm:p-9">
          <div className="relative z-10 max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles size={14} />
              YOUR LEARNING JOURNEY
            </div>

            <h2 className="text-2xl font-black leading-tight sm:text-3xl">
              Every question brings you closer to success.
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-100">
              Build your confidence, practise consistently and prepare
              smarter with Examora.
            </p>

            <Link
              href="/jamb"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Start practising
              <ArrowRight size={17} />
            </Link>
          </div>

          <GraduationCap
            size={150}
            className="absolute -bottom-8 -right-5 hidden text-white/10 sm:block"
          />
        </section>

        {/* Statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-black text-slate-900">
              Your overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your examination preparation at a glance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md"
                >
                  <div className={`mb-4 inline-flex rounded-xl p-3 ${stat.bg}`}>
                    <Icon size={23} className={stat.color} />
                  </div>

                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-black text-slate-900">
                    {stat.value}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Examination preparation */}
        <section className="mb-10">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Examination preparation
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose an examination to begin.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            <Link
              href="/jamb"
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <BookOpen size={28} />
                </div>
                <ArrowRight
                  size={21}
                  className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </div>

              <h3 className="text-xl font-black text-slate-900">
                JAMB / UTME
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Practise UTME questions, revise important subjects and
                prepare for your examination.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-600">
                Explore JAMB
                <ArrowRight size={16} />
              </div>
            </Link>

            <Link
              href="/waec"
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <GraduationCap size={28} />
                </div>
                <ArrowRight
                  size={21}
                  className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-emerald-600"
                />
              </div>

              <h3 className="text-xl font-black text-slate-900">
                WAEC
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Strengthen your knowledge across subjects with
                structured WAEC examination preparation.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-600">
                Explore WAEC
                <ArrowRight size={16} />
              </div>
            </Link>

          </div>
        </section>

        {/* Quick actions */}
        <section className="mb-10">
          <h2 className="mb-5 text-xl font-black text-slate-900">
            Quick actions
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

            <Link
              href="/jamb"
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300"
            >
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <PlayCircle size={23} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Start practice</p>
                <p className="mt-1 text-xs text-slate-500">
                  Practise questions
                </p>
              </div>
            </Link>

            <Link
              href="/jamb"
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-purple-300"
            >
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <ClipboardList size={23} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Mock examination</p>
                <p className="mt-1 text-xs text-slate-500">
                  Explore examination practice
                </p>
              </div>
            </Link>

            <Link
              href="/analytics"
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-amber-300"
            >
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <BarChart3 size={23} />
              </div>
              <div>
                <p className="font-bold text-slate-900">My performance</p>
                <p className="mt-1 text-xs text-slate-500">
                  Review your progress
                </p>
              </div>
            </Link>

          </div>
        </section>

        {/* Recent activity */}
        <section>
          <h2 className="mb-5 text-xl font-black text-slate-900">
            Recent activity
          </h2>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <CalendarDays size={26} />
            </div>

            <h3 className="font-bold text-slate-900">
              Your learning journey starts here
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Once you start practising, your recent examinations
              and learning activities will appear here.
            </p>

            <Link
              href="/jamb"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline"
            >
              Begin practising
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Examora. Prepare smarter. Perform better.
        </footer>

      </main>
    </div>
  );
}

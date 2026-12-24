
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  BarChart3,
  User,
  Settings,
  LogOut,
  Flame,
  Award,
  BookMarked,
  Brain,
  CalendarDays,
  ArrowRight,
  ClipboardList,
  Sparkles,
  Zap,
  Menu,
  X,
} from "lucide-react";

import LogoutButton from "@/components/LogoutButton";
import { getStudentProfile } from "@/lib/api";

type Student = {
  id?: number;
  full_name?: string;
  email?: string;
};

const subjects = [
  "Mathematics",
  "English Language",
  "Physics",
  "Chemistry",
  "Biology",
];

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "JAMB Practice", href: "/jamb", icon: GraduationCap },
  { name: "WAEC Practice", href: "/waec", icon: BookOpen },
  { name: "Contribute Questions", href: "/dashboard/contribute", icon: ClipboardList },
];

export default function DashboardPage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    async function loadStudent() {
      const token = sessionStorage.getItem("examora_access");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      try {
        const profile = await getStudentProfile(token);
        setStudent(profile as Student);
      } catch (error) {
        console.error("Unable to load student profile:", error);
      } finally {
        setLoading(false);
      }
    }

    loadStudent();
  }, []);

  const studentName = student?.full_name || "Student";

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed left-4 top-4 z-50 rounded-xl bg-white p-3 shadow-md lg:hidden"
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="border-b border-slate-100 px-7 py-7">
          <Link href="/" className="text-3xl font-black tracking-tight text-blue-700">
            Examora<span className="text-indigo-500">.</span>
          </Link>
          <p className="mt-1 text-xs text-slate-400">
            Your examination companion
          </p>
        </div>

        <div className="flex-1 px-5 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Learning
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    item.href === "/dashboard"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <p className="mb-4 mt-9 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Account
          </p>

          <div className="space-y-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50"
            >
              <BarChart3 size={19} />
              Analytics
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50"
            >
              <User size={19} />
              Profile
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50"
            >
              <Settings size={19} />
              Settings
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-100 p-5">
          <LogoutButton />
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen px-5 pb-10 pt-20 sm:px-8 lg:ml-72 lg:px-10 lg:pt-10">

        {/* Header */}
        <header className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Student dashboard
            </p>

            <h1 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
              Welcome back, {loading ? "..." : studentName}! 
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Your next achievement starts with today's preparation.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <User size={21} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                {studentName}
              </p>
              <p className="text-xs text-slate-400">
                Examora student
              </p>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-7 text-white shadow-xl shadow-blue-100 sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider">
              Your learning journey
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
              Prepare smarter.
              <br />
              Perform better.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100">
              Practise examination questions, strengthen your knowledge,
              and develop the confidence to achieve your academic goals.
            </p>

            <Link
              href="/jamb"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Start practising
              <ArrowRight size={17} />
            </Link>
          </div>

          <GraduationCap
            size={180}
            className="absolute -bottom-10 -right-5 hidden text-white/10 sm:block"
          />
        </section>

        {/* Statistics */}
        <section className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {[
            {
              label: "Questions answered",
              value: "0",
              description: "Start your first practice",
              icon: BookOpen,
              color: "bg-blue-50 text-blue-600",
            },
            {
              label: "Tests completed",
              value: "0",
              description: "Your completed tests",
              icon: ClipboardList,
              color: "bg-purple-50 text-purple-600",
            },
            {
              label: "Study streak",
              value: "0 days",
              description: "Build your consistency",
              icon: Flame,
              color: "bg-orange-50 text-orange-600",
            },
            {
              label: "Achievements",
              value: "0",
              description: "Your milestones",
              icon: Award,
              color: "bg-emerald-50 text-emerald-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={23} />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    Overview
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-black text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-1 text-sm font-bold text-slate-700">
                  {stat.label}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Study progress */}
        <section className="mb-9 grid grid-cols-1 gap-5 xl:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
            <div className="mb-6 flex items-center justify-between">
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

          {/* Study consistency */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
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

        {/* Examination centre */}
        <section className="mb-9">
          <h2 className="mb-5 text-xl font-black text-slate-900">
            Examination centre
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

            {[
              {
                title: "JAMB / UTME",
                description: "Prepare for university entrance examinations.",
                href: "/jamb",
                icon: GraduationCap,
                color: "bg-blue-50 text-blue-600",
              },
              {
                title: "WAEC",
                description: "Strengthen your understanding across subjects.",
                href: "/waec",
                icon: BookOpen,
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                title: "NECO",
                description: "Build confidence through structured practice.",
                href: "/waec",
                icon: ClipboardList,
                color: "bg-purple-50 text-purple-600",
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
                    {exam.description}
                  </p>

                  <p className="mt-5 text-sm font-bold text-blue-600">
                    Explore preparation →
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* AI assistant */}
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

        {/* Footer */}
        <footer className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Examora. Prepare smarter. Perform better.
        </footer>

      </main>
    </div>
  );
}

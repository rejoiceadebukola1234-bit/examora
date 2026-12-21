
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
} from "lucide-react";

import LogoutButton from "../../components/LogoutButton";
import { getStudentProfile } from "../../lib/api";

type Student = {
  id: number;
  full_name: string;
  email: string;
};

export default function DashboardPage() {
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    async function loadProfile() {
      const token = sessionStorage.getItem("examora_access");

      if (!token) return;

      try {
        const profile = await getStudentProfile(token);
        setStudent(profile);
      } catch {
        sessionStorage.removeItem("examora_access");
        sessionStorage.removeItem("examora_refresh");
      }
    }

    loadProfile();
  }, []);

  const firstName = student?.full_name?.split(" ")[0] || "Student";

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-950 text-white p-6">
        <Link href="/" className="text-2xl font-extrabold text-blue-400">
          Examora
        </Link>

        <p className="text-xs text-slate-400 mt-2 mb-8">
          Prepare smarter. Perform better.
        </p>

        <nav className="space-y-3">
          <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-lg bg-blue-600">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link href="/jamb" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
            <BookOpen size={19} />
            JAMB Preparation
          </Link>

          <Link href="/waec" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
            <BookOpen size={19} />
            WAEC Preparation
          </Link>

          <Link href="/analytics" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
            <BarChart3 size={19} />
            Analytics
          </Link>

          <Link href="/profile" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
            <User size={19} />
            Profile
          </Link>

          <Link href="/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
            <Settings size={19} />
            Settings
          </Link>
        </nav>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <LogoutButton />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-5 md:p-10">

        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-slate-500 text-sm">Student dashboard</p>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
              Welcome back, {firstName}!
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              Continue your examination preparation.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3">
            <p className="font-semibold text-slate-900">
              {student?.full_name || "Loading student..."}
            </p>
            <p className="text-xs text-slate-500">
              {student?.email || "Loading email..."}
            </p>
          </div>
        </header>

        {/* Overview */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <BookOpen className="text-blue-600 mb-4" size={25} />
            <p className="text-sm text-slate-500">Questions attempted</p>
            <h2 className="text-3xl font-bold mt-2">0</h2>
            <p className="text-xs text-slate-400 mt-2">Awaiting activity data</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <Target className="text-amber-500 mb-4" size={25} />
            <p className="text-sm text-slate-500">Average score</p>
            <h2 className="text-3xl font-bold mt-2">—</h2>
            <p className="text-xs text-slate-400 mt-2">No examination results yet</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <Clock className="text-green-600 mb-4" size={25} />
            <p className="text-sm text-slate-500">Study time</p>
            <h2 className="text-3xl font-bold mt-2">0 hrs</h2>
            <p className="text-xs text-slate-400 mt-2">Tracking coming soon</p>
          </div>

        </section>

        {/* Examination preparation */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-5">
            Your preparation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <Link href="/jamb" className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
              <BookOpen className="text-blue-600 mb-4" size={30} />
              <h3 className="font-bold text-lg">JAMB Preparation</h3>
              <p className="text-sm text-slate-500 mt-2">
                Prepare for UTME with structured learning resources.
              </p>
              <p className="text-blue-600 font-semibold text-sm mt-5">
                Explore JAMB →
              </p>
            </Link>

            <Link href="/waec" className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
              <BookOpen className="text-green-600 mb-4" size={30} />
              <h3 className="font-bold text-lg">WAEC Preparation</h3>
              <p className="text-sm text-slate-500 mt-2">
                Organize your WAEC preparation and subjects.
              </p>
              <p className="text-blue-600 font-semibold text-sm mt-5">
                Explore WAEC →
              </p>
            </Link>

          </div>
        </section>

      </main>
    </div>
  );
}

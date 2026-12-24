
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Clock,
  GraduationCap,
  Target,
} from "lucide-react";

type Subject = {
  id: number;
  name: string;
  code: string;
  description: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8002";

export default function JambPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSubjects() {
      try {
        const response = await fetch(
          `${API_URL}/api/academics/subjects/?exam=jamb`
        );

        if (!response.ok) {
          throw new Error("Unable to load JAMB subjects.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response from the server.");
        }

        setSubjects(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadSubjects();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black text-blue-600">
            Examora<span className="text-amber-500">.</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Home
          </Link>
        </nav>
      </header>

      <section className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-4 py-2 text-sm text-blue-300">
            <GraduationCap size={17} />
            JAMB UTME Preparation
          </div>

          <h1 className="mt-7 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Your journey to university admission starts here.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Build your confidence with organised subject practice,
            examination simulations and a smarter approach to learning.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#subjects"
              className="rounded-xl bg-blue-600 px-7 py-4 font-bold text-white hover:bg-blue-700"
            >
              Explore subjects <ArrowRight className="ml-2 inline" size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 sm:grid-cols-3">
        {[
          {
            icon: BookOpen,
            title: "Subject Practice",
            description: "Organise your preparation by subject and topic.",
          },
          {
            icon: Clock,
            title: "CBT Simulator",
            description: "Prepare for timed computer-based examinations.",
          },
          {
            icon: Target,
            title: "Performance Tracking",
            description: "Monitor your progress as you practise.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border bg-white p-6"
            >
              <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                <Icon size={24} />
              </div>

              <h2 className="mt-5 text-lg font-bold text-slate-900">
                {item.title}
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      <section id="subjects" className="mx-auto max-w-7xl px-6 py-12">
        <div>
          <p className="font-bold uppercase tracking-widest text-blue-600">
            JAMB question bank
          </p>

          <h2 className="mt-3 text-3xl font-black text-slate-900">
            Explore subjects
          </h2>

          <p className="mt-3 text-slate-600">
            Choose a subject to explore its preparation materials.
          </p>
        </div>

        {loading && (
          <p className="mt-8 text-slate-600">
            Loading JAMB subjects...
          </p>
        )}

        {error && (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && subjects.length === 0 && (
          <p className="mt-8 text-slate-600">
            No JAMB subjects are available yet.
          </p>
        )}

        {!loading && !error && subjects.length > 0 && (
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, index) => (
              <Link
                key={subject.id}
                href={`/subjects/${subject.id}`}
                className="flex items-center justify-between rounded-2xl border bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    {index === 1 ? (
                      <Calculator size={21} />
                    ) : (
                      <BookOpen size={21} />
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {subject.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Explore questions and practice
                    </p>
                  </div>
                </div>

                <ArrowRight size={18} className="text-slate-400" />
              </Link>
            ))}
          </div>
        )}
      </section>

      <footer className="mt-16 bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Examora. Prepare smarter. Perform better.
      </footer>
    </main>
  );
}

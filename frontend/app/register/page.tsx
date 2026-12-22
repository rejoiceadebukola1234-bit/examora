

"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { registerStudent } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData(event.currentTarget);

    const full_name = String(formData.get("full_name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    try {
      await registerStudent({
        full_name,
        email,
        password,
      });

      setSuccess("Your account has been created successfully!");
      event.currentTarget.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen bg-slate-50">
      <section className="hidden flex-1 flex-col justify-between bg-slate-950 p-12 text-white lg:flex">
        <Link href="/" className="text-3xl font-black">
          Examora<span className="text-amber-500">.</span>
        </Link>

        <div className="max-w-lg">
          <GraduationCap size={48} className="text-blue-400" />
          <h1 className="mt-8 text-5xl font-black leading-tight">
            Your next chapter starts with preparation.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Join Examora and build a smarter approach to your examinations.
          </p>
        </div>

        <p className="text-sm text-slate-400">
          Prepare smarter. Perform better.
        </p>
      </section>

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>

          <div className="mb-8 lg:hidden">
            <Link href="/" className="text-3xl font-black text-blue-600">
              Examora<span className="text-amber-500">.</span>
            </Link>
          </div>

          <p className="font-bold uppercase tracking-widest text-blue-600">
            Create your account
          </p>

          <h2 className="mt-3 text-3xl font-black text-slate-900">
            Join Examora
          </h2>

          <p className="mt-3 text-slate-500">
            Create your student account to begin your preparation journey.
          </p>

          <form onSubmit={handleRegister} className="mt-9 space-y-5">
            <div>
              <label htmlFor="fullname" className="mb-2 block text-sm font-semibold text-slate-700">
                Full name
              </label>
              <div className="relative">
                <User size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="fullname"
                  name="full_name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                Email address
              </label>
              <div className="relative">
                <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <Lock size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Use at least 8 characters.
              </p>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                {success} You can now log in.
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-blue-600 hover:underline">
              Log in
            </Link>
          </p>

          <p className="mt-10 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Examora. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}

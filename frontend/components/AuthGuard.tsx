
"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getStudentProfile } from "../lib/api";

type AuthGuardProps = {
  children: ReactNode;
};

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifyStudent() {
      const token = sessionStorage.getItem("examora_access");

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        await getStudentProfile(token);

        if (active) {
          setAuthorized(true);
        }
      } catch {
        sessionStorage.removeItem("examora_access");
        sessionStorage.removeItem("examora_refresh");

        router.replace("/login");
      }
    }

    verifyStudent();

    return () => {
      active = false;
    };
  }, [router]);

  if (!authorized) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">
            Verifying your Examora account...
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}

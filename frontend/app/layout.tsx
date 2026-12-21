
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Examora | Prepare Smarter. Perform Better.",
    template: "%s | Examora",
  },
  description:
    "Prepare for JAMB and WAEC with Examora. Practise questions, take mock examinations, and track your learning progress.",
  applicationName: "Examora",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

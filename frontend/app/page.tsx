import React from "react";
import Link from "next/link";

export default async function Home() {
  let status = "⏳ Checking backend connection...";
  let isOnline = false;

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    const res = await fetch(`${apiUrl}/health`, {
      cache: "no-store",
    });
    if (res.ok) {
      status = "API Live Connected";
      isOnline = true;
    } else {
      status = `API Error (${res.status})`;
    }
  } catch {
    status = "Backend Local Offline (dotnet run to connect)";
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      {/* Status Pill */}
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#cccccc]">
        <span
          className={`h-2 w-2 rounded-full ${
            isOnline ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
          }`}
        />
        <span>{status}</span>
      </div>

      {/* Hero Section */}
      <div className="max-w-4xl">
        <h1 className="font-hero tracking-tight text-white">
          Architecting resilient backend systems & scalable cloud platforms.
        </h1>
        <p className="mt-6 font-lead max-w-2xl text-[#cccccc]">
          Backend & DevOps Engineer focused on ASP.NET Core microservices, distributed PostgreSQL databases, and high-performance engineering.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/projects" className="btn-action-blue">
            Explore Projects
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Read Articles
          </Link>
        </div>
      </div>
    </div>
  );
}

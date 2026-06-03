"use client";

export default function ErrorPage() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-red-500">
          Something went wrong
        </h1>

        <p className="mt-3 text-slate-400">
          Failed to load dashboard data.
        </p>
      </section>
    </main>
  );
}
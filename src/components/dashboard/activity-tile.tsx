"use client";

export default function ActivityTile() {
  const blocks = Array.from({ length: 42 });

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 h-full">
      <div className="mb-5">
        <h3 className="font-semibold text-lg">
          Learning Activity
        </h3>

        <p className="text-slate-400 text-sm">
          Last 30 Days
        </p>

        <div className="mt-3">
          <span className="text-3xl font-bold">
            89%
          </span>

          <span className="text-slate-400 ml-2">
            Consistency Score
          </span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {blocks.map((_, i) => (
          <div
            key={i}
            className={`h-7 w-7 rounded-md ${
              i % 4 === 0
                ? "bg-blue-500"
                : i % 3 === 0
                ? "bg-blue-400"
                : "bg-slate-700"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
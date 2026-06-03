export default function Loading() {
  return (
    <div className="p-10">
      <div className="animate-pulse space-y-4">
        <div className="h-32 bg-slate-800 rounded-3xl" />
        <div className="h-40 bg-slate-800 rounded-3xl" />
        <div className="h-40 bg-slate-800 rounded-3xl" />
      </div>
    </div>
  );
}
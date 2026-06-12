export function SkeletonCard() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="h-11 w-11 animate-pulseSoft rounded-full bg-slate-200" />
      <div className="mt-5 h-5 w-4/5 animate-pulseSoft rounded bg-slate-200" />
      <div className="mt-3 h-4 w-2/3 animate-pulseSoft rounded bg-slate-100" />
      <div className="mt-6 h-4 w-1/2 animate-pulseSoft rounded bg-slate-200" />
    </div>
  );
}

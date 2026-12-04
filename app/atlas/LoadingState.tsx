export default function LoadingState({ label }: { label: string }) {
  return (
    <main className="atlas-page" aria-busy="true" aria-label={`Loading ${label}`}>
      <span className="sr-only" role="status">Loading {label}</span>
      <div className="atlas-page-lead">
        <div className="w-full">
          <div className="atlas-skeleton h-3 w-28 rounded-full" />
          <div className="atlas-skeleton mt-5 h-16 w-4/5 rounded-xl sm:h-24" />
        </div>
        <div className="atlas-skeleton h-14 w-full rounded-xl" />
      </div>
      <div className="atlas-skeleton aspect-[16/7] w-full rounded-[4px_36px_4px_4px]" />
      <div className="mt-10 space-y-4">
        <div className="atlas-skeleton h-5 w-full rounded-full" />
        <div className="atlas-skeleton h-5 w-5/6 rounded-full" />
        <div className="atlas-skeleton h-5 w-2/3 rounded-full" />
      </div>
    </main>
  );
}

export default function InsightsLoading() {
  return (
    <div className="container-wide section-padding">
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-48 animate-pulse rounded-2xl bg-surface" />
        ))}
      </div>
    </div>
  );
}

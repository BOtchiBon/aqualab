export default function ProductsLoading() {
  return (
    <div className="container-wide section-padding">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-80 animate-pulse rounded-2xl bg-surface"
          />
        ))}
      </div>
    </div>
  );
}

export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl shadow-soft animate-pulse">
      <div className="h-28 bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
        <div className="h-4 bg-gray-200 rounded w-2/3" />
        <div className="flex gap-3 pt-3">
          <div className="h-9 bg-gray-200 rounded w-full" />
          <div className="h-9 bg-gray-200 rounded w-16" />
        </div>
      </div>
    </div>
  );
}

'use client';

export default function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="border rounded-lg shadow p-4 bg-white">
          <div className="h-5 bg-gray-300 rounded w-1/3 mb-3" />
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
          <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4" />

          <div className="space-y-2">
            {[...Array(3)].map((_, j) => (
              <div key={j} className="h-3 bg-gray-200 rounded" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

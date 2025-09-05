export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-md px-4">
        {/* Header skeleton */}
        <div className="text-center space-y-3">
          <div className="h-8 bg-surface rounded w-32 mx-auto"></div>
          <div className="h-4 bg-surface rounded w-48 mx-auto"></div>
          <div className="flex justify-center gap-2">
            <div className="h-6 bg-surface rounded w-16"></div>
            <div className="h-6 bg-surface rounded w-20"></div>
            <div className="h-6 bg-surface rounded w-18"></div>
          </div>
        </div>
        
        {/* Search skeleton */}
        <div className="h-12 bg-surface rounded-lg"></div>
        
        {/* Stats grid skeleton */}
        <div className="grid grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-20 bg-surface rounded-lg"></div>
          ))}
        </div>
        
        {/* Content skeleton */}
        <div className="space-y-3">
          <div className="h-6 bg-surface rounded w-40"></div>
          <div className="h-32 bg-surface rounded-lg"></div>
          <div className="h-32 bg-surface rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}

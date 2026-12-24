// Skeleton loaders — shimmering placeholders shown while content (pages, images, data) loads.
// Uses the `.skeleton` shimmer class from styles/index.css.

export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`skeleton rounded-lg ${className}`} />
}

// A card-shaped placeholder (icon, title, two lines of text)
export function SkeletonCard({ className = '' }) {
  return (
    <div aria-hidden="true" className={`glass rounded-xl p-6 ${className}`}>
      <Skeleton className="w-12 h-12 rounded-xl" />
      <Skeleton className="h-5 w-2/3 mt-5" />
      <Skeleton className="h-3 w-1/3 mt-3" />
      <Skeleton className="h-3 w-full mt-5" />
      <Skeleton className="h-3 w-5/6 mt-2" />
    </div>
  )
}

// Full-page placeholder used while a page's code is loading (matches PageHero + a card grid)
export function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading page" className="bg-bg min-h-screen">
      <div className="min-h-[42vh] flex flex-col items-center justify-center gap-4 px-4 border-b border-olive/10"
        style={{ background: 'linear-gradient(160deg, #FCFCEC 0%, #F8F8DC 50%, #EFEFC8 100%)' }}
      >
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-12 w-[min(32rem,85%)]" />
        <Skeleton className="h-4 w-[min(26rem,70%)]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-8 w-72 max-w-full mt-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  )
}

"use client";

export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(8)].map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          {/* Cover Skeleton */}
          <div className="h-64 shimmer"></div>

          {/* Content Skeleton */}
          <div className="p-5 space-y-3">
            {/* Badge Skeleton */}
            <div className="flex gap-2">
              <div className="h-6 w-20 shimmer rounded-full"></div>
              <div className="h-6 w-16 shimmer rounded-full"></div>
            </div>

            {/* Title Skeleton */}
            <div className="space-y-2">
              <div className="h-5 shimmer rounded w-3/4"></div>
              <div className="h-5 shimmer rounded w-1/2"></div>
            </div>

            {/* Author Skeleton */}
            <div className="h-4 shimmer rounded w-1/3"></div>

            {/* Description Skeleton */}
            <div className="space-y-2">
              <div className="h-3 shimmer rounded"></div>
              <div className="h-3 shimmer rounded"></div>
              <div className="h-3 shimmer rounded w-2/3"></div>
            </div>

            {/* Tags Skeleton */}
            <div className="flex gap-2">
              <div className="h-6 w-16 shimmer rounded"></div>
              <div className="h-6 w-20 shimmer rounded"></div>
              <div className="h-6 w-16 shimmer rounded"></div>
            </div>

            {/* Footer Skeleton */}
            <div className="flex justify-between pt-4 border-t border-gray-100">
              <div className="h-4 w-20 shimmer rounded"></div>
              <div className="h-4 w-8 shimmer rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

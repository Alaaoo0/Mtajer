export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Navbar Skeleton */}
      <div className="bg-white h-20 w-full shadow-sm animate-pulse flex items-center px-4">
        <div className="w-32 h-8 bg-gray-200 rounded-md"></div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Banner Skeleton */}
        <div className="w-full h-64 md:h-80 bg-gray-200 rounded-3xl animate-pulse mb-8"></div>

        {/* Products Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm animate-pulse">
              <div className="bg-gray-200 w-full aspect-square rounded-xl mb-4"></div>
              <div className="bg-gray-200 h-4 w-3/4 rounded mb-2"></div>
              <div className="bg-gray-200 h-4 w-1/2 rounded mb-4"></div>
              <div className="bg-gray-200 h-10 w-full rounded-lg"></div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

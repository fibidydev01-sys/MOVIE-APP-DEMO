// ============================================================
// GLOBAL LOADING STATE
// ============================================================

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-[#E50914]/30 rounded-full" />
          <div className="absolute inset-0 border-4 border-transparent border-t-[#E50914] rounded-full animate-spin" />
        </div>
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    </div>
  );
}
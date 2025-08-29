// app/loading.tsx
"use client";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-4">
          <p className="text-gray-700 font-medium">Loading, please wait...</p>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-indigo-600 h-2.5 rounded-full animate-pulse"
            style={{ width: "70%" }}
          />
        </div>
      </div>
    </div>
  );
}

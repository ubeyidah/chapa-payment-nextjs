"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

type ErrorProps = {
  error: Error;
  reset: () => void; // Next.js provides this to reset the error boundary
};

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          Something went wrong ❌
        </h1>
        <p className="text-gray-700 mb-6">
          An unexpected error occurred. Don't worry, you can try again.
        </p>

        <Button className="w-full" onClick={() => reset()}>
          Try Again
        </Button>
      </div>
    </div>
  );
}

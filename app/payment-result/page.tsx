import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PaymentSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Payment Successful ✅
        </h1>
        <p className="text-gray-700 mb-6">
          Thank you for your purchase! Your transaction has been completed
          successfully.
        </p>

        <Link href="/">
          <Button className="w-full">Go Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}

export interface Transaction {
  status: "success" | "failed" | "pending"; // add others if needed
  ref_id: string;
  type: "API" | "WEB" | string;
  created_at: string; // ISO date string
  currency: string; // e.g., "ETB"
  amount: string; // stored as string in response, can convert to number
  charge: string; // same as above
  first_name: string;
  last_name: string;
  mobile: string;
  email: string;
  payment_method: string; // e.g., "test", "card", "mobile"
}

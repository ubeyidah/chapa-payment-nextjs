import TransactionTable from "@/components/transaction-table";
import React, { Suspense } from "react";

const page = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <TransactionTable />
      </Suspense>
    </div>
  );
};

export default page;

import ProductCard from "@/components/product-card";
import { Product } from "@/types/product";
import React from "react";

const page = async () => {
  const res = await fetch("https://jsonfakery.com/products/paginated");
  const products = await res.json();
  return (
    <main className="p-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 ">
        {products.data.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default page;

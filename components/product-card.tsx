"use client";
import { Product } from "@/types/product";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const ProductCard = ({ product }: { product: Product }) => {
  const [pending, setPending] = useState(false);
  const sleep = async () => new Promise((r) => setTimeout(r, 1000));
  const handleCheckout = async () => {
    try {
      setPending(true);
      const res = await fetch("/api/checkout", {
        method: "POST",
        body: JSON.stringify({ price: product.price, currency: "ETB" }),
      });
      const data = await res.json();
      console.log(data);

      if (data.success) {
        window.location.href = data.data.url;
      }
    } catch (error) {
      console.log(error);
    } finally {
      setPending(false);
    }
  };
  return (
    <Card className="w-full shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition p-2">
      {/* Product Image */}
      <div>
        <Image
          src={product.image || ""}
          alt={product.name}
          width={400}
          height={400}
          className="rounded-xl w-full aspect-video object-cover"
        />
      </div>

      {/* Product Details */}
      <CardHeader className="!px-2">
        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-gray-700 text-sm line-clamp-3">
          {product.description}
        </p>
      </CardHeader>

      <CardContent className="space-y-3 !px-2">
        <p className="text-xs text-gray-400">By {product.manufacturer}</p>

        {/* Price */}
        <p className="text-lg font-semibold text-purple-600">
          {new Intl.NumberFormat("am-ET", {
            style: "currency",
            currency: "ETB",
            minimumFractionDigits: 2,
          }).format(product.price)}
        </p>
      </CardContent>

      {/* Checkout Button */}
      <CardFooter className="!px-2 mt-auto pb-2">
        <Button className="w-full" disabled={pending} onClick={handleCheckout}>
          {pending ? "Processing..." : "Checkout"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;

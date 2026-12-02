"use client";

import { useEffect, useState } from "react";
import { title } from "@/components/primitives";
import { Button, Card, Input } from "@heroui/react";
import Link from "next/link";
import { Product, searchProducts } from "@/services/products-service";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    searchProducts(query)
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, [query]);

  return (
    <section className="flex flex-col items-center justify-center gap-10 py-8 md:py-10">
      <div className="inline-block max-w-lg text-center justify-center">
        <h1 className={title()}>Catálogo de&nbsp;</h1>
        <h1 className={title({ color: "green" })}>Productos</h1>
      </div>

      <div className="w-full max-w-xl px-4 flex items-center gap-3">
        <Input
          placeholder="Buscar producto por nombre o marca..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full"
        />
        <Link href="/dashboard/products">
    <Button variant="primary">Administrar</Button>
  </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {products.map((product) => (
          <Link href={`/products/${product.id}`} key={product.id} className="w-full">
            <Card className="w-full bg-white border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4 flex justify-center items-center bg-blue-100/50 w-full">
                <img
                  alt={product.name}
                  className="w-full object-contain h-50 rounded-xl"
                  src={product.cover}
                />
              </div>

              <div className="flex flex-col items-start gap-2 p-4 text-left w-full border-t border-gray-100">
                <h3 className="text-md font-bold text-slate-800 line-clamp-2">
                  {product.name}
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-green-600">
                    ${product.price} {product.currency}
                  </span>
                </div>

                <div className="flex items-center gap-1 mt-1">
                  <span className="text-yellow-400 text-sm">⭐</span>
                  <span className="text-sm font-medium text-gray-600">{product.rating}</span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
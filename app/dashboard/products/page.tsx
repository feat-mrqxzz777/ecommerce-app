"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  Product,
  getProducts,
  deleteProduct,
} from "@/services/products-service";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = () => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar este producto de Supabase?")) return;
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Administración de Productos</h1>
        <Link href="/dashboard/products/new">
          <Button variant="primary">+ Agregar Nuevo Producto</Button>
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="border border-default-200 p-4 rounded-xl flex items-center justify-between"
          >
            <div>
              <h2 className="font-bold text-lg">{product.name}</h2>
              <p className="text-sm text-default-500">
                {product.brand} — ${product.price} {product.currency} (Stock:{" "}
                {product.stock})
              </p>
            </div>

            <div className="flex gap-2">
              <Link href={`/dashboard/products/${product.id}/edit`}>
                <Button size="sm" variant="secondary">
                  Editar
                </Button>
              </Link>
              <Button
                size="sm"
                variant="danger"
                onPress={() => handleDelete(product.id)}
              >
                Eliminar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
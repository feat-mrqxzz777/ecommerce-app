"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Product } from "@/services/products-service";

export function ProductForm({ product }: { product: Product }) {
  const router = useRouter();
  const isEditing = product.id > 0;

  const [formData, setFormData] = useState({
    name: product.name || "",
    description: product.description || "",
    brand: product.brand || "",
    cover: product.cover || "",
    price: product.price || 0,
    currency: product.currency || "MXN",
    stock: product.stock || 0,
    rating: product.rating || 5,
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = isEditing
        ? `/api/products/${product.id}`
        : "/api/products";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
  ...formData,
  images: product.images || [],
  price: Number(formData.price),
  stock: Number(formData.stock),
  rating: Number(formData.rating),
}),
      });

      if (!response.ok) {
        throw new Error("Error al guardar el producto");
      }

      router.push("/dashboard/products");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Hubo un error al guardar en Supabase");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">
        {isEditing ? "Editar Producto" : "Nuevo Producto"}
      </h1>

      <div>
        <label className="block text-sm mb-1">Nombre del Producto</label>
        <Input
          required
          placeholder="Ej. Audífonos Gamer"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Descripción</label>
        <Input
          required
          placeholder="Detalles del producto..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Marca</label>
        <Input
          required
          placeholder="Ej. Sony, Logitech"
          value={formData.brand}
          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Precio</label>
          <Input
            required
            type="number"
            value={String(formData.price)}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Stock</label>
          <Input
            required
            type="number"
            value={String(formData.stock)}
            onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm mb-1">URL de la Imagen (cover)</label>
        <Input
          required
          placeholder="https://..."
          value={formData.cover}
          onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" isDisabled={loading}>
          {loading ? "Guardando..." : "Guardar Producto"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onPress={() => router.push("/dashboard/products")}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
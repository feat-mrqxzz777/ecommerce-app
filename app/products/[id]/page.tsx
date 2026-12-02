import { getProductById } from "@/app/api/products/dataSource";
import { Button } from "@heroui/react";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Leemos el ID de la URL
  const { id } = await params;

  // Consultamos el producto desde la API
  const product = await getProductById(Number(id));

  if (!product) {
    return <h1 className="text-center text-2xl mt-10">Producto no encontrado</h1>;
  }

  return (
    <div className="max-w-5xl mx-auto p-8 flex flex-col md:flex-row gap-10 mt-10">
      {/* Columna Izquierda: Imagen del producto */}
      <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50 rounded-2xl p-6 border border-gray-100">
        <img
          src={product.cover}
          alt={product.name}
          className="max-h-100 object-contain"
        />
      </div>

      {/* Columna Derecha: Información del producto */}
      <div className="w-full md:w-1/2 flex flex-col justify-center gap-4 text-left">
        <p className="text-sm text-white font-semibold tracking-wider uppercase">
          {product.brand}
        </p>
        <h1 className="text-3xl font-bold">
          {product.name}
        </h1>
        <p className="text-2xl text-green-600 font-bold mt-2">
          ${product.price} {product.currency}
        </p>

        <p className="text-gray-600 leading-relaxed mt-4">
          {product.description}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
          <span className="text-sm text-gray-500">{product.rating} de calificación</span>
        </div>

        <p className="text-sm text-gray-400 mb-6">
          Disponibles: {product.stock} unidades
        </p>

        <Button className="bg-blue-600 text-white font-bold py-2 px-4 rounded-xl">
          Añadir al carrito
        </Button>
      </div>
    </div>
  );
}
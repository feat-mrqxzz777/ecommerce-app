import { getProductById } from "@/app/api/products/dataSource";
import { ProductForm } from "../../components/productform";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(Number(id));

  if (!product) {
    return <p className="p-6 text-center">Producto no encontrado</p>;
  }

  return <ProductForm product={product} />;
}
import { Product } from "@/services/products-service";
import { ProductForm } from "../components/productform";

export default function NewProductPage() {
  const emptyProduct: Product = {
    id: 0,
    name: "",
    description: "",
    brand: "",
    cover: "",
    rating: 5,
    images: [],
    price: 0,
    currency: "MXN",
    stock: 0,
  };

  return <ProductForm product={emptyProduct} />;
}
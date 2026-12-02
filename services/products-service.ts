export interface Product {
  id: number;
  name: string;
  description: string;
  brand: string;
  images: string[];
  cover: string;
  price: number;
  currency: string;
  stock: number;
  rating: number;
}

const API_BASE_URL = "/api";

function getApiUrl(path: string): string {
  if (!API_BASE_URL) {
    throw new Error("Falta ruta base de la API");
  }
  return `${API_BASE_URL.replace(/\/$/, "")}${path}`;
}

// Consumir el endpoint GET: /api/products
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(getApiUrl("/products"), {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Error al obtener productos: ${response.status}`);
  }
  return (await response.json()) as Product[];
}

// Leer un producto por ID desde el backend
export async function getProductByID(id: number): Promise<Product | null> {
  const response = await fetch(getApiUrl(`/products/${id}`), {
    cache: "no-store",
  });

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Error al obtener producto: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? (data[0] ?? null) : data;
}

// Eliminar un producto por ID
export async function deleteProduct(id: number) {
  const response = await fetch(getApiUrl(`/products/${id}`), {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Error para eliminar producto");
  }
  return response.json();
}

// Buscar productos por coincidencia en nombre o marca (?q=)
export async function searchProducts(query: string = ""): Promise<Product[]> {
  const response = await fetch(
    getApiUrl(`/products?q=${encodeURIComponent(query)}`),
    { cache: "no-store" }
  );
  if (!response.ok) {
    throw new Error("Error en la búsqueda");
  }
  return (await response.json()) as Product[];
}
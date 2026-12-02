import "server-only";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { Product } from "@/services/products-service";

export async function getAllProducts(): Promise<Product[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("Products")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("Error al obtener productos:", error.message);
    return [];
  }
  return data as Product[];
}

export async function searchProductsDB(query: string): Promise<Product[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("Products")
    .select("*")
    .or(`name.ilike.%${query}%,brand.ilike.%${query}%`)
    .order("id", { ascending: true });

  if (error) {
    console.error("Error al buscar productos:", error.message);
    return [];
  }
  return data as Product[];
}

export async function getProductById(id: number): Promise<Product | null> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("Products")
    .select("*")
    .eq("id", Number(id))
    .single();

  if (error || !data) {
    return null;
  }
  return data as Product;
}

export async function addProduct(productData: any) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { id, ...cleanData } = productData;

  const { data, error } = await supabase
    .from("Products")
    .insert([cleanData])
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function updateProduct(id: number, productData: any) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { id: _ignored, ...cleanData } = productData;

  const { data, error } = await supabase
    .from("Products")
    .update(cleanData)
    .eq("id", Number(id))
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function deleteProductById(id: number) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase
    .from("Products")
    .delete()
    .eq("id", Number(id));

  if (error) {
    throw new Error(error.message);
  }
  return true;
}
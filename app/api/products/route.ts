import { NextResponse } from "next/server";
import {
  getAllProducts,
  searchProductsDB,
  addProduct,
} from "./dataSource";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    const products = q ? await searchProductsDB(q) : await getAllProducts();
    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Error al obtener productos" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newProduct = await addProduct(body);
    return NextResponse.json(
      { message: "Producto agregado con éxito", data: newProduct },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Error al guardar el producto" },
      { status: 500 }
    );
  }
}
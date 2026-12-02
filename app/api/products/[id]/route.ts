import { NextResponse } from "next/server";
import {
  getProductById,
  updateProduct,
  deleteProductById,
} from "../dataSource";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await getProductById(Number(id));

    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }
    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Error al obtener el producto" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updated = await updateProduct(Number(id), body);
    return NextResponse.json({
      message: "Producto actualizado correctamente",
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Error al actualizar el producto" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteProductById(Number(id));
    return NextResponse.json({ message: "Producto eliminado correctamente" });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Error al eliminar el producto" },
      { status: 500 }
    );
  }
}
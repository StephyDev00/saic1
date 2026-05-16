import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";
import type { Product } from "@/types";

export function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return params.then(({ id }) => {
    const db = getDb();
    const product = db
      .prepare("SELECT * FROM products WHERE id = ?")
      .get(id) as Product | undefined;

    if (!product) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  });
}

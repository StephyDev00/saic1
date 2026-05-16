import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";
import type { Product } from "@/types";

export function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const db = getDb();

  const products: Product[] =
    category && category !== "All"
      ? (db
          .prepare("SELECT * FROM products WHERE category = ?")
          .all(category) as Product[])
      : (db.prepare("SELECT * FROM products").all() as Product[]);

  return NextResponse.json(products);
}

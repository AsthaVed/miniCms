import { NextResponse } from "next/server";
import { content } from "@/lib/store";
import { revalidatePath } from "next/cache";

export async function POST() {
  const updated = content();

  revalidatePath("/posts");

  return NextResponse.json({
    message: "Updated + revalidated /posts",
    version: updated.version,
  });
}

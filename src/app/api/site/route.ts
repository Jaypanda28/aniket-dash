import { NextResponse } from "next/server";
import { getPublicCmsData } from "@/lib/cms";

export async function GET() {
  const data = await getPublicCmsData();
  return NextResponse.json(data);
}

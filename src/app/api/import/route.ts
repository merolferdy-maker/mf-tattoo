import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const userId = await requireUser();
  const body = await req.json();
  const mapping: Record<string, string> = {
    machines: "machine",
    machinePresets: "machinePreset",
    inkProducts: "inkProduct",
    washCollections: "washCollection",
    washRecipes: "washRecipe",
    cartridges: "cartridge",
    consumables: "consumable",
    suppliers: "supplier",
    technicalNotes: "technicalNote",
    sessionLogs: "sessionLog",
  };
  let count = 0;
  for (const [key, model] of Object.entries(mapping)) {
    const arr = body[key];
    if (!Array.isArray(arr)) continue;
    for (const item of arr) {
      const { id, userId: _u, createdAt, updatedAt, ...rest } = item;
      try {
        await (prisma as any)[model].create({ data: { ...rest, userId } });
        count++;
      } catch (e) {
        // skip
      }
    }
  }
  return NextResponse.json({ imported: count });
}

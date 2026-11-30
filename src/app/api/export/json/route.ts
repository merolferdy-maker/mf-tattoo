import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const userId = await requireUser();
  const data: any = {};
  const models = ["machine","machinePreset","inkProduct","inkBatch","washCollection","washRecipe","washShade","cartridge","consumable","supplier","stockMovement","technicalNote","sessionLog"];
  for (const m of models) {
    const key = m + "s";
    data[key] = await (prisma as any)[m].findMany({ where: { userId } });
  }
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=backup.json",
    },
  });
}

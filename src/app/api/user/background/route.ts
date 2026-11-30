import { getUserBackground } from "@/actions/settings";

export async function GET() {
  try {
    const backgroundImage = await getUserBackground();
    return Response.json({ backgroundImage });
  } catch {
    return Response.json({ backgroundImage: null });
  }
}
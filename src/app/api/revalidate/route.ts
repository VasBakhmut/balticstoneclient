import { revalidatePath } from "next/cache";
import { timingSafeEqual } from "node:crypto";
import { services, projects } from "@/lib/content";
export const runtime = "nodejs";
const paths = new Set([
  "/",
  "/projects",
  ...projects.map((p) => `/projects/${p.slug}`),
  "/services",
  "/stone",
  "/about",
  "/contact",
  ...services.map((s) => `/services/${s.slug}`),
]);
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret)
    return Response.json(
      { error: "Revalidation is not configured" },
      { status: 503 },
    );
  const received = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  )
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const path =
    typeof body === "object" && body !== null && "path" in body
      ? body.path
      : undefined;
  if (typeof path !== "string" || !paths.has(path))
    return Response.json({ error: "Unknown content path" }, { status: 400 });
  revalidatePath(path);
  return Response.json({ revalidated: true, path });
}

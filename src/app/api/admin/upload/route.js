import { NextResponse } from "next/server";
import { isAdmin } from "../../../lib/adminAuth";
import { saveFile, StoreError } from "../../../lib/postStore";
import { slugify } from "../../../lib/markdown";

const MAX_BYTES = 2 * 1024 * 1024;

// Filtypen afgøres af indholdet, ikke af navnet
const typeOf = (b) => {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return "webp";
  return null;
};

export async function POST(req) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Log ind igen" }, { status: 401 });
  try {
    const file = (await req.formData()).get("file");
    if (!file || typeof file === "string") return NextResponse.json({ error: "Vælg et billede" }, { status: 400 });
    if (file.size > MAX_BYTES) return NextResponse.json({ error: "Billedet må højst fylde 2 MB" }, { status: 413 });
    const data = Buffer.from(await file.arrayBuffer());
    const ext = typeOf(data);
    if (!ext) return NextResponse.json({ error: "Kun JPG, PNG eller WebP" }, { status: 415 });
    const name = `${slugify(file.name.replace(/\.[^.]+$/, "")).slice(0, 60) || "billede"}-${Date.now().toString(36)}.${ext}`;
    await saveFile(`public/blog/${name}`, data, "", `Blog: nyt billede ${name}`);
    return NextResponse.json({ path: `/blog/${name}` });
  } catch (error) {
    if (!(error instanceof StoreError)) console.error("Upload:", error);
    return NextResponse.json({ error: error instanceof StoreError ? error.message : "Upload fejlede" }, { status: error.status || 500 });
  }
}

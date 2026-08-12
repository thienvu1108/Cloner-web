import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { persist } from "@/lib/persist";
import { slugify } from "@/lib/validate";

const MAX_BYTES = 5 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};

export async function POST(request: Request) {
  let file: File | null = null;
  try {
    const form = await request.formData();
    const entry = form.get("file");
    file = entry instanceof File ? entry : null;
  } catch {
    return NextResponse.json({ error: "Invalid upload." }, { status: 400 });
  }

  if (!file) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const extension = EXTENSIONS[file.type];
  if (!extension) {
    return NextResponse.json(
      { error: `Unsupported type "${file.type}". Use JPG, PNG, WebP, GIF, AVIF or SVG.` },
      { status: 415 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: `File is ${(file.size / 1024 / 1024).toFixed(1)} MB. The limit is 5 MB.` },
      { status: 413 }
    );
  }

  const baseName =
    slugify(file.name.replace(/\.[^.]+$/, "")) || "upload";
  const fileName = `${baseName}-${Date.now().toString(36)}.${extension}`;
  const repoPath = `public/images/uploads/${fileName}`;
  const publicUrl = `/images/uploads/${fileName}`;

  try {
    const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
    const result = await persist({
      changes: [{ path: repoPath, content: base64, encoding: "base64" }],
      message: `content: upload ${fileName} via dashboard`,
    });

    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, url: publicUrl, ...result });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed." },
      { status: 500 }
    );
  }
}

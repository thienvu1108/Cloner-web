import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getBlogIndex, getHome, getPestControl, getSite, getTheme } from "@/lib/cms";
import { persist, toJsonFile } from "@/lib/persist";
import { ValidationError, assertHasKeysOf } from "@/lib/validate";

const TARGETS = {
  site: { path: "content/site.json", load: getSite, label: "Site settings" },
  theme: { path: "content/theme.json", load: getTheme, label: "Theme" },
  home: { path: "content/pages/home.json", load: getHome, label: "Home page" },
  "pest-control": {
    path: "content/pages/pest-control.json",
    load: getPestControl,
    label: "Pest control page",
  },
  blog: { path: "content/pages/blog.json", load: getBlogIndex, label: "Blog page" },
} as const;

type TargetKey = keyof typeof TARGETS;

function isTargetKey(value: unknown): value is TargetKey {
  return typeof value === "string" && value in TARGETS;
}

export async function PUT(request: Request) {
  let body: { target?: unknown; data?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!isTargetKey(body.target)) {
    return NextResponse.json(
      { error: `Unknown target. Expected one of: ${Object.keys(TARGETS).join(", ")}.` },
      { status: 400 }
    );
  }

  const target = TARGETS[body.target];

  try {
    const current = (await target.load()) as unknown as Record<string, unknown>;
    assertHasKeysOf(body.data, current, target.label);

    const result = await persist({
      changes: [{ path: target.path, content: toJsonFile(body.data) }],
      message: `content: update ${target.label.toLowerCase()} via dashboard`,
    });

    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Save failed." },
      { status: 500 }
    );
  }
}

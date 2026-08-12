// Downloads all Orkin homepage assets (Contentful images + favicons) into public/.
// Usage: node scripts/download-assets.mjs
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

const ROOT = process.cwd();
const IMG_DIR = join(ROOT, "public", "images");
const SEO_DIR = join(ROOT, "public", "seo");

// Contentful assets: [remoteUrl, localFilename]. We request webp at a sane width.
const ctf = "https://images.ctfassets.net/7bnun0x6hsse";
const images = [
  [`${ctf}/6XwtuH2nI9Zb4lAVyJgLYc/6dcf8fd95b49d173d6aa77965441b391/An_Orkin_Pro_inspecting_for_termites_in_customers-_front_yard_while_they_stand_on_their_porch.jpg?w=1600&q=80&fm=webp`, "hero-termite.webp"],
  [`${ctf}/4xOmvwbYIdQh0nrcXDvzcT/4badf01e319d6a70e6541c7ce84aeb28/An-Orkin-Pro-inspecting-for-rodents-with-a-flashlight-in-the-basement-of-a-customers-home.jpg?w=1600&q=80&fm=webp`, "hero-rodent.webp"],
  [`${ctf}/2oYHq1NowUgH6t5OBeTYrk/98fd4142fb19a013eb26f99dcab87194/An-Orkin-Pro-greeting-a-customer-at-her-front-door.jpg?w=1600&q=80&fm=webp`, "hero-greeting.webp"],
  [`${ctf}/2DKhUBOs86YtNtcdxK6UMY/9e0e0ad36ee94e2e2494a0ec6b69cde7/Mobile-OrkinStill.webp?w=900&q=80&fm=webp`, "hero-mobile.webp"],
  [`${ctf}/5qiQs8vVlMswCC9T2d4UCC/f9a07e74ab7577c60db1f985137ffe22/New_Truck_Image_2023.jpg?w=900&q=85&fm=webp`, "promo-truck.webp"],
  [`${ctf}/5SJCeZ954QaJF7o0ryXnbu/c9f662be0d349ad24bad4c9a7423782f/RoachCircle-transparent.png?w=600&fm=png`, "promo-roach.png"],
  [`${ctf}/5bvWhZMPHFwdxHI53szbq7/be60412cda73f640671f07a2b232abe6/Three_Orkin_Pros_leaving_their_Orkin_truck_and_walking_to_ta_customer-s_home-600x400.jpg?w=900&q=82&fm=webp`, "service-targeted.webp"],
  [`${ctf}/3DK17N9XkrDXCefWQ7HN9T/f2e7d1360c0b5b891fbdc0d42a0c0ea6/Mosquito_Khaki_1280x720.jpg?w=1000&q=82&fm=webp`, "service-mosquito.webp"],
  [`${ctf}/5Ccmfs6YCnlUe7bUqB88Fm/86eaa0d9b63e21243d380d5598d94689/SoPP_Seasons.png?w=1000&fm=png`, "service-seasons.png"],
  [`${ctf}/XktimkJlxkqWOimu3fKAh/8ae47829e5bfc600be6ee971068c2477/Drywood_Termite_Khaki_1280x720.png?w=1000&fm=png`, "service-termite.png"],
  [`${ctf}/7nQPfzdC9GubbXhiucr5CR/fae8a9eea2e23cf84068a0fe8fd6c08d/featured-service-02-cropped.webp?w=1000&q=82&fm=webp`, "service-home.webp"],
  [`${ctf}/2HO3cvcihfqVdd9Yx4IeRo/7ded13257edbf83efb80284f0dd10307/Orkin_Guarantee.png?w=800&fm=png`, "orkin-guarantee.png"],
  [`${ctf}/5FKkbK6cSAynpJmRkHxcOx/6f1809cf1d99a9cce9800d6ea9e746ed/pest-library-bg-3.webp?w=1800&q=80&fm=webp`, "pest-library-bg.webp"],
];

const favicons = [
  ["https://www.orkin.com/favicon.ico", join(SEO_DIR, "favicon.ico")],
  ["https://www.orkin.com/favicon-32x32.png", join(SEO_DIR, "favicon-32x32.png")],
  ["https://www.orkin.com/favicon-16x16.png", join(SEO_DIR, "favicon-16x16.png")],
  ["https://www.orkin.com/apple-touch-icon.png", join(SEO_DIR, "apple-touch-icon.png")],
];

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

async function fetchToFile(url, outPath) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, buf);
  return buf.length;
}

async function batch(tasks, size = 4) {
  const results = [];
  for (let i = 0; i < tasks.length; i += size) {
    const slice = tasks.slice(i, i + size);
    const settled = await Promise.allSettled(slice.map((t) => t()));
    results.push(...settled);
  }
  return results;
}

const jobs = [
  ...images.map(([url, name]) => async () => {
    const bytes = await fetchToFile(url, join(IMG_DIR, name));
    console.log(`✓ images/${name} (${(bytes / 1024).toFixed(0)}kb)`);
  }),
  ...favicons.map(([url, out]) => async () => {
    const bytes = await fetchToFile(url, out);
    console.log(`✓ ${out.split(/[\\/]/).slice(-2).join("/")} (${(bytes / 1024).toFixed(1)}kb)`);
  }),
];

const results = await batch(jobs, 4);
const failed = results.filter((r) => r.status === "rejected");
console.log(`\nDone. ${results.length - failed.length}/${results.length} succeeded.`);
failed.forEach((f) => console.error("✗", f.reason?.message || f.reason));

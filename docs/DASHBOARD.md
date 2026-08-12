# Dashboard & content system

The site reads all of its text, images and design tokens from JSON files in
`content/`. The dashboard at `/admin` edits those files. Nothing in the
dashboard touches application code.

## Content files

| File | What it controls |
| --- | --- |
| `content/site.json` | Brand name, phone, header menu, footer, social links, default SEO |
| `content/theme.json` | Colours, fonts, heading weight, radius, base text scale |
| `content/pages/home.json` | Every section of `/` |
| `content/pages/pest-control.json` | Every section of `/pest-control` |
| `content/pages/blog.json` | Heading and intro for `/blog` |
| `content/posts/<slug>.json` | One blog post each |

Types live in `src/types/cms.ts`; the loaders are in `src/lib/cms.ts`.

## How a save reaches the live site

1. You press **Save** in the dashboard.
2. The API route validates the payload against the shape of the file it is
   replacing (`src/lib/validate.ts`).
3. `src/lib/persist.ts` picks a destination:
   - **`GITHUB_TOKEN` set** → all changed files go into a single commit via the
     GitHub Git Data API (`src/lib/github.ts`). Vercel sees the push and
     redeploys. Live in roughly a minute.
   - **No token** (typical for `npm run dev`) → files are written straight to
     disk so the dashboard works offline.

One save is always one commit, even when several files change.

## Environment variables

Copy `.env.example` to `.env.local` for local work, and set the same keys in
Vercel → Project → Settings → Environment Variables for production.

| Variable | Required | Notes |
| --- | --- | --- |
| `ADMIN_PASSWORD` | yes | The dashboard password |
| `AUTH_SECRET` | yes | Random 32-byte hex; signs the session cookie |
| `GITHUB_TOKEN` | production | Fine-grained PAT, **Contents: Read and write** on this repo only |
| `GITHUB_OWNER` | production | GitHub username |
| `GITHUB_REPO` | production | Repository name |
| `GITHUB_BRANCH` | no | Defaults to `master` |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical URL, used to resolve Open Graph images |

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Adding a font

`next/font` requires static declarations, so the selectable families are fixed
at build time in `src/lib/fonts.ts`. To add one:

1. Import it from `next/font/google` and declare it at module scope.
2. Add an entry to `FONT_REGISTRY`.
3. Add the family to `GOOGLE_FONTS_PREVIEW` in
   `src/app/admin/(dashboard)/design/page.tsx` so the picker can preview it.

Set `vietnamese: false` for families without Vietnamese glyphs — the dashboard
labels these so you do not pick one by accident.

## Adding a content field

Add the field to the JSON file and to its interface in `src/types/cms.ts`, then
read it in the component. The dashboard form is generated from the JSON itself
(`src/components/admin/JsonEditor.tsx`), so the new field gets an editor
automatically. Field types are inferred from the value and the key name:

- keys matching `image|icon|logo|favicon|cover|src|photo|badge` → image picker
  with upload
- long strings, or keys matching `description|body|answer|desc|text|intro|…` →
  textarea
- booleans → checkbox, numbers → number input, arrays → add/remove/reorder list

## Security notes

- `src/proxy.ts` gates `/admin/*` and `/api/admin/*`; only the login page and
  login endpoint are public.
- The session cookie is HttpOnly, SameSite=Lax and HMAC-signed, valid 12 hours.
- Login attempts are throttled per IP, best-effort (serverless instances do not
  share the counter).
- Post slugs are restricted to `[a-z0-9-]` and local writes are confined to the
  project directory, so neither can escape via `../`.
- Uploads are limited to 5 MB and to image MIME types.

# DENTOPIA — SpriteAI + Sprite Fusion secure gateway

This Worker keeps both provider API keys server-side. GitHub Pages only stores the Worker URL; the browser never receives the upstream Bearer tokens.

## Deploy once from the Cloudflare dashboard

1. Open Cloudflare Dashboard → Workers & Pages → Create → Worker.
2. Name it \`dentopia-sprite-proxy\`.
3. Replace the starter script with \`worker.js\` from this folder and deploy.
4. Open Worker → Settings → Variables and Secrets → Add secret:
   - \`SPRITEAI_API_KEY\` — a freshly rotated SpriteAI.io key with read + generate scopes.
   - \`SPRITE_FUSION_API_KEY\` — a freshly rotated Sprite Fusion key.
5. Save and redeploy if prompted.
6. Copy the Worker URL, for example \`https://dentopia-sprite-proxy.<account>.workers.dev\`.
7. In DENTOPIA Asset Studio → Fábrica de sprites → Motores especializados, paste the Worker URL and click “Verificar conexión”.

Do not paste API keys into the Studio, GitHub, issues, commits, chat, or browser console.

## Routes

- \`GET /health\`: reports whether each secret is configured; never returns a key.
- \`/spriteai/*\`: forwards to \`https://spriteai.io/*\` with \`SPRITEAI_API_KEY\`.
- \`/spritefusion/*\`: forwards to \`https://www.spritefusion.com/api/v1/*\` with \`SPRITE_FUSION_API_KEY\`.
- \`GET /media?url=...\`: downloads images only from SpriteAI/Sprite Fusion domains so the Studio can save them to IndexedDB.

Only the DENTOPIA GitHub Pages origin and localhost development origins are allowed by CORS. If you use a different preview origin, add that exact origin to \`ALLOWED_ORIGINS\` before deploying.

## Current Studio workflow

- SpriteAI: free quote (\`dry_run\`), then explicit confirmation, four Fast pixel-art character candidates at 32 px, job polling and local Concept imports.
- Sprite Fusion: check current credits, then explicit confirmation; generate a 12-image 32 px set. The Attack action uses the selected local reference as an image input and asks the API for a targeted pose edit.
- Generated images are copied into the Studio's IndexedDB. Hosted provider URLs are retained only as provenance metadata; do not rely on them as permanent game assets.

## Costs and cautions

- SpriteAI pricing is account/plan dependent. The Studio asks for a quote before generation; Fast four-design packs are listed at 6 credits in the current API options.
- Sprite Fusion's current API lists 15 credits for a full generate set and 15 for edit; single generate is 3 credits. This Studio action uses the full set to provide enough alternatives.
- Credits are not USD and neither service is guaranteed to remain free. Always inspect your account balance and the confirmation prompt.
- If an API key was pasted into a chat or public place, revoke it and create a replacement before adding it as a Worker secret.

## Official API references

- https://spriteai.io/developers
- https://www.spritefusion.com/docs/pixel-art-generator/api
- https://www.spritefusion.com/docs/pixel-art-generator/api/api-reference

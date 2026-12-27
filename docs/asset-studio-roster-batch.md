# DENTOPIA — MVP Character Generation Batch

**Version:** 1.0  
**Status:** Production briefs preloaded in Asset Studio; images require a configured provider gateway.

## Purpose

Generate the first official DENTOPIA character roster individually. Every character gets its own identity brief and four initial SpriteAI candidates. The images are saved as unapproved Concepts in the local Asset Studio library.

## Canonical MVP roster

| Order | Character | Class | Visual identity |
|---:|---|---|---|
| 1 | Spaghetti | Playable creature | Flexible grouped long pasta strands; the strands form its anatomy. |
| 2 | Ravioli | Playable creature | Low square stuffed-pasta body with scalloped crimped edges. |
| 3 | Fusilli | Playable creature | Compact spiral pasta body with readable helical ridges. |
| 4 | Soldado Tomate | Enemy | Round tomato body, visible green calyx and restrained soldier equipment. |
| 5 | Babosa de Queso | Enemy | Very wide, low cheese-slug body; heavy and defensive. |
| 6 | Duende de Pimienta | Enemy | Small tapered pepper-pod body, agile silhouette and tiny spice pouch. |
| 7 | Rey Albóndiga | Boss | Large spherical meatball creature with a clear crown and short royal cape. |

These briefs follow the existing MVP roster, enemy designs and art direction in `06-mvp-roster.md`, `07-art-direction.md` and `10-enemies-and-bosses.md`.

## Generation sequence

1. Open the Asset Studio and go to **Fábrica de sprites**.
2. Confirm the secure Cloudflare Worker URL and that both provider secrets are configured.
3. Click **Generar candidatos de todo el roster**.
4. The Studio quotes every missing SpriteAI pack first and displays one combined credit estimate. Generation starts only after the user confirms.
5. The Studio requests four 32-pixel pixel-art candidates per character, one character at a time, and stores every returned image as a Concept.
6. In **Character Workshop**, compare candidates and select one visual master per character. Do not approve a design automatically.
7. After a master is selected and reviewed, use Sprite Fusion with that character's master reference to create its Attack pose. Do not generate poses from an unapproved or mismatched reference.

## Consistency rules

- Modern, detailed, colorful pixel art; crisp pixel clusters, no blur and no antialiasing.
- One full-body character per image, front three-quarter view facing right, isolated background.
- Keep species anatomy as the main silhouette; accessories must not hide the species.
- Keep the same face, proportions, palette, material and signature features across poses.
- Neutral and one Attack pose are the minimum useful art set. Damage/Hurt is optional.
- Idle bounce, attack travel, recoil, squash-and-stretch and short victory motion should be programmed where possible instead of drawing long animation strips.
- All generated images remain **Concept / unapproved** until manually reviewed.

## Separate long-term boss

**Spaghetti Monster** is a giant extradimensional final-boss entity. It is not the playable Spaghetti, not a miniature, evolution, relative or member of the same character sheet. It is intentionally excluded from this MVP batch.

## Scope control

Penne, Farfalle, Macaroni and other pasta species can be added as separate character briefs after the seven MVP identities are reviewed. They are not automatically treated as approved canon by this batch.

## Storage and export

The Asset Studio is local-first: generated files are saved into the current browser's IndexedDB. They are not uploaded to the public GitHub repository automatically. Use the Character Workshop's **Export Character Pack ZIP** for each approved character, and use the project **Backup** for the local workspace. Review each provider's commercial-use license before shipping assets.

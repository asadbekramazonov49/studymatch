# Instagram promo reels (@studymatch_live)

Template that made reel #1 (2026-12-23, theme: overview, 14 s).

1. `VITE_DEMO=1 npx vite build --outDir /tmp/demo` and serve it on port 5202.
2. Copy this folder to a temp dir; run `node shots.cjs` (screenshots), `python3 music.py` (original music), `node render.cjs` (1080x1920 mp4).
3. Scenes and texts are the `S` array in `reel.html` (Uzbek, English, Russian).
4. Publish via `public/promo/<name>.mp4` -> https://studymatch.website/promo/<name>.mp4 -> Windsor `instagram_create_video_post`.

Rules: only real site features and facts; no user profiles or personal data; no other people's music, footage or characters.

## Posted
| Date | Theme |
|---|---|
| 2026-12-23 | Overview of all features |
| 2026-12-23 | How-to with Uzbek female voiceover (Gapiring, voice f1, CC BY 4.0: credit required in caption), 32 s |
| 2026-12-24 | SAT word quiz (mitigate, ephemeral, ubiquitous), 16 s |
| 2026-12-26 | Four upcoming deadlines (YYGS, Tech Youth, Stipendium Hungaricum, Mathcamp), 17 s |
| 2026-12-28 | KAIST scholarship, 3D three.js fly-through (tools/promo/kaist3d*, needs npm i three@0.170 and InterDisplay-Black.otf as f.otf), 12 s |
| 2026-12-28 | KAIST again, 3D hard-cut edit (tools/promo/kaist3d-cut.html), 12 s |
| 2026-12-30 | Four early-January deadlines (Duke Kunshan 4, NYUAD 5, Yale YYGS 6, Vienna BioCenter 11), 3D violet/coral with hourglass, globe, towers, books, helix (tools/promo/jan3d.html), 12 s |
| 2026-12-31 | New Year: stop-motion school notebook, "Ertaga boshlayman" crossed out with a 2, page turns to 2027 "Bugun boshladim!" with a 5 (tools/promo/newyear*, 12 fps, daylight, real objects; needs three@0.170 and BadScript/MarckScript ttf), 15 s |
| made 2026-12-31, NOT POSTED YET (waiting for approval) | "Qaysi eshik seniki?": one unbroken flight through six gates, each holding the next world (Samarkand, Türkiye, Hungary, KAIST, Kyoto Amgen, Gates Cambridge), loops; procedural noise, HDR sky lighting, AO, planar reflection, subsurface scattering, light shafts, motion blur, grade (tools/promo/gates*, needs three@0.170, dela.ttf = Dela Gothic One, onest.ttf; `node gates-render.cjs i:3:432 fr 3` for i=0,1,2), 14.4 s |

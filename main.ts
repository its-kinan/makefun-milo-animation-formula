// Milo the Orange Cat and the Rain Lantern — scene-locked animation formula.
// Deterministic: no network, no Date.now(), no randomness, no timestamps.
// Writes one formula text (1-1000 chars) to /output/entry.txt, or to
// ENTRY_OUT when set (used only for local determinism checks).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT = `MILO: RAIN LANTERN FORMULA
H:PROMPT=[MILO]+[ACT]+[SET]+[LIGHT]+[CAM]+[SND]; 16:9,24fps,seed 4177,CFG 7; NEG limbs,warped face,text.
C:MILO=small orange tabby,cream belly,white chest,green eyes,pink nose,round ears,white tail-tip; verbatim in S1-S5; drift=regenerate.
S:rain loop -18dB+lantern hum 220Hz -24dB unbroken S1-S5; piano 72bpm Am, whisper VO; hum +6dB in S5; single mix, all scenes.
T:MJ v7 sheet->Runway Gen-4 img2vid 5s->ElevenLabs 0.3->DaVinci teal-amber Rec709->ProRes 422.
W:sheet>board>clips>lock-check>mix>grade>QC>export.
V:blue rain 6500K vs gold 2700K; slow moves; wide S1,tracking S2,close-up S3,low dolly S4,push-in S5.
S1 Rainy street:MILO under awning, neon puddles.
S2 Alley:MILO trails gold glow, wet cobbles.
S3 Lantern:MILO noses paper lantern, it ignites, gold floods blue.
S4 Carry:MILO bears lantern home, glow trail.
S5 Glow:MILO curls beside lantern, street warms, rain eases; end: gold eyes in gold light.`;

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, TEXT, "utf8");
console.log(`wrote ${TEXT.length} chars to ${out}`);

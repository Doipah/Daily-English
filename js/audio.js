// Recorded voice clips (ElevenLabs, generated once; see scripts/) are named by a hash of the
// exact text, so the app can find the clip for any sentence without a manifest.
export function clip(text) {
  let a = 0x811c9dc5, b = 0x9747b28c;
  for (const ch of text.trim()) {
    const c = ch.codePointAt(0);
    a = Math.imul(a ^ c, 16777619);
    b = Math.imul(b ^ c, 2246822519);
  }
  return `audio/${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}.mp3`;
}

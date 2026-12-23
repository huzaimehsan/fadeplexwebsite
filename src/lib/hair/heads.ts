/** Reads public/media/heads.bin: two head meshes that share one topology, each with a distance field for the hair to rest on. */

export const GRID = { nx: 28, ny: 58, nz: 50, lo: [0, -2.3, -1.45], hi: [1.75, 1.4, 1.45] } as const;
const SCALE = 12000;

export type HeadData = { position: Float32Array; field: Int8Array };
export type Heads = { count: number; index: Uint16Array; eyeStart: number; men: HeadData; women: HeadData };

export async function loadHeads(url: string): Promise<Heads> {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error("heads unavailable");
  const buf = await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const [count, quads, nx, ny, nz, eyeQuads] = new Uint16Array(buf, 0, 6);
  let at = 12;
  const q = new Uint16Array(buf, at, quads * 4);
  at += quads * 8;
  const index = new Uint16Array(quads * 6);
  for (let i = 0; i < quads; i++) index.set([q[i * 4], q[i * 4 + 1], q[i * 4 + 2], q[i * 4], q[i * 4 + 2], q[i * 4 + 3]], i * 6);
  const read = (): HeadData => {
    const raw = new Int16Array(buf.slice(at, at + count * 6));
    at += count * 6;
    const field = new Int8Array(buf.slice(at, at + nx * ny * nz));
    at += nx * ny * nz;
    return { position: Float32Array.from(raw, (v) => v / SCALE), field };
  };
  const men = read();
  const women = read();
  return { count, index, eyeStart: (quads - eyeQuads) * 6, men, women };
}

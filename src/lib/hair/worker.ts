import { grow, type Input } from "./grow";

self.onmessage = (e: MessageEvent<Input & { key: string }>) => {
  const { points, cover } = grow(e.data);
  (self as unknown as Worker).postMessage({ key: e.data.key, points, cover }, [points.buffer, cover.buffer]);
};

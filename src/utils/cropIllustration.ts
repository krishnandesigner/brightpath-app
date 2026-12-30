/**
 * Crops a normalized [ymin, xmin, ymax, xmax] bounding box (0..1000) from an image URL
 * using HTML5 Canvas and returns a clean JPEG data URL for uploading.
 */
export async function cropNormalizedBox(
  imageUrl: string,
  box: [number, number, number, number],
  paddingPct = 15
): Promise<string | null> {
  if (!Array.isArray(box) || box.length !== 4) return null;
  const [rawY1, rawX1, rawY2, rawX2] = box.map((n) => Number(n));
  if ([rawY1, rawX1, rawY2, rawX2].some((n) => Number.isNaN(n))) return null;

  const y1 = Math.max(0, rawY1 - paddingPct);
  const x1 = Math.max(0, rawX1 - paddingPct);
  const y2 = Math.min(1000, rawY2 + paddingPct);
  const x2 = Math.min(1000, rawX2 + paddingPct);
  if (y2 - y1 < 30 || x2 - x1 < 30) return null;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const sx = Math.round((x1 / 1000) * img.naturalWidth);
        const sy = Math.round((y1 / 1000) * img.naturalHeight);
        const sw = Math.max(1, Math.round(((x2 - x1) / 1000) * img.naturalWidth));
        const sh = Math.max(1, Math.round(((y2 - y1) / 1000) * img.naturalHeight));

        const canvas = document.createElement('canvas');
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, sw, sh);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = imageUrl;
  });
}

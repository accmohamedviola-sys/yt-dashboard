/**
 * خوارزمية Flood Fill بنمط BFS.
 */
class FloodFill {
  /**
   * يلوّن منطقة على Canvas.
   * @param {ImageData} imageData
   * @param {number} startX
   * @param {number} startY
   * @param {string} fillColor
   * @param {number} tolerance
   * @returns {{filled:boolean,pixelCount:number}}
   */
  static fill(imageData, startX, startY, fillColor, tolerance = 30) {
    const { width, height, data } = imageData;
    if (startX < 0 || startY < 0 || startX >= width || startY >= height) return { filled: false, pixelCount: 0 };
    const fill = this.hexToRgb(fillColor);
    const idx = (startY * width + startX) * 4;
    const target = { r: data[idx], g: data[idx + 1], b: data[idx + 2], a: data[idx + 3] };
    if (target.r === fill.r && target.g === fill.g && target.b === fill.b) return { filled: false, pixelCount: 0 };

    const queue = [[startX, startY]];
    const visited = new Uint8Array(width * height);
    let pixelCount = 0;

    while (queue.length) {
      const [x, y] = queue.shift();
      const p = y * width + x;
      if (visited[p]) continue;
      visited[p] = 1;
      const i = p * 4;
      const current = { r: data[i], g: data[i + 1], b: data[i + 2], a: data[i + 3] };
      if (this.colorDistance(current, target) > tolerance) continue;

      data[i] = fill.r; data[i + 1] = fill.g; data[i + 2] = fill.b; data[i + 3] = 255;
      pixelCount += 1;

      if (x > 0) queue.push([x - 1, y]);
      if (x < width - 1) queue.push([x + 1, y]);
      if (y > 0) queue.push([x, y - 1]);
      if (y < height - 1) queue.push([x, y + 1]);
    }

    return { filled: pixelCount > 0, pixelCount };
  }

  /** @param {string} hex */
  static hexToRgb(hex) {
    const normalized = hex.replace('#', '');
    const value = normalized.length === 3
      ? normalized.split('').map((c) => c + c).join('')
      : normalized;
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16)
    };
  }

  /** @param {{r:number,g:number,b:number}} c1 @param {{r:number,g:number,b:number}} c2 */
  static colorDistance(c1, c2) {
    const dr = c1.r - c2.r;
    const dg = c1.g - c2.g;
    const db = c1.b - c2.b;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  }

  /** @param {ImageData} imageData */
  static getFilledPercent(imageData) {
    const { data } = imageData;
    let colored = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (!(data[i] === 255 && data[i + 1] === 255 && data[i + 2] === 255)) colored += 1;
    }
    return (colored / (data.length / 4)) * 100;
  }
}

export default FloodFill;

import GameConfig from '../core/GameConfig.js';
import EpisodeLoader from '../episodes/EpisodeLoader.js';
import FloodFill from '../systems/FloodFill.js';

class ColoringScene extends Phaser.Scene {
  constructor() { super('ColoringScene'); }

  init(data) {
    this.episode = EpisodeLoader.getById(data.episodeId);
    this.currentColor = GameConfig.DEFAULT_PALETTE[0];
  }

  create() {
    this.add.text(540, 120, 'لوّن المشهد', { fontSize: '52px', color: '#8B4513' }).setOrigin(0.5);
    const rt = this.add.renderTexture(540, 860, 512, 512);
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xffffff, 1);
    g.fillRect(0, 0, 512, 512);
    g.lineStyle(8, 0x000000, 1);
    g.strokeCircle(256, 190, 100);
    g.strokeEllipse(256, 340, 190, 240);
    rt.draw(g, -256, -256);

    this.canvasTexture = rt.texture;
    this.input.on('pointerdown', (pointer) => {
      const localX = Math.floor(pointer.x - (540 - 256));
      const localY = Math.floor(pointer.y - (860 - 256));
      if (localX < 0 || localY < 0 || localX >= 512 || localY >= 512) return;
      const source = this.textures.get(this.canvasTexture.key).getSourceImage();
      const ctx = source.getContext('2d');
      const imageData = ctx.getImageData(0, 0, 512, 512);
      FloodFill.fill(imageData, localX, localY, this.currentColor, GameConfig.FILL_TOLERANCE);
      ctx.putImageData(imageData, 0, 0);
      rt.clear();
      rt.draw(this.canvasTexture.key, 0, 0);
      const percent = FloodFill.getFilledPercent(imageData);
      if (percent >= (this.episode.scenes[0].minFillPercent || GameConfig.MIN_FILL_PERCENT)) {
        this.scene.start('ResultScene', { episodeId: this.episode.id, fillPercent: percent });
      }
    });
  }
}

export default ColoringScene;

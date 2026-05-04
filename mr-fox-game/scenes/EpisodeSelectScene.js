import EpisodeLoader from '../episodes/EpisodeLoader.js';

class EpisodeSelectScene extends Phaser.Scene {
  constructor() { super('EpisodeSelectScene'); }
  create() {
    this.add.text(540, 240, 'اختيار الحلقة', { fontSize: '58px', color: '#8B4513' }).setOrigin(0.5);
    EpisodeLoader.getAll().forEach((ep, i) => {
      const item = this.add.text(540, 500 + i * 140, ep.title, { fontSize: '46px', backgroundColor: '#FFD93D', padding: { x: 16, y: 12 } }).setOrigin(0.5).setInteractive();
      item.on('pointerdown', () => this.scene.start('StoryScene', { episodeId: ep.id }));
    });
  }
}
export default EpisodeSelectScene;

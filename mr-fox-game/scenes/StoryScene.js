import EpisodeLoader from '../episodes/EpisodeLoader.js';

class StoryScene extends Phaser.Scene {
  constructor() { super('StoryScene'); }
  init(data) { this.episode = EpisodeLoader.getById(data.episodeId); }
  create() {
    const lines = this.episode?.story?.lines || [];
    this.add.text(540, 200, 'القصة', { fontSize: '60px', color: '#8B4513' }).setOrigin(0.5);
    lines.forEach((line, i) => this.add.text(540, 500 + i * 150, line.text, { fontSize: '42px', color: '#333' }).setOrigin(0.5));
    const next = this.add.text(540, 1500, 'التالي', { fontSize: '56px', backgroundColor: '#FF8C42', padding: { x: 24, y: 16 } }).setOrigin(0.5).setInteractive();
    next.on('pointerdown', () => this.scene.start('ColoringScene', { episodeId: this.episode.id }));
  }
}
export default StoryScene;

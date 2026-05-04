import EpisodeLoader from '../episodes/EpisodeLoader.js';
import SaveManager from '../core/SaveManager.js';

class ResultScene extends Phaser.Scene {
  constructor() { super('ResultScene'); }
  init(data) { this.episode = EpisodeLoader.getById(data.episodeId); }
  create() {
    SaveManager.completeEpisode(this.episode.id, this.episode.ending.coinsReward);
    SaveManager.addSticker(this.episode.ending.stickerReward);
    this.add.text(540, 620, this.episode.ending.text, { fontSize: '48px', color: '#8B4513', align: 'center' }).setOrigin(0.5);
    this.add.text(540, 900, `+${this.episode.ending.coinsReward} coins`, { fontSize: '52px', color: '#FF8C42' }).setOrigin(0.5);
    const back = this.add.text(540, 1400, 'رجوع', { fontSize: '56px', backgroundColor: '#FFD93D', padding: { x: 24, y: 16 } }).setOrigin(0.5).setInteractive();
    back.on('pointerdown', () => this.scene.start('EpisodeSelectScene'));
  }
}
export default ResultScene;

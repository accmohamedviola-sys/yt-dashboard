class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }
  create() {
    this.add.text(540, 700, 'Mr. Fox 🦊', { fontSize: '72px', color: '#8B4513' }).setOrigin(0.5);
    const btn = this.add.text(540, 1000, 'ابدأ اللعب', { fontSize: '56px', backgroundColor: '#FF8C42', padding: { x: 24, y: 16 } }).setOrigin(0.5).setInteractive();
    btn.on('pointerdown', () => this.scene.start('EpisodeSelectScene'));
  }
}
export default MenuScene;

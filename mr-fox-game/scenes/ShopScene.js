class ShopScene extends Phaser.Scene {
  constructor() { super('ShopScene'); }
  create() {
    this.add.text(540, 960, 'المتجر قريباً', { fontSize: '60px', color: '#8B4513' }).setOrigin(0.5);
  }
}
export default ShopScene;

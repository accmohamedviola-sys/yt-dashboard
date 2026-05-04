import GameConfig from './core/GameConfig.js';
import BootScene from './scenes/BootScene.js';
import MenuScene from './scenes/MenuScene.js';
import EpisodeSelectScene from './scenes/EpisodeSelectScene.js';
import StoryScene from './scenes/StoryScene.js';
import ColoringScene from './scenes/ColoringScene.js';
import ResultScene from './scenes/ResultScene.js';
import ShopScene from './scenes/ShopScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: GameConfig.GAME_WIDTH,
  height: GameConfig.GAME_HEIGHT,
  backgroundColor: GameConfig.COLOR_BG,
  fps: { target: GameConfig.TARGET_FPS },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [BootScene, MenuScene, EpisodeSelectScene, StoryScene, ColoringScene, ResultScene, ShopScene]
};

new Phaser.Game(config);

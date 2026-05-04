/**
 * ثوابت اللعبة العامة.
 */
const GameConfig = {
  GAME_WIDTH: 1080,
  GAME_HEIGHT: 1920,
  TARGET_FPS: 60,
  COINS_PER_FULL_COLOR: 50,
  COINS_PER_EPISODE: 100,
  COINS_BONUS_FAST: 25,
  FILL_TOLERANCE: 30,
  MIN_FILL_PERCENT: 80,
  TOTAL_EPISODES: 10,
  DEFAULT_PALETTE: [
    '#FF6B6B', '#FF8E53', '#FFD93D', '#6BCB77',
    '#4D96FF', '#C77DFF', '#FF6FC8', '#FFFFFF',
    '#8B4513', '#555555', '#000000', '#F4E4C1'
  ],
  FONT_PRIMARY: 'Arial Rounded MT Bold',
  COLOR_PRIMARY: '#FF8C42',
  COLOR_BG: '#FFF8F0'
};

export default GameConfig;

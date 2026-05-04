/**
 * مسؤول عن إدارة الحفظ المحلي للعبة.
 */
class SaveManager {
  static KEYS = {
    COINS: 'mrfox_coins',
    PROGRESS: 'mrfox_progress',
    STICKERS: 'mrfox_stickers',
    SETTINGS: 'mrfox_settings'
  };

  /** @returns {number} */
  static getCoins() {
    return Number(localStorage.getItem(this.KEYS.COINS) || 0);
  }

  /** @param {number} amount */
  static addCoins(amount) {
    const next = this.getCoins() + Math.max(0, amount);
    localStorage.setItem(this.KEYS.COINS, String(next));
    return next;
  }

  /** @param {number} amount */
  static spendCoins(amount) {
    const coins = this.getCoins();
    if (coins < amount) return false;
    localStorage.setItem(this.KEYS.COINS, String(coins - amount));
    return true;
  }

  /** @returns {Record<string,string>} */
  static getProgress() {
    return JSON.parse(localStorage.getItem(this.KEYS.PROGRESS) || '{}');
  }

  /** @param {string} id @param {number} coinsEarned */
  static completeEpisode(id, coinsEarned = 0) {
    const progress = this.getProgress();
    progress[id] = 'completed';
    localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(progress));
    this.addCoins(coinsEarned);
  }

  /** @param {string} id */
  static unlockEpisode(id) {
    const progress = this.getProgress();
    if (!progress[id]) progress[id] = 'unlocked';
    localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(progress));
  }

  /** @param {string} stickerId */
  static addSticker(stickerId) {
    const stickers = this.getStickers();
    if (!stickers.includes(stickerId)) stickers.push(stickerId);
    localStorage.setItem(this.KEYS.STICKERS, JSON.stringify(stickers));
  }

  /** @returns {string[]} */
  static getStickers() {
    return JSON.parse(localStorage.getItem(this.KEYS.STICKERS) || '[]');
  }
}

export default SaveManager;

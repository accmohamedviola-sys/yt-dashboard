import Episode001 from './ep001_rabbit.js';

const episodes = [Episode001];

class EpisodeLoader {
  /** @param {string} id */
  static getById(id) {
    return episodes.find((ep) => ep.id === id) || null;
  }

  static getAll() {
    return episodes;
  }
}

export default EpisodeLoader;

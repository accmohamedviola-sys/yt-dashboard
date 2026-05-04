const EpisodeTemplate = {
  id: 'epXXX',
  title: 'عنوان الحلقة',
  character: 'animal',
  difficulty: 1,
  unlockCost: 0,
  story: {
    lines: [
      { text: 'أهلاً! أنا مستر فوكس 🦊', duration: 2000 },
      { text: 'وصف المشكلة.', duration: 2000 },
      { text: 'هل تساعدنا بالتلوين؟', duration: 2000 }
    ],
    foxMood: 'curious'
  },
  scenes: [],
  ending: { text: 'شكراً!', foxMood: 'happy', coinsReward: 100, stickerReward: 'sticker_id' }
};

export default EpisodeTemplate;

const Episode001 = {
  id: 'ep001',
  title: 'الجزرة الضايعة',
  character: 'rabbit',
  difficulty: 1,
  unlockCost: 0,
  story: {
    lines: [
      { text: 'أهلاً! أنا مستر فوكس 🦊', duration: 2000 },
      { text: 'صديقي الأرنب فقد جزرته الكبيرة!', duration: 2500 },
      { text: 'هل تساعدنا في تلوين المشهد؟', duration: 2000 }
    ],
    foxMood: 'curious'
  },
  scenes: [{
    id: 'scene1',
    background: 'forest_day',
    coloringImage: 'rabbit_sad',
    hint: 'لوّن الأرنب!',
    regions: [
      { name: 'body', suggestedColor: '#F5F5DC' },
      { name: 'ears', suggestedColor: '#FFB6C1' }
    ],
    minFillPercent: 70
  }],
  ending: {
    text: 'رائع! مستر فوكس وجد الجزرة! 🥕',
    foxMood: 'happy',
    coinsReward: 100,
    stickerReward: 'carrot_sticker'
  }
};

export default Episode001;

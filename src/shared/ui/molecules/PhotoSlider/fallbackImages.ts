export const fallbackImages = [
  'https://allwebs.ru/images/2025/12/20/5f2ead72850a45d8e40511352bb4f9a8.md.jpg',
  'https://allwebs.ru/images/2025/12/20/b8888a2ad8f65526bbea8ef1a861fe5e.jpg',
  'https://allwebs.ru/images/2025/12/20/782a434571434f557e0fa3ce4346bcc0.jpg',
];

export const getFallbackImage = (index: number) => {
  if (fallbackImages.length === 0) {
    return '';
  }
  return fallbackImages[index % fallbackImages.length];
};

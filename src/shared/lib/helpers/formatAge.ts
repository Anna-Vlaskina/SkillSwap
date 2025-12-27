export const formatAge = (age: number): string => {
  const mod10 = age % 10;
  const mod100 = age % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${age} год`;
  }

  if (
    mod10 >= 2 &&
    mod10 <= 4 &&
    (mod100 < 12 || mod100 > 14)
  ) {
    return `${age} года`;
  }

  return `${age} лет`;
};
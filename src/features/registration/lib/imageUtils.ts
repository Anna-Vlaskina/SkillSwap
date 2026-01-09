/**
 * Конвертирует File в base64 строку
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        resolve(result);
      } else {
        reject(new Error('Failed to convert file to base64'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsDataURL(file);
  });
};

/**
 * Конвертирует base64 строку обратно в File объект
 */
export const base64ToFile = (base64: string, filename: string, mimeType: string): File => {
  // Удаляем префикс data:image/...;base64, если он есть
  const base64Data = base64.includes(',') ? base64.split(',')[1] : base64;
  
  // Конвертируем base64 в бинарные данные
  const byteCharacters = atob(base64Data);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  
  // Создаем Blob и затем File
  const blob = new Blob([byteArray], { type: mimeType });
  return new File([blob], filename, { type: mimeType });
};

/**
 * Извлекает MIME тип из base64 строки
 */
export const getMimeTypeFromBase64 = (base64: string): string => {
  if (base64.startsWith('data:')) {
    const match = base64.match(/data:([^;]+);base64/);
    return match ? match[1] : 'image/jpeg';
  }
  return 'image/jpeg'; // По умолчанию
};

/**
 * Извлекает расширение файла из MIME типа
 */
export const getExtensionFromMimeType = (mimeType: string): string => {
  const mimeToExt: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/png': 'png',
    'image/gif': 'gif',
    'image/webp': 'webp',
  };
  return mimeToExt[mimeType] || 'jpg';
};

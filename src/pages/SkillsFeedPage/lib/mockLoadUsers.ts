import { User } from '@/entities/User/model/types';

export type LoadUsersParams = {
  page: number;
  limit: number;
  sortOptions?: any[];
};

export type LoadUsers = (params: LoadUsersParams) => Promise<User[]>;

const mockLearnSkills = [
  { id: '1', name: 'Английский язык' },
  { id: '2', name: 'Гитара' },
  { id: '3', name: 'Фотография' },
];

const mockTeachSkills = [
  { id: '1', name: 'React' },
  { id: '2', name: 'TypeScript' },
  { id: '3', name: 'UI/UX Design' },
  { id: '4', name: 'Node.js' },
];

const createMockLoadUsers =
  (totalUsers: number, delay: number = 400): LoadUsers =>
  async ({ page, limit, sortOptions }: LoadUsersParams): Promise<User[]> => {
    // имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, delay));

    const startIndex = (page - 1) * limit;
    const endIndex = Math.min(startIndex + limit, totalUsers);
    const usersCount = endIndex - startIndex;

    if (usersCount <= 0) return [];

    return Array.from({ length: usersCount }).map((_, index) => {
      const globalIndex = startIndex + index + 1;
      const ageNumber = 20 + Math.floor(Math.random() * 40);

      return {
        id: globalIndex,
        name: `Пользователь ${globalIndex}`,
        avatar: `https://i.pravatar.cc/150?img=${globalIndex % 70}`,
        city: ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань'][
          globalIndex % 5
        ],
        email: `user${globalIndex}@example.com`,
        gender: Math.random() > 0.5 ? 'male' : 'female',
        birthDate: `1990-01-${String((globalIndex % 28) + 1).padStart(2, '0')}`,
        age: String(ageNumber),
        about: `Я специалист с ${5 + (globalIndex % 10)} летним опытом.`,
        password: 'hashed_password',

        // доп. поля, которые может использовать карточка
        isLiked: Math.random() > 0.7,
        title: [
          'Frontend Developer',
          'Backend Developer',
          'Designer',
          'Product Manager',
          'QA Engineer',
        ][globalIndex % 5],
        rating: 3.5 + Math.random() * 1.5,
        reviewsCount: Math.floor(Math.random() * 100),
        learnSkills: mockLearnSkills.slice(0, 1 + (globalIndex % 3)),
        teachSkills: mockTeachSkills.slice(0, 2 + (globalIndex % 2)),
      } as User;
    });
  };

// totals (для заголовков/макета)
export const FILTERED_TOTAL = 30;

export const loadPopularUsers = createMockLoadUsers(30);
export const loadNewUsers = createMockLoadUsers(30);
export const loadRecommendedUsers = createMockLoadUsers(30);
export const loadFilteredUsers = createMockLoadUsers(FILTERED_TOTAL);

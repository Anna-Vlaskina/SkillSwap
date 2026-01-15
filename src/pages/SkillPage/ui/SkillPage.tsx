import { useCallback, useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { HeaderAuth } from '@/widgets/Layout/Header';
import { SkillCardUI } from '@/widgets/SkillCard';
import { Heading } from '@/shared/ui/heading';
import { UserCardsList } from '@/widgets/user-cards-list';
import { Footer } from '@/widgets/Layout/Footer';
import { skillApi } from '@/entities/Skill/api/skillApi';
import { userApi } from '@/entities/User/api/UserApi';
import { categoryApi } from '@/entities/Category/api/categoryApi';
import type { Skill } from '@/entities/Skill/model/types';
import type { User } from '@/entities/User/model/types';
import type { SkillCardProps } from '@/widgets/SkillCard/SkillCard.type';
import type { HeaderAuthProps } from '@/widgets/Layout/Header';
import { IllustrationBlock } from '@/shared/ui/illustration-block';
import { ButtonUI } from '@/shared/ui/button';
import error404 from '@/shared/assets/images/error-404.png';
import error500 from '@/shared/assets/images/error-500.png';
import styles from './SkillPage.module.css';

type SkillPageMockState = {
  skillCardData?: SkillCardProps | null;
  mentors?: User[];
  headerUser?: HeaderAuthProps['user'] | null;
  error?: string | null;
  notFound?: boolean;
  isLoading?: boolean;
};

export interface SkillPageProps {
  mockState?: SkillPageMockState;
}

const DEFAULT_HEADER_USER: HeaderAuthProps['user'] = {
  name: 'Пользователь',
};

export const SkillPage = ({ mockState }: SkillPageProps) => {
  const { id } = useParams();
  const skillId = Number(id);

  const [skillCardData, setSkillCardData] = useState<SkillCardProps | null>(
    mockState?.skillCardData ?? null
  );
  const [mentorUsers, setMentorUsers] = useState<User[]>(mockState?.mentors ?? []);
  const [headerUser, setHeaderUser] = useState<HeaderAuthProps['user']>(
    mockState?.headerUser ?? DEFAULT_HEADER_USER
  );

  const [error, setError] = useState<string | null>(mockState?.error ?? null);
  const [notFound, setNotFound] = useState<boolean>(mockState?.notFound ?? false);
  const [isLoading, setIsLoading] = useState<boolean>(mockState?.isLoading ?? false);

  const isMocked = Boolean(mockState);

  const updateMeta = useCallback((title: string, description?: string) => {
    document.title = title;

    if (!description) return;

    const trimmed = description.length > 160 ? `${description.slice(0, 157)}...` : description;
    const existing = document.querySelector<HTMLMetaElement>('meta[name="description"]');

    if (existing) {
      existing.setAttribute('content', trimmed);
      return;
    }

    const meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    meta.setAttribute('content', trimmed);
    document.head.appendChild(meta);
  }, []);

  const buildCategoryLabels = useCallback(
    (
      skill: Skill,
      categoriesData: Awaited<ReturnType<typeof categoryApi.getAllCategoriesData>>
    ) => {
      const labels: string[] = [];

      if (skill.canTeachCategoryId) {
        const category = categoriesData.categories.find(
          item => item.id === skill.canTeachCategoryId
        );
        if (category?.name) labels.push(category.name);
      }

      if (skill.canTeachSubcategoryId) {
        const subcategory = categoriesData.subcategories.find(
          item => item.id === skill.canTeachSubcategoryId
        );
        if (subcategory?.name) labels.push(subcategory.name);
      }

      if (labels.length === 0 && skill.title) {
        labels.push(skill.title);
      }

      return labels;
    },
    []
  );

  const loadSkillData = useCallback(async () => {
    if (isMocked) return;

    setIsLoading(true);
    setError(null);
    setNotFound(false);
    setSkillCardData(null);
    setMentorUsers([]);

    if (!Number.isFinite(skillId)) {
      setNotFound(true);
      setIsLoading(false);
      return;
    }

    try {
      const [skills, users, categoriesData] = await Promise.all([
        skillApi.getAll(),
        userApi.getAll(),
        categoryApi.getAllCategoriesData(),
      ]);

      const skill = skills.find(item => item.id === skillId);
      if (!skill) {
        setNotFound(true);
        return;
      }

      const author = users.find(user => user.id === skill.authorId);
      if (!author) {
        setError('Не удалось загрузить автора навыка.');
        return;
      }

      const currentUser = users[0] ?? author;
      setHeaderUser({ name: currentUser.name, avatar: currentUser.avatar });

      const categories = buildCategoryLabels(skill, categoriesData);
      const images = skill.images.map((src, index) => ({
        id: `${skill.id}-${index}`,
        src,
        alt: skill.title,
      }));

      setSkillCardData({
        skill: {
          title: skill.title,
          categories,
          description: skill.description,
          images,
        },
        user: {
          name: author.name,
          avatarUrl: author.avatar,
          description: author.about,
          skills: categories.length ? categories : [skill.title],
        },
      });

      const relatedSkills = skills.filter(item => {
        if (skill.canTeachSubcategoryId) {
          return item.canTeachSubcategoryId === skill.canTeachSubcategoryId;
        }
        return item.title === skill.title;
      });

      const mentorIds = new Set(relatedSkills.map(item => item.authorId));
      setMentorUsers(users.filter(user => mentorIds.has(user.id)));
    } catch {
      setError('Не удалось загрузить навык. Попробуйте еще раз.');
    } finally {
      setIsLoading(false);
    }
  }, [skillId, isMocked, buildCategoryLabels]);

  useEffect(() => {
    if (!isMocked) {
      loadSkillData();
    }
  }, [isMocked, loadSkillData]);

  useEffect(() => {
    if (notFound) {
      updateMeta('Навык не найден - SkillSwap', 'Навык не найден на SkillSwap.');
      return;
    }

    if (error) {
      updateMeta('Ошибка загрузки - SkillSwap', 'Не удалось загрузить страницу навыка.');
      return;
    }

    if (skillCardData) {
      updateMeta(`${skillCardData.skill.title} - SkillSwap`, skillCardData.skill.description);
    }
  }, [error, notFound, skillCardData, updateMeta]);

  const loadUsers = useCallback(
    async ({ page, limit }: { page: number; limit: number }) => {
      if (mentorUsers.length === 0) return [];
      const start = (page - 1) * limit;
      return mentorUsers.slice(start, start + limit);
    },
    [mentorUsers]
  );

  const handleRetry = useCallback(() => {
    loadSkillData();
  }, [loadSkillData]);

  if (notFound && !isMocked) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className={styles.page}>
      <HeaderAuth user={headerUser} />

      <main className={styles.main} aria-busy={isLoading}>
        <div className={styles.container}>
          {isLoading && (
            <div className={styles.state} role="status" aria-live="polite">
              <p>Загрузка навыка...</p>
            </div>
          )}

          {notFound && !isLoading && (
            <div className={styles.state} role="status">
              <IllustrationBlock
                image={{ src: error404, alt: 'Навык не найден', width: 280, height: 220 }}
                title="Навык не найден"
                description="Проверьте ссылку или попробуйте выбрать другой навык."
              />
            </div>
          )}

          {error && !isLoading && !notFound && (
            <div className={styles.state} role="alert">
              <IllustrationBlock
                image={{ src: error500, alt: 'Ошибка загрузки', width: 280, height: 220 }}
                title="Не удалось загрузить навык"
                description={error}
              />
              <ButtonUI label="Повторить" variant="outlined" onClick={handleRetry} />
            </div>
          )}

          {!isLoading && !error && !notFound && skillCardData && (
            <div>
              <section className={styles.skillSection} aria-label="Навык">
                <SkillCardUI skill={skillCardData.skill} user={skillCardData.user} />
              </section>

              <section className={styles.usersSection} aria-labelledby="skill-users-heading">
                <Heading level={2} className={styles.usersHeading} id="skill-users-heading">
                  Похожие предложения
                </Heading>
                <UserCardsList
                  key={`skill-users-${skillId}`}
                  loadUsers={loadUsers}
                  initialLimit={6}
                  showShowAllButton={false}
                  listId={`skill-${skillId}`}
                />
              </section>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

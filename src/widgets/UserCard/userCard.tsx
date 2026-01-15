// src/widgets/UserCard/userCard.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCardProps } from './type';
import styles from './userCard.module.css';
import { LikeButton } from '@/shared/ui/likeButton';
import { UserInfo } from '@/shared/ui/userInfo';
import { SkillGroup } from '@/shared/ui/skillGroup';
import { ButtonUI } from '@/shared/ui/button';
import type { TagColor } from '@/shared/ui/tag/type';

import { userApi } from '../../entities/User/api/UserApi';
import { skillApi } from '../../entities/Skill/api/skillApi';
import { categoryApi } from '../../entities/Category/api/categoryApi';

import { useLike } from '@/features/favorites/hooks/useLike';

interface FormattedSkill {
  name: string;
  color: TagColor;
}

let cachedCategoriesData: Awaited<ReturnType<typeof categoryApi.getAllCategoriesData>> | null =
  null;

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<any>(null);
  const [learnSkills, setLearnSkills] = useState<FormattedSkill[]>([]);
  const [teachSkills, setTeachSkills] = useState<FormattedSkill[]>([]);
  const [primarySkillId, setPrimarySkillId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isLiked, toggleLike, isLoading, likesCount } = useLike(user.id);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true);
        setError(null);

        const userId = Number(user.id);

        const [fetchedUser, canTeachSkills, wantToLearnSkills, categoriesData] = await Promise.all([
          userApi.getById(userId),
          skillApi.getCanTeachSkillsByUser(userId),
          skillApi.getWantToLearnSkillsByUser(userId),
          cachedCategoriesData || categoryApi.getAllCategoriesData(),
        ]);

        if (!cachedCategoriesData) {
          cachedCategoriesData = categoriesData;
        }

        setUserData(fetchedUser);
        setPrimarySkillId(canTeachSkills[0]?.id ?? null);

        const { categories, subcategories, colorMap } = categoriesData;

        const formattedTeachSkills: FormattedSkill[] = [];
        const foundCategoryIds = new Set<number>();

        canTeachSkills.forEach(skill => {
          if (skill.canTeachSubcategoryId) {
            const subcategory = subcategories.find(s => s.id === skill.canTeachSubcategoryId);
            if (subcategory && !foundCategoryIds.has(subcategory.categoryId)) {
              const category = categories.find(c => c.id === subcategory.categoryId);
              if (category) {
                const color = colorMap.get(category.id) || 'another';
                formattedTeachSkills.push({
                  name: category.name,
                  color,
                });
                foundCategoryIds.add(category.id);
              }
            }
          }
        });

        if (formattedTeachSkills.length === 0) {
          canTeachSkills.forEach(skill => {
            if (skill.canTeachCategoryId && !foundCategoryIds.has(skill.canTeachCategoryId)) {
              const category = categories.find(c => c.id === skill.canTeachCategoryId);
              if (category) {
                const color = colorMap.get(category.id) || 'another';
                formattedTeachSkills.push({
                  name: category.name,
                  color,
                });
                foundCategoryIds.add(category.id);
              }
            }
          });
        }

        if (formattedTeachSkills.length === 0 && canTeachSkills.length > 0) {
          const skill = canTeachSkills[0];
          formattedTeachSkills.push({
            name: skill.title || 'Навык',
            color: 'another',
          });
        }

        const formattedLearnSkills: FormattedSkill[] = [];

        wantToLearnSkills.forEach(skill => {
          if (skill.wantToLearnSubcategoryId && Array.isArray(skill.wantToLearnSubcategoryId)) {
            skill.wantToLearnSubcategoryId.forEach(subcategoryId => {
              const subcategory = subcategories.find(s => s.id === subcategoryId);
              if (subcategory) {
                const color = colorMap.get(subcategory.categoryId) || 'another';
                formattedLearnSkills.push({
                  name: subcategory.name,
                  color,
                });
              }
            });
          } else if (skill.wantToLearnCategoryId && Array.isArray(skill.wantToLearnCategoryId)) {
            skill.wantToLearnCategoryId.forEach(categoryId => {
              const category = categories.find(c => c.id === categoryId);
              if (category) {
                const color = colorMap.get(category.id) || 'another';
                formattedLearnSkills.push({
                  name: category.name,
                  color,
                });
              }
            });
          } else {
            formattedLearnSkills.push({
              name: skill.title || 'Навык',
              color: 'another',
            });
          }
        });

        const removeDuplicates = (skills: FormattedSkill[]): FormattedSkill[] => {
          const seen = new Set<string>();
          return skills.filter(skill => {
            if (seen.has(skill.name)) return false;
            seen.add(skill.name);
            return true;
          });
        };

        const uniqueTeachSkills = formattedTeachSkills.slice(0, 1);
        const uniqueLearnSkills = removeDuplicates(formattedLearnSkills);

        setLearnSkills(uniqueLearnSkills);
        setTeachSkills(uniqueTeachSkills);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки данных');
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [user.id]);

  const onDetailsClick = () => {
    if (!primarySkillId) return;
    navigate(`/skill/${primarySkillId}`);
  };

  const handleLikeToggle = () => {
    toggleLike();
    console.log(`User ${user.id} ${isLiked ? 'снят лайк' : 'лайкнут'}`);
    console.log('Clicked! isLiked:', isLiked);
  };

  if (loading) {
    return <div className={styles.CardWrapper}>Загрузка...</div>;
  }

  if (error || !userData) {
    return (
      <div className={styles.CardWrapper}>
        <div className={styles.errorNote}>Ошибка загрузки</div>
      </div>
    );
  }

  const userInfoData = {
    avatar: userData.avatar,
    name: userData.name,
    age: userData.age,
    location: userData.city,
  };

  return (
    <div className={styles.CardWrapper}>
      <div className={styles.UserInfoWrapper}>
        <UserInfo user={userInfoData} />
        <LikeButton
          className={styles.likeButton}
          liked={isLiked}
          onToggle={toggleLike}
          showCount={true}
          count={likesCount}
          disabled={isLoading}
          ariaLabel={`${isLiked ? 'Убрать из' : 'Добавить в'} избранное`}
        />
      </div>

      <SkillGroup title="Может научить:" skills={teachSkills} maxTags={1} />
      <SkillGroup title="Хочет научиться:" skills={learnSkills} maxTags={1} />

      <ButtonUI
        className={styles.Button}
        label="Подробнее"
        variant="filled"
        fullWidth
        disabled={!primarySkillId}
        onClick={onDetailsClick}
      />
    </div>
  );
};

export default UserCard;

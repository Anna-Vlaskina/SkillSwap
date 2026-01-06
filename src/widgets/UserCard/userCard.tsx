// UserCard.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCardProps } from './type';
import styles from './userCard.module.css';
import { mockTeachSkills, mockLearnSkills } from './mockUser';
import { LikeButton } from '@/shared/ui/likeButton';
import { UserInfo } from '@/shared/ui/userInfo';
import { SkillGroup } from '@/shared/ui/skillGroup';
import { ButtonUI } from '@/shared/ui/button';
import type { TagColor } from '@/shared/ui/tag/type';

// Функция определения цвета
const getSkillColor = (skillName: string): TagColor => {
  const lowerName = skillName.toLowerCase();

  if (lowerName.includes('английский')) return 'languages';
  if (lowerName.includes('гитара')) return 'art';
  if (lowerName.includes('фотография')) return 'art';
  if (
    lowerName.includes('react') ||
    lowerName.includes('typescript') ||
    lowerName.includes('node') ||
    lowerName.includes('javascript')
  )
    return 'education';

  return 'another';
};

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const navigate = useNavigate();
  const userInfoData = {
    avatar: user.avatarUrl,
    name: user.name,
    age: user.age,
    location: user.location,
  };

  // Создаем навыки с цветами
  const learnSkills = mockLearnSkills.map(skill => ({
    name: skill.name,
    color: getSkillColor(skill.name),
  }));

  const teachSkills = mockTeachSkills.map(skill => ({
    name: skill.name,
    color: getSkillColor(skill.name),
  }));

  const [isLiked, setIsLiked] = React.useState(user.isLiked);

  const onLikeClick = () => {
    setIsLiked(prevLiked => !prevLiked);
  };

  // Обработчик клика по кнопке "Подробнее"
  const onDetailsClick = () => {
    navigate(`/`);
  };

  return (
    <div className={styles.CardWrapper}>
      <div className={styles.UserInfoWrapper}>
        <UserInfo user={userInfoData} />
        <LikeButton className={styles.likeButton} liked={isLiked} onToggle={onLikeClick} />
      </div>

      <SkillGroup title="Хочет научиться:" skills={learnSkills} maxTags={1} />
      <SkillGroup title="Может научить:" skills={teachSkills} maxTags={2} />

      <ButtonUI
        className={styles.Button}
        label="Подробнее"
        variant="filled"
        fullWidth
        onClick={onDetailsClick}
      />
    </div>
  );
};

export default UserCard;

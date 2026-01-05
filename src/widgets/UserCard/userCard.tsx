import React from 'react';
import { UserCardProps } from './type';
import styles from './userCard.module.css';
import { mockTeachSkills, mockLearnSkills } from './mockUser';

import { LikeButton } from '@/shared/ui/likeButton';
import { UserInfo } from '@/shared/ui/userInfo';
import { SkillGroup } from '@/shared/ui/skillGroup';
import { ButtonUI } from '@/shared/ui/button';

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const userInfoData = {
    avatar: user.avatarUrl,
    name: user.name,
    age: user.age,
    location: user.location,
  };

  const teachSkills = mockTeachSkills.map(skill => skill.name);
  const LearnSkills = mockLearnSkills.map(skill => skill.name);
  return (
    <div className={styles.CardWrapper}>
      <div className={styles.UserInfoWrapper}>
        <UserInfo user={userInfoData}></UserInfo>
        <LikeButton className={styles.likeButton} liked={false} onToggle={() => {}}></LikeButton>
      </div>
      <SkillGroup title="Может научить:" skills={LearnSkills}></SkillGroup>
      <SkillGroup title="Хочет научиться:" skills={teachSkills}></SkillGroup>
      <ButtonUI className={styles.Button} label="Подробнее" variant="filled" fullWidth />
    </div>
  );
};

export default UserCard;

// UserCard.stories.tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import UserCard from './userCard';
import { mockUser } from './mockUser';
import { SkillGroup } from '@/shared/ui/skillGroup';
import { LikeButton } from '@/shared/ui/likeButton';
import { UserInfo } from '@/shared/ui/userInfo';
import { ButtonUI } from '@/shared/ui/button';
import { Heading } from '@/shared/ui/heading';
import styles from './userCard.module.css';

const meta: Meta<typeof UserCard> = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    Story => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof UserCard>;

// Дефолтная история
export const Default: Story = {
  args: {
    user: mockUser,
    onDetailsClick: () => {
      alert(`Навигация на /user/${mockUser.id}`);
    },
  },
};

// История со всеми навыками
export const AllSkills: Story = {
  render: () => {
    const AllSkillsCard = () => {
      const [isLiked, setIsLiked] = React.useState(false);

      const userInfoData = {
        avatar: mockUser.avatarUrl,
        name: mockUser.name,
        age: mockUser.age,
        location: mockUser.location,
      };

      const learnSkills = [
        { name: 'Английский язык', color: 'languages' as const },
        { name: 'Гитара', color: 'art' as const },
        { name: 'Фотография', color: 'art' as const },
      ];

      const teachSkills = [
        { name: 'React', color: 'education' as const },
        { name: 'TypeScript', color: 'education' as const },
        { name: 'UI/UX Design', color: 'art' as const },
        { name: 'Node.js', color: 'education' as const },
      ];

      const handleDetailsClick = () => {
        alert('Навигацию сделал только тут, но в компоненте она будет работать)');
      };

      return (
        <div className={styles.CardWrapper}>
          <div className={styles.UserInfoWrapper}>
            <UserInfo user={userInfoData} />
            <LikeButton liked={isLiked} onToggle={() => setIsLiked(!isLiked)} />
          </div>

          <Heading level={3} style={{ marginBottom: '8px', fontSize: '14px', color: '#666' }}>
            Хочет научиться:
          </Heading>
          <SkillGroup title="" skills={learnSkills} />

          <Heading level={3} style={{ marginBottom: '8px', fontSize: '14px', color: '#666' }}>
            Может научить:
          </Heading>
          <SkillGroup title="" skills={teachSkills} />

          <ButtonUI
            className={styles.Button}
            label="Подробнее"
            variant="filled"
            fullWidth
            onClick={handleDetailsClick}
          />
        </div>
      );
    };

    return <AllSkillsCard />;
  },
};

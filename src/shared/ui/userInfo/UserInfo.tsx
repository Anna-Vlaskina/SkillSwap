import { FC } from "react";
import { UserInfoProps } from "./type";
import AvatarUI from "../avatar/Avatar";
import { UserName } from "../user-name";
import { UserMeta } from "../user-meta";
import styles from "./UserInfo.module.css";

export const UserInfo: FC<UserInfoProps> = ({ user, className = '' }) => {
  const { avatar, name, age, location } = user;

  return (
    <div className={`${styles.UserInfo} ${className}`}>
      <div className={styles['UserInfo__avatar-wrapper']}>
        <AvatarUI 
          src={avatar} 
          alt={name} 
          size="medium" 
        />
      </div>

      <div className={styles.UserInfo__content}>
        <UserName 
          name={name} 
          className={styles.UserInfo__name} 
        />
        
        <UserMeta 
          city={location} 
          age={age} 
          className={styles.UserInfo__meta}
        />
      </div>
    </div>
  );
};
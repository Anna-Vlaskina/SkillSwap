export interface UserInfoProps{
  user:{
    avatar: string;
    name:string;
    age: number;
    location: string;
    experience?: string;
  };
  className?: string;
}
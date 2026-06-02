import avatarImg from '../assets/avatar-profile.png';

interface UserAvatarProps {
  size?: number;
  className?: string;
}

export function UserAvatar({ size = 40, className = '' }: UserAvatarProps) {
  return (
    <img
      alt=""
      src={avatarImg}
      width={size}
      height={size}
      className={`rounded-full object-cover shrink-0 ${className}`}
    />
  );
}

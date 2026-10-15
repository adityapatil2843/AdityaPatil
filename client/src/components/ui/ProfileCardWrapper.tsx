'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useMounted } from '@/hooks/useMounted';
import ProfileCard from './ProfileCard';

export interface ProfileCardWrapperProps {
  avatarUrl?: string;
  iconUrl?: string;
  miniAvatarUrl?: string;
  name?: string;
  title?: string;
  handle?: string;
  status?: string;
  statusColor?: string;
  contactText?: string;
  showUserInfo?: boolean;
  theme?: 'dark' | 'light';
  backdropColor?: string;
  radius?: number;
  holo?: number;
  glare?: number;
  enableTilt?: boolean;
  tiltStrength?: number;
  parallax?: number;
  enableMobileTilt?: boolean;
  mobileTiltSensitivity?: number;
  intro?: boolean;
  className?: string;
  onContactClick?: () => void;
}

export default function ProfileCardWrapper({
  name = 'Aditya Patil',
  title = 'AI & DS Engineer',
  handle = 'adityapatil',
  status = 'Available for opportunities',
  statusColor = '#00ff66',
  contactText = 'Contact Me',
  avatarUrl = '/images/aditya.png',
  iconUrl,
  miniAvatarUrl = '/images/aditya.png',
  showUserInfo = true,
  theme,
  backdropColor,
  radius = 16,
  holo = 0.8,
  glare = 0.5,
  enableTilt = true,
  tiltStrength = 12,
  parallax = 8,
  enableMobileTilt = false,
  mobileTiltSensitivity = 5,
  intro = true,
  className = '',
  onContactClick,
}: ProfileCardWrapperProps) {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  const activeTheme: 'dark' | 'light' = theme ?? (mounted && resolvedTheme === 'light' ? 'light' : 'dark');
  const handleContact = onContactClick ?? (() => router.push('/contact'));

  return (
    <ProfileCard
      name={name}
      title={title}
      handle={handle}
      status={status}
      statusColor={statusColor}
      contactText={contactText}
      avatarUrl={avatarUrl}
      iconUrl={iconUrl}
      miniAvatarUrl={miniAvatarUrl}
      showUserInfo={showUserInfo}
      theme={activeTheme}
      backdropColor={backdropColor}
      radius={radius}
      holo={holo}
      glare={glare}
      enableTilt={enableTilt}
      tiltStrength={tiltStrength}
      parallax={parallax}
      enableMobileTilt={enableMobileTilt}
      mobileTiltSensitivity={mobileTiltSensitivity}
      intro={intro}
      className={className}
      onContactClick={handleContact}
    />
  );
}

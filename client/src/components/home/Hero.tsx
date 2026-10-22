import Image from "next/image";
import { Profile } from "@/types/profile";
import { Container } from "@/components/ui/Container";
import { HeroContent } from "./HeroContent";
import { HeroTerminalVisual } from "./HeroTerminalVisual";
import ProfileCardWrapper from "@/components/ui/ProfileCardWrapper";


interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--border-color)] py-10 sm:py-14 lg:py-20">
  {/* Background */}
  <div className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute inset-0 opacity-[0.1000] dark:opacity-[1000]">
      <Image
        src="/anime/redmoon.gif"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
    <div className="absolute inset-0 bg-[var(--bg-primary)]/70" />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-primary)]" />
  </div>

  <Container size="full" className="relative z-10">
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-7">
        <HeroContent profile={profile} />
      </div>

      <div className="flex justify-center lg:col-span-5">
        <ProfileCardWrapper
          name={profile.name}
          title={profile.role}
          handle="adityapatil"
          status={profile.status}
          avatarUrl="/images/aditya.png"
          miniAvatarUrl="/images/aditya.png"
          holo={0.8}
          glare={0.5}
          tiltStrength={12}
          parallax={8}
          radius={16}
          enableTilt
          intro
          showUserInfo
        />
      </div>
    </div>
  </Container>
    </section>
  );
}

'use client';
import React from "react";
import { ArrowRight, Terminal, Mail, Sparkles, Download } from "lucide-react";
import { Profile } from "@/types/profile";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

interface HeroContentProps {
  profile: Profile;
}

export function HeroContent({ profile }: HeroContentProps) {
  return (
    <div className="flex flex-col justify-center space-y-6 font-mono text-left">
      {/* <motion.img
        src="/anime/Itachi1.jpg"
        alt=""
        aria-hidden="true"
        initial={{ x: "-30vw", y: 0, opacity: 0 }}
        animate={{
          x: "110vw",
          y: [0, -25, 5, -20, 0],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{
          x: { duration: 4, ease: "linear" },
          y: { duration: 0.8, repeat: 4, ease: "easeInOut" },
          opacity: { duration: 4 },
        }}
        className="pointer-events-none fixed top-20 left-0 z-50 w-20 sm:w-28"
      /> */}
      {/* Top Status & System Prompt */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="active" size="md">
          <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-[#00ff66] animate-pulse mr-1" />
          {profile.status}
        </Badge>
        <span className="text-xs text-[var(--text-muted)] hidden sm:inline">
          {"//"} KERNEL: READY
        </span>
      </div>

      {/* Main Identity Heading */}

      <div className="space-y-2">
        <p className="text-xs sm:text-sm text-[var(--accent-green)] tracking-widest uppercase flex items-center gap-1.5">
          <Terminal className="w-4 h-4 text-[var(--accent-green)]" />
          <span>INITIALIZING PROFILE:</span>
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 25, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] uppercase"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-base sm:text-xl font-bold text-[var(--accent-green)] tracking-wide"
        >
          {profile.role}
        </motion.div>
      </div>

      {/* Headline / Summary */}
      <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
        {profile.headline}
      </p>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button
          href="/projects"
          variant="primary"
          size="lg"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          EXPLORE PROJECTS
        </Button>

        <Button
          href="/updated resume.pdf"
          download="Aditya_Patil_Resume.pdf"
          external
          variant="outline"
          size="lg"
          icon={<Download className="w-4 h-4 text-[var(--accent-green)]" />}
        >
          RESUME
        </Button>

        <Button
          href="/contact"
          variant="secondary"
          size="lg"
          icon={<Mail className="w-4 h-4" />}
        >
          CONTACT ME
        </Button>
      </div>

      {/* Live availability note */}
      <div className="pt-2 text-xs text-[var(--text-muted)] flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-green)] shrink-0" />
        <span>{profile.availability}</span>
      </div>
    </div>
  );
}

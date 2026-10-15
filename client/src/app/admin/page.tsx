"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, logoutUser, AdminUser } from "@/services/authService";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Button } from "@/components/ui/Button";
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  FileText,
  Image as ImageIcon,
  User,
  LogOut,
  Loader2,
  ShieldCheck,
  Server,
  Activity,
  PlusCircle,
  Database,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

type TabType = "overview" | "projects" | "experience" | "blog" | "media" | "profile";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const res = await getCurrentUser();
        if (res.success && res.user && res.user.role === "admin") {
          setCurrentUser(res.user);
        } else {
          router.replace("/admin/login");
        }
      } catch (error) {
        console.error("Auth verification failed:", error);
        router.replace("/admin/login");
      } finally {
        setIsLoading(false);
      }
    };

    verifyAuth();
  }, [router]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logoutUser();
      router.replace("/admin/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
        <div className="flex items-center gap-3 text-sm font-mono text-[var(--accent-green)]">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>VERIFYING ADMIN CREDENTIALS & INITIALIZING DASHBOARD...</span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return null;
  }

  const navItems = [
    { id: "overview", label: "OVERVIEW", icon: LayoutDashboard },
    { id: "projects", label: "PROJECTS", icon: FolderKanban },
    { id: "experience", label: "EXPERIENCE", icon: Briefcase },
    { id: "blog", label: "BLOG POSTS", icon: FileText },
    { id: "media", label: "MEDIA ASSETS", icon: ImageIcon },
    { id: "profile", label: "PROFILE & SETTINGS", icon: User },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-mono">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--border-color)] mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block w-2.5 h-2.5 bg-[var(--accent-green)] animate-pulse" />
            <span className="text-xs text-[var(--accent-green)] font-bold tracking-widest uppercase">
              ADMIN CONTROL PANEL
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] uppercase tracking-wide">
            PORTFOLIO SYSTEM CONSOLE
          </h1>
        </div>

        {/* User Identity & Logout */}
        <div className="flex items-center flex-wrap gap-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] p-2.5">
          <div className="flex items-center gap-2.5 pr-3 border-r border-[var(--border-color)]">
            {currentUser.avatar ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-none border border-[var(--accent-green)]/40 object-cover"
              />
            ) : (
              <div className="w-8 h-8 bg-[var(--bg-panel)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-green)] text-xs font-bold">
                {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "A"}
              </div>
            )}
            <div className="text-left">
              <div className="text-xs font-bold text-[var(--text-primary)] truncate max-w-[150px]">
                {currentUser.name}
              </div>
              <div className="text-[10px] text-[var(--text-muted)] truncate max-w-[150px]">
                {currentUser.email}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-panel)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-[var(--accent-green)] text-xs text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">LIVE SITE</span>
            </Link>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="border-red-300 dark:border-red-900/60 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/20"
              icon={
                isLoggingOut ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <LogOut className="w-3.5 h-3.5" />
                )
              }
            >
              {isLoggingOut ? "EXITING..." : "LOGOUT"}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar + Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          <div className="text-xs text-[var(--text-muted)] px-2 mb-2 font-bold tracking-wider">
            SYSTEM NAVIGATION
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as TabType)}
                className={`w-full flex items-center justify-between px-3.5 py-3 text-xs font-mono transition-all text-left border cursor-pointer ${
                  isActive
                    ? "bg-[var(--bg-secondary)] text-[var(--accent-green)] border-[var(--accent-green)] shadow-xs font-bold"
                    : "bg-[var(--bg-panel)] text-[var(--text-secondary)] border-[var(--border-color)] hover:bg-[var(--bg-secondary)] hover:border-[var(--border-bright)] hover:text-[var(--text-primary)]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-[var(--accent-green)]" : "text-[var(--text-muted)]"}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <span className="text-[10px] text-[var(--accent-green)]">ACTIVE</span>}
              </button>
            );
          })}

          <div className="pt-6">
            <div className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[11px] text-[var(--text-muted)] space-y-2">
              <div className="flex items-center justify-between text-[var(--accent-green)] font-bold">
                <span>SECURITY LEVEL</span>
                <span>ROOT ADMIN</span>
              </div>
              <div className="flex items-center justify-between">
                <span>AUTH METHOD</span>
                <span className="uppercase text-[var(--text-primary)]">{currentUser.provider || "LOCAL"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>SESSION STATUS</span>
                <span className="text-[var(--accent-green)]">ENCRYPTED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Content Panel */}
        <div className="lg:col-span-9">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Quick Status Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[var(--bg-panel)] border border-[var(--border-color)]">
                  <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs mb-2">
                    <span>DATABASE STATUS</span>
                    <Database className="w-4 h-4 text-[var(--accent-green)]" />
                  </div>
                  <div className="text-xl font-bold text-[var(--text-primary)]">ONLINE</div>
                  <div className="text-[10px] text-[var(--text-muted)] mt-1">MongoDB Atlas / Mongoose</div>
                </div>

                <div className="p-4 bg-[var(--bg-panel)] border border-[var(--border-color)]">
                  <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs mb-2">
                    <span>ACTIVE ADMIN</span>
                    <ShieldCheck className="w-4 h-4 text-[var(--accent-green)]" />
                  </div>
                  <div className="text-xl font-bold text-[var(--text-primary)]">1 SESSION</div>
                  <div className="text-[10px] text-[var(--text-muted)] mt-1">HttpOnly Cookie Protected</div>
                </div>

                <div className="p-4 bg-[var(--bg-panel)] border border-[var(--border-color)]">
                  <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs mb-2">
                    <span>API SERVER</span>
                    <Server className="w-4 h-4 text-[var(--accent-green)]" />
                  </div>
                  <div className="text-xl font-bold text-[var(--text-primary)]">READY</div>
                  <div className="text-[10px] text-[var(--text-muted)] mt-1">Express.js on Node.js</div>
                </div>
              </div>

              {/* Main Overview Terminal Window */}
              <TerminalWindow title="SYSTEM_OVERVIEW.SYS" statusText="STABLE">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                    <div>
                      <h2 className="text-base font-bold text-[var(--text-primary)]">
                        ADMINISTRATION CONSOLE READY
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        Authentication and role verification are successfully working.
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-[var(--text-secondary)] leading-relaxed space-y-2">
                    <p>
                      Welcome back, <strong className="text-[var(--accent-green)]">{currentUser.name}</strong>.
                      Your administrator session is verified and authorized for backend configuration.
                    </p>
                    <p className="text-[var(--text-muted)]">
                      In the subsequent phases, complete CRUD interfaces for Projects, Experience, Blog
                      Posts, and Media Assets will be linked to this panel.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-color)] flex flex-wrap gap-3">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setActiveTab("projects")}
                      icon={<PlusCircle className="w-3.5 h-3.5" />}
                    >
                      MANAGE PROJECTS
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setActiveTab("experience")}
                      icon={<Activity className="w-3.5 h-3.5" />}
                    >
                      MANAGE EXPERIENCE
                    </Button>
                  </div>
                </div>
              </TerminalWindow>
            </div>
          )}

          {/* Placeholder Sections */}
          {activeTab === "projects" && (
            <TerminalWindow title="PROJECTS_MANAGER.SYS" statusText="READY">
              <div className="space-y-4 text-center py-10">
                <FolderKanban className="w-12 h-12 text-[var(--accent-green)] mx-auto opacity-80" />
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] uppercase">
                    PROJECT MANAGEMENT MODULE
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-md mx-auto">
                    Full CRUD capabilities for portfolio projects will be configured here in Phase 2.
                  </p>
                </div>
                <div className="inline-block px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[11px] text-[var(--text-muted)] font-mono">
                  STATUS: SHELL READY // CRUD PENDING
                </div>
              </div>
            </TerminalWindow>
          )}

          {activeTab === "experience" && (
            <TerminalWindow title="EXPERIENCE_MANAGER.SYS" statusText="READY">
              <div className="space-y-4 text-center py-10">
                <Briefcase className="w-12 h-12 text-[var(--accent-green)] mx-auto opacity-80" />
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] uppercase">
                    EXPERIENCE TIMELINE MODULE
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-md mx-auto">
                    Manage career history, companies, and roles.
                  </p>
                </div>
                <div className="inline-block px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[11px] text-[var(--text-muted)] font-mono">
                  STATUS: SHELL READY // CRUD PENDING
                </div>
              </div>
            </TerminalWindow>
          )}

          {activeTab === "blog" && (
            <TerminalWindow title="BLOG_MANAGER.SYS" statusText="READY">
              <div className="space-y-4 text-center py-10">
                <FileText className="w-12 h-12 text-[var(--accent-green)] mx-auto opacity-80" />
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] uppercase">
                    BLOG & ARTICLES MODULE
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-md mx-auto">
                    Markdown / Rich-text article editor and publication workflows.
                  </p>
                </div>
                <div className="inline-block px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[11px] text-[var(--text-muted)] font-mono">
                  STATUS: SHELL READY // CRUD PENDING
                </div>
              </div>
            </TerminalWindow>
          )}

          {activeTab === "media" && (
            <TerminalWindow title="MEDIA_GALLERY.SYS" statusText="READY">
              <div className="space-y-4 text-center py-10">
                <ImageIcon className="w-12 h-12 text-[var(--accent-green)] mx-auto opacity-80" />
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] uppercase">
                    MEDIA ASSETS & CLOUDINARY UPLOADS
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-md mx-auto">
                    Upload images, screenshots, and diagrams with automated CDN optimization.
                  </p>
                </div>
                <div className="inline-block px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[11px] text-[var(--text-muted)] font-mono">
                  STATUS: SHELL READY // CRUD PENDING
                </div>
              </div>
            </TerminalWindow>
          )}

          {activeTab === "profile" && (
            <TerminalWindow title="ADMIN_SETTINGS.SYS" statusText="READY">
              <div className="space-y-4 py-4">
                <div className="border-b border-[var(--border-color)] pb-3">
                  <h3 className="text-base font-bold text-[var(--text-primary)] uppercase">
                    ADMINISTRATOR PROFILE
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Account details and security preferences.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-[var(--bg-panel)] border border-[var(--border-color)]">
                    <div className="text-[var(--text-muted)] text-[10px] mb-1">NAME</div>
                    <div className="text-[var(--text-primary)] font-bold">{currentUser.name}</div>
                  </div>

                  <div className="p-3 bg-[var(--bg-panel)] border border-[var(--border-color)]">
                    <div className="text-[var(--text-muted)] text-[10px] mb-1">EMAIL</div>
                    <div className="text-[var(--text-primary)] font-bold">{currentUser.email}</div>
                  </div>

                  <div className="p-3 bg-[var(--bg-panel)] border border-[var(--border-color)]">
                    <div className="text-[var(--text-muted)] text-[10px] mb-1">ROLE</div>
                    <div className="text-[var(--accent-green)] font-bold uppercase">{currentUser.role}</div>
                  </div>

                  <div className="p-3 bg-[var(--bg-panel)] border border-[var(--border-color)]">
                    <div className="text-[var(--text-muted)] text-[10px] mb-1">AUTH PROVIDER</div>
                    <div className="text-[var(--text-primary)] font-bold uppercase">
                      {currentUser.provider || "LOCAL"}
                    </div>
                  </div>
                </div>
              </div>
            </TerminalWindow>
          )}
        </div>
      </div>
    </div>
  );
}

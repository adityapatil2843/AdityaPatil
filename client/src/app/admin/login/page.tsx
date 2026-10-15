"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Button } from "@/components/ui/Button";
import {
  loginWithPassword,
  getCurrentUser,
  getGoogleOAuthUrl,
  getGitHubOAuthUrl,
} from "@/services/authService";
import { Lock, Mail, ShieldAlert, Loader2, ShieldCheck, ArrowRight } from "lucide-react";
import { FaGoogle, FaGithub } from "react-icons/fa";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const getInitialOAuthError = (param: string | null): string | null => {
    if (!param) return null;
    switch (param) {
      case "unauthorized_admin_account":
        return "Access Denied: This OAuth account does not have Admin authorization.";
      case "oauth_denied":
        return "OAuth authentication was cancelled or denied.";
      case "oauth_callback_failed":
        return "OAuth verification failed. Please try again or use password.";
      case "oauth_init_failed":
        return "Failed to initiate OAuth provider. Check server configuration.";
      default:
        return "Authentication failed. Please verify credentials.";
    }
  };

  const [errorMessage, setErrorMessage] = useState<string | null>(() =>
    getInitialOAuthError(searchParams.get("error"))
  );

  // Check if user is already authenticated
  useEffect(() => {

    // Check if user is already authenticated
    const verifyExistingAuth = async () => {
      try {
        const res = await getCurrentUser();
        if (res.success && res.user?.role === "admin") {
          router.replace("/admin");
          return;
        }
      } catch (err) {
        console.error("Auth check failed:", err);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    verifyExistingAuth();
  }, [searchParams, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await loginWithPassword(email, password);
      if (res.success && res.user?.role === "admin") {
        router.push("/admin");
      } else {
        setErrorMessage(res.message || "Invalid email or password.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred during login.";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = getGoogleOAuthUrl();
  };

  const handleGitHubLogin = () => {
    window.location.href = getGitHubOAuthUrl();
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
        <div className="flex items-center gap-3 text-sm font-mono text-[var(--accent-green)]">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>INITIALIZING SECURITY PROTOCOLS...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center px-4 py-12">
      {/* Background Ambience */}
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-mono text-[var(--accent-green)] mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-green)]" />
            <span>AUTHENTICATED ACCESS ONLY</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-mono font-bold tracking-wider text-[var(--text-primary)] uppercase">
            ADMIN CONSOLE LOGIN
          </h1>
          <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
            RESTRICTED SYSTEM ACCESS // AUTHORIZED PERSONNEL ONLY
          </p>
        </div>

        <TerminalWindow
          title="AUTH_SERVICE.SYS"
          statusText={isLoading ? "AUTHENTICATING" : "STANDBY"}
          className="border-[var(--border-color)] shadow-2xl"
        >
          {errorMessage && (
            <div className="mb-5 p-3 bg-red-50 text-red-900 border border-red-300 dark:bg-red-950/40 dark:border-red-800/80 dark:text-red-300 text-xs font-mono flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-red-700 dark:text-red-200">ACCESS REJECTED</div>
                <div>{errorMessage}</div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                ADMIN IDENTIFIER (EMAIL)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                  disabled={isLoading}
                  className="w-full pl-9 pr-3 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] focus:border-[var(--accent-green)] focus:bg-[var(--bg-panel)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-dim)]/50 outline-none transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                ENCRYPTED PASSPHRASE
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  disabled={isLoading}
                  className="w-full pl-9 pr-3 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] focus:border-[var(--accent-green)] focus:bg-[var(--bg-panel)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-dim)]/50 outline-none transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={isLoading}
              className="w-full py-2.5 mt-2"
              icon={
                isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )
              }
            >
              {isLoading ? "AUTHENTICATING..." : "VERIFY CREDENTIALS"}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-5 relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--border-color)]" />
            </div>
            <div className="relative bg-[var(--bg-panel)] px-3 text-[11px] font-mono text-[var(--text-muted)]">
              OR AUTHENTICATE VIA SSO
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-[var(--bg-secondary)] hover:bg-[var(--bg-panel)] border border-[var(--border-color)] hover:border-[var(--accent-green)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-all cursor-pointer disabled:opacity-50"
            >
              <FaGoogle className="w-3.5 h-3.5 text-red-500" />
              <span>GOOGLE SSO</span>
            </button>

            <button
              type="button"
              onClick={handleGitHubLogin}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-[var(--bg-secondary)] hover:bg-[var(--bg-panel)] border border-[var(--border-color)] hover:border-[var(--accent-green)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-all cursor-pointer disabled:opacity-50"
            >
              <FaGithub className="w-3.5 h-3.5 text-[var(--text-primary)]" />
              <span>GITHUB SSO</span>
            </button>
          </div>

          {/* Security Notice */}
          <div className="mt-5 pt-4 border-t border-[var(--border-color)] text-center">
            <p className="text-[10px] font-mono text-[var(--text-muted)] leading-relaxed">
              [TLS 1.3 / HTTPONLY ENCRYPTED COOKIE SESSION]
              <br />
              All login attempts are logged and monitored.
            </p>
          </div>
        </TerminalWindow>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
          <div className="flex items-center gap-3 text-sm font-mono text-[var(--accent-green)]">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>LOADING ADMIN LOGIN...</span>
          </div>
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}

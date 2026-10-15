import { AlertTriangle, Home, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="py-16 sm:py-24">
      <Container size="sm">
        <TerminalWindow
          title="SYS_ERR_404.EXE"
          statusText="PAGE_NOT_FOUND"
          className="border-[#ef4444]/60 shadow-[0_0_15px_rgba(239,68,68,0.15)]"
        >
          <div className="space-y-4 font-mono text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-900 border border-red-300 dark:bg-[#2e0808] dark:border-[#7f1d1d] dark:text-[#ef4444] text-xs font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-600 dark:text-[#ef4444]" />
              <span>FATAL: ADDRESS_RESOLUTION_FAILED (404)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              TARGET_NOT_FOUND
            </h1>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              The requested route or document does not exist in the active memory sector. Check the URL path or return to the root console.
            </p>

            <div className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs text-[var(--text-secondary)] space-y-1 text-left">
              <div>&gt; system.diagnose()</div>
              <div>&gt; status: 404 Not Found</div>
              <div>&gt; recommendation: redirect to known entrypoint</div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <Button
                href="/"
                variant="primary"
                size="md"
                icon={<Home className="w-4 h-4" />}
              >
                RETURN TO HOME
              </Button>
              <Button
                href="/projects"
                variant="secondary"
                size="md"
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                VIEW PROJECTS
              </Button>
            </div>
          </div>
        </TerminalWindow>
      </Container>
    </div>
  );
}

import Link from "next/link";
import { Terminal, AlertTriangle, Home, ArrowLeft } from "lucide-react";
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
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2e0808] border border-[#7f1d1d] text-[#ef4444] text-xs font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>FATAL: ADDRESS_RESOLUTION_FAILED (404)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#f3f4f6]">
              TARGET_NOT_FOUND
            </h1>

            <p className="text-xs sm:text-sm text-[#9ca3af] leading-relaxed">
              The requested route or document does not exist in the active memory sector. Check the URL path or return to the root console.
            </p>

            <div className="p-3 bg-[#090d0b] border border-[#1d3c2e] text-xs text-[#a7f3d0] space-y-1 text-left">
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

import { Terminal } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <div className="py-24 sm:py-36">
      <Container size="sm">
        <div className="terminal-box p-8 border border-[var(--border-color)] text-center font-mono">
          <div className="inline-flex items-center gap-2 text-xs text-[var(--accent-green)] bg-[var(--bg-secondary)] px-3 py-1 border border-[var(--border-color)] mb-4">
            <Terminal className="w-4 h-4 animate-spin text-[var(--accent-green)]" />
            <span>BOOTING PORTFOLIO...</span>
          </div>

          <div className="text-sm text-[var(--text-primary)] font-bold mb-3">
            [████████████░░░░] 75%
          </div>

          <p className="text-xs text-[var(--text-muted)]">
            Fetching system assets &amp; compiling interfaces...
          </p>
        </div>
      </Container>
    </div>
  );
}

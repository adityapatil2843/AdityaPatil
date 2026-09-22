import { Terminal } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <div className="py-24 sm:py-36">
      <Container size="sm">
        <div className="terminal-box bg-[#0c1410] p-8 border border-[#1d3c2e] text-center font-mono">
          <div className="inline-flex items-center gap-2 text-xs text-[#00ff66] bg-[#13221b] px-3 py-1 border border-[#1d3c2e] mb-4">
            <Terminal className="w-4 h-4 animate-spin" />
            <span>BOOTING PORTFOLIO...</span>
          </div>

          <div className="text-sm text-[#f3f4f6] font-bold mb-3">
            [████████████░░░░] 75%
          </div>

          <p className="text-xs text-[#34d399]/70">
            Fetching system assets &amp; compiling interfaces...
          </p>
        </div>
      </Container>
    </div>
  );
}

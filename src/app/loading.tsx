import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-white/90 px-5 py-4 shadow-sm">
        <Loader2 className="size-5 animate-spin text-primary" />
        <span className="text-sm font-medium text-foreground">Loading…</span>
      </div>
    </div>
  );
}

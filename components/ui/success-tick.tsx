import { cn } from "@/lib/utils";

/** Animated tick shown only after a form has actually been received. The ring draws, then the tick, then a soft pulse. */
export function SuccessTick({ size = 72, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("tick-wrap mx-auto grid place-items-center rounded-full bg-gold-soft", className)} style={{ width: size, height: size }} aria-hidden="true">
      <svg className="tick-svg" width={size * 0.72} height={size * 0.72} viewBox="0 0 52 52" fill="none">
        <circle className="tick-ring" cx="26" cy="26" r="24" stroke="#daa260" strokeWidth="2.5" />
        <path className="tick-mark" d="M15 27 l7.5 7.5 L37.5 19" stroke="#c2884a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

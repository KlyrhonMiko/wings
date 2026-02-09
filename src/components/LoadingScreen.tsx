import { Feather } from "lucide-react";

export function LoadingScreen() {
  return (
    <main className="flex items-center justify-center h-[100dvh] w-full bg-gradient-to-b from-stone-50 to-stone-100 overflow-hidden">
      {/* Subtle radial glow behind the logo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 rounded-full bg-orange-200/30 blur-3xl animate-[pulse_3s_ease-in-out_infinite]" />
      </div>

      <div className="relative flex flex-col items-center gap-6">
        {/* Animated logo mark */}
        <div className="relative">
          {/* Outer ring */}
          <div className="h-20 w-20 rounded-2xl border-2 border-orange-200/60 animate-[spin_8s_linear_infinite]" />

          {/* Inner icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/25 flex items-center justify-center animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]">
              <Feather className="h-6 w-6 text-white" strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* Brand name */}
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight text-stone-800">
            Wings
          </h1>
          <p className="text-xs text-stone-400 font-medium tracking-wide uppercase">
            Preparing your experience
          </p>
        </div>

        {/* Animated loading bar */}
        <div className="w-40 h-1 bg-stone-200 rounded-full overflow-hidden">
          <div className="h-full w-2/3 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full animate-[shimmer_1.5s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Keyframes injected via style tag for custom animations */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </main>
  );
}

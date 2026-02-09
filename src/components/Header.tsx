import { Feather } from "lucide-react";
import { FlavorManager } from "@/components/FlavorManager";

interface HeaderProps {
  flavors: string[];
  onAddFlavor: (flavor: string) => void;
  onEditFlavor: (oldFlavor: string, newFlavor: string) => void;
  onDeleteFlavor: (flavor: string) => void;
}

export function Header({
  flavors,
  onAddFlavor,
  onEditFlavor,
  onDeleteFlavor,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-3 py-2.5 sm:px-6 sm:py-4 bg-white/80 backdrop-blur-sm border-b border-stone-200/60 sticky top-0 z-20">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-md shadow-orange-500/20">
          <Feather className="h-4 w-4 sm:h-5 sm:w-5 text-white" strokeWidth={2} />
        </div>
        <div>
          <h1 className="text-base sm:text-lg font-bold text-stone-900 tracking-tight">
            Wings
          </h1>
          <p className="text-[10px] sm:text-[11px] text-stone-400 font-medium tracking-wide uppercase">
            TRADITION
          </p>
        </div>
      </div>
      <FlavorManager
        flavors={flavors}
        onAddFlavor={onAddFlavor}
        onEditFlavor={onEditFlavor}
        onDeleteFlavor={onDeleteFlavor}
      />
    </header>
  );
}

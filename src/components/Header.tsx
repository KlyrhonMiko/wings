import { useState } from "react";
import { Feather, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FlavorManager } from "@/components/FlavorManager";

interface HeaderProps {
  flavors: string[];
  onAddFlavor: (flavor: string) => void;
  onEditFlavor: (oldFlavor: string, newFlavor: string) => void;
  onDeleteFlavor: (flavor: string) => void;
  onClearLocalStorage: () => void;
}

export function Header({
  flavors,
  onAddFlavor,
  onEditFlavor,
  onDeleteFlavor,
  onClearLocalStorage,
}: HeaderProps) {
  const [clearDialogOpen, setClearDialogOpen] = useState(false);

  const handleClearConfirm = () => {
    onClearLocalStorage();
    setClearDialogOpen(false);
  };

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
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="text-stone-400 hover:text-red-500 hover:bg-red-50/60 gap-1.5"
          onClick={() => setClearDialogOpen(true)}
          title="Clear saved data"
        >
          <Trash2 className="h-4 w-4" />
          <span className="text-xs font-medium hidden sm:inline">Clear</span>
        </Button>
        <FlavorManager
          flavors={flavors}
          onAddFlavor={onAddFlavor}
          onEditFlavor={onEditFlavor}
          onDeleteFlavor={onDeleteFlavor}
        />
      </div>

      <Dialog open={clearDialogOpen} onOpenChange={setClearDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader className="sr-only">
            <DialogTitle>Clear All Saved Data</DialogTitle>
            <DialogDescription>
              This will reset all flavors and customers back to defaults.
            </DialogDescription>
          </DialogHeader>
          <div className="text-center pt-4 sm:pt-6 pb-3 px-4 sm:px-6">
            <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-red-100 items-center justify-center mb-3">
              <Trash2 className="h-5 w-5 sm:h-6 sm:w-6 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">
              Clear All Saved Data
            </h3>
            <p className="text-sm text-stone-500 mt-1 leading-relaxed">
              This will reset all flavors and customers back to defaults. This
              action cannot be undone.
            </p>
          </div>
          <div className="px-4 sm:px-6 pb-5 sm:pb-6 pb-safe space-y-2">
            <button
              onClick={handleClearConfirm}
              className="w-full py-2.5 sm:py-3 bg-red-500 hover:bg-red-600 text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] touch-manipulation"
            >
              Clear Data
            </button>
            <button
              onClick={() => setClearDialogOpen(false)}
              className="w-full py-2.5 sm:py-3 bg-stone-100 hover:bg-stone-200 text-stone-600 text-sm sm:text-base font-medium rounded-xl transition-all duration-200 flex items-center justify-center active:scale-[0.98] touch-manipulation"
            >
              Cancel
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}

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
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Clear All Saved Data</DialogTitle>
            <DialogDescription>
              This will reset all flavors and customers back to defaults. This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={() => setClearDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleClearConfirm}
            >
              Clear Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}

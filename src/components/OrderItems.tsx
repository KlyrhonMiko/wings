import { Plus, Minus } from "lucide-react";

interface OrderItemsProps {
  byPerson: Record<string, Record<string, number>>;
  onIncrement: (flavor: string, personName: string) => void;
  onDecrement: (flavor: string, personName: string) => void;
}

export function OrderItems({
  byPerson,
  onIncrement,
  onDecrement,
}: OrderItemsProps) {
  if (Object.keys(byPerson).length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center py-10 sm:py-16 px-6">
        <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-stone-100 flex items-center justify-center mb-3 sm:mb-4">
          <span className="text-2xl sm:text-3xl text-stone-300">W</span>
        </div>
        <p className="text-sm font-medium text-stone-400 mb-1">No wings yet</p>
        <p className="text-xs text-stone-300 text-center leading-relaxed max-w-[200px]">
          Tap a flavor from the menu to start building the order
        </p>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 space-y-4 sm:space-y-5">
      {Object.entries(byPerson).map(([personName, flavorCounts]) => (
        <div key={personName}>
          <div className="text-[10px] sm:text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5 sm:mb-2 px-1 flex items-center gap-2">
            <span>{personName}</span>
            <div className="flex-1 h-px bg-stone-100" />
          </div>
          <div className="space-y-1 sm:space-y-1.5">
            {Object.entries(flavorCounts).map(([flavor, count]) => (
              <div
                key={`${personName}-${flavor}`}
                className="flex items-center justify-between py-2 px-2.5 sm:py-2.5 sm:px-3 bg-stone-50/80 rounded-xl hover:bg-stone-100/80 transition-colors"
              >
                <span className="text-xs sm:text-sm font-medium text-stone-700 flex-1 pr-2 sm:pr-3">
                  {flavor}
                </span>
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <button
                    onClick={() => onDecrement(flavor, personName)}
                    className="h-8 w-8 sm:h-7 sm:w-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50/50 transition-all active:scale-95 touch-manipulation"
                    title="Remove one"
                  >
                    <Minus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                  </button>
                  <span className="w-7 text-center text-sm font-bold text-stone-800 tabular-nums">
                    {count}
                  </span>
                  <button
                    onClick={() => onIncrement(flavor, personName)}
                    className="h-8 w-8 sm:h-7 sm:w-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-orange-500 hover:border-orange-200 hover:bg-orange-50/50 transition-all active:scale-95 touch-manipulation"
                    title="Add one"
                  >
                    <Plus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

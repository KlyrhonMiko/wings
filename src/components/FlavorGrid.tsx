interface FlavorGridProps {
  flavors: string[];
  activeCustomerCounts: Record<string, number>;
  onSelectFlavor: (flavor: string) => void;
}

export function FlavorGrid({
  flavors,
  activeCustomerCounts,
  onSelectFlavor,
}: FlavorGridProps) {
  return (
    <div className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-6 scrollbar-thin">
      <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 max-w-4xl mx-auto">
        {flavors.map((flavor) => {
          const count = activeCustomerCounts[flavor] || 0;
          return (
            <button
              key={flavor}
              onClick={() => onSelectFlavor(flavor)}
              className="relative flex flex-col items-center justify-center p-2.5 sm:p-4 h-20 sm:h-[7.5rem] bg-white rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-lg hover:shadow-orange-500/[0.06] hover:border-orange-300 hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.97] active:shadow-sm group cursor-pointer select-none touch-manipulation"
            >
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 sm:top-2.5 sm:right-2.5 bg-orange-500 text-white text-[10px] sm:text-[11px] font-bold h-5 min-w-5 sm:h-[22px] sm:min-w-[22px] px-1 sm:px-1.5 rounded-full flex items-center justify-center shadow-sm shadow-orange-500/30 animate-in fade-in zoom-in duration-200">
                  {count}
                </span>
              )}
              <span className="text-[11px] sm:text-[13px] font-semibold text-stone-700 group-hover:text-orange-600 text-center leading-tight sm:leading-snug transition-colors duration-150">
                {flavor}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

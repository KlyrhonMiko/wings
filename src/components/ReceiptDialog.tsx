"use client";

import { Receipt, Check, Feather } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ReceiptDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  byPerson: Record<string, Record<string, number>>;
  totalWings: number;
  orderNumber: number;
  onConfirm: () => void;
}

function getByFlavor(
  byPerson: Record<string, Record<string, number>>
): Record<string, number> {
  return Object.values(byPerson).reduce(
    (acc, flavorCounts) => {
      for (const [flavor, count] of Object.entries(flavorCounts)) {
        acc[flavor] = (acc[flavor] || 0) + count;
      }
      return acc;
    },
    {} as Record<string, number>
  );
}

export function ReceiptDialog({
  open,
  onOpenChange,
  byPerson,
  totalWings,
  orderNumber,
  onConfirm,
}: ReceiptDialogProps) {
  const byFlavor = getByFlavor(byPerson);
  const flavorEntries = Object.entries(byFlavor).sort(([, a], [, b]) => b - a);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <button
          disabled={totalWings === 0}
          className="flex-1 py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:from-stone-100 disabled:to-stone-100 disabled:text-stone-400 disabled:shadow-none text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 shadow-md shadow-orange-500/20 flex items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98] touch-manipulation"
        >
          <Receipt className="h-4 w-4" />
          Receipt
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[85vh]">
        <DialogHeader className="sr-only">
          <DialogTitle>Current Order Receipt</DialogTitle>
        </DialogHeader>

        {/* Fixed header */}
        <div className="bg-white shrink-0">
          <div className="text-center pt-6 sm:pt-8 pb-4 sm:pb-5 px-4 sm:px-6">
            <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 items-center justify-center shadow-md shadow-orange-500/20 mb-3">
              <Feather className="h-5 w-5 sm:h-6 sm:w-6 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">
              Order #{orderNumber}
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">Review and confirm</p>
          </div>
          <div className="border-t-2 border-dashed border-stone-200 mx-4 sm:mx-6" />
          <div className="px-4 sm:px-6 py-2.5 sm:py-3 flex justify-between text-[11px] text-stone-400 font-mono">
            <span>
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span>
              {new Date().toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="border-t-2 border-dashed border-stone-200 mx-4 sm:mx-6" />
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto scrollbar-thin bg-white">
          {/* Order Items by Person */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 space-y-4">
            {Object.entries(byPerson).map(([personName, flavorCounts]) => {
              const personTotal = Object.values(flavorCounts).reduce(
                (a, b) => a + b,
                0
              );
              return (
                <div key={personName}>
                  <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">
                    {personName}
                  </div>
                  <div className="space-y-1.5">
                    {Object.entries(flavorCounts).map(([flavor, count]) => (
                      <div
                        key={`receipt-${personName}-${flavor}`}
                        className="flex justify-between items-baseline font-mono text-xs sm:text-sm"
                      >
                        <span className="text-stone-700">
                          <span className="text-stone-400 mr-2">
                            {count}x
                          </span>
                          {flavor}
                        </span>
                        <span className="text-stone-400 text-[10px] sm:text-xs flex-shrink-0 ml-2">
                          {count} order{count > 1 ? "s" : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-baseline font-mono text-xs text-stone-400 mt-2 pt-1.5 border-t border-stone-100">
                    <span>Subtotal</span>
                    <span className="font-semibold text-stone-600">
                      {personTotal} order{personTotal > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Flavor summary */}
          {flavorEntries.length > 0 && (
            <div className="px-4 sm:px-6 py-3 sm:py-4">
              <div className="text-[11px] font-bold text-stone-900 uppercase tracking-wider mb-2">
                Flavor summary
              </div>
              <div className="space-y-1">
                {flavorEntries.map(([flavor, count]) => (
                  <div
                    key={`summary-${flavor}`}
                    className="flex justify-between items-baseline font-mono text-xs sm:text-sm"
                  >
                    <span className="text-stone-700">
                      <span className="text-stone-400 mr-2">{count}x</span>
                      {flavor}
                    </span>
                    <span className="text-stone-400 text-[10px] sm:text-xs flex-shrink-0 ml-2">
                      {count} order{count > 1 ? "s" : ""}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t-2 border-dashed border-stone-200 mx-4 sm:mx-6" />
        </div>

        {/* Fixed footer */}
        <div className="bg-white shrink-0">
          <div className="px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
            <span className="text-sm font-bold text-stone-900 uppercase tracking-wide">
              Total
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-stone-900 tabular-nums">
              {totalWings}{" "}
              <span className="text-sm font-semibold text-stone-400">
                wings
              </span>
            </span>
          </div>
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-stone-100 bg-stone-50 pb-safe">
            <button
              onClick={onConfirm}
              className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 active:scale-[0.98] touch-manipulation"
            >
              <Check className="h-4 w-4" />
              Confirm Order
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

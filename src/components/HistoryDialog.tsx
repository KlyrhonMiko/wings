"use client";

import { History } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { OrderBatch } from "@/types";
import { groupByPerson, groupByFlavor } from "@/lib/utils";

interface HistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  confirmedBatches: OrderBatch[];
}

export function HistoryDialog({
  open,
  onOpenChange,
  confirmedBatches,
}: HistoryDialogProps) {
  const totalWings = confirmedBatches.reduce(
    (sum, b) => sum + b.items.length,
    0
  );
  const allItems = confirmedBatches.flatMap((b) => b.items);
  const byFlavor = groupByFlavor(allItems);
  const flavorEntries = Object.entries(byFlavor).sort(([, a], [, b]) => b - a);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[85vh]">
        <DialogHeader className="sr-only">
          <DialogTitle>Order History</DialogTitle>
        </DialogHeader>

        {/* Fixed header */}
        <div className="bg-white shrink-0">
          <div className="text-center pt-6 sm:pt-8 pb-4 sm:pb-5 px-4 sm:px-6">
            <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-stone-800 items-center justify-center shadow-md mb-3">
              <History className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">
              Order History
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              {confirmedBatches.length} confirmed order
              {confirmedBatches.length !== 1 ? "s" : ""} &middot; {totalWings}{" "}
              wings
            </p>
          </div>
          <div className="border-t-2 border-dashed border-stone-200 mx-4 sm:mx-6" />
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto scrollbar-thin bg-white">
          {/* Confirmed batches */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 space-y-5">
            {confirmedBatches.map((batch) => {
              const batchByPerson = groupByPerson(batch.items);
              return (
                <div key={batch.orderNumber}>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-[11px] font-bold text-stone-900 uppercase tracking-wider">
                      Order #{batch.orderNumber}
                    </span>
                    <span className="text-[10px] font-mono text-stone-300">
                      {new Date(batch.confirmedAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <div className="flex-1 h-px bg-stone-100" />
                    <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                      {batch.items.length} wing
                      {batch.items.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  {Object.entries(batchByPerson).map(
                    ([personName, flavorCounts]) => (
                      <div
                        key={`${batch.orderNumber}-${personName}`}
                        className="mb-2"
                      >
                        <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1 pl-1">
                          {personName}
                        </div>
                        <div className="space-y-1">
                          {Object.entries(flavorCounts).map(
                            ([flavor, count]) => (
                              <div
                                key={`hist-${batch.orderNumber}-${personName}-${flavor}`}
                                className="flex justify-between items-baseline font-mono text-xs sm:text-sm pl-1"
                              >
                                <span className="text-stone-700">
                                  <span className="text-stone-400 mr-2">
                                    {count}x
                                  </span>
                                  {flavor}
                                </span>
                                <span className="text-stone-400 text-[10px] sm:text-xs flex-shrink-0 ml-2">
                                  {count} pc{count > 1 ? "s" : ""}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )
                  )}
                </div>
              );
            })}
          </div>

          {/* Flavor summary (all orders) */}
          {flavorEntries.length > 0 && (
            <div className="px-4 sm:px-6 py-3 sm:py-4">
              <div className="text-[11px] font-bold text-stone-900 uppercase tracking-wider mb-2">
                Flavor summary
              </div>
              <div className="space-y-1">
                {flavorEntries.map(([flavor, count]) => (
                  <div
                    key={`hist-summary-${flavor}`}
                    className="flex justify-between items-baseline font-mono text-xs sm:text-sm"
                  >
                    <span className="text-stone-700">
                      <span className="text-stone-400 mr-2">{count}x</span>
                      {flavor}
                    </span>
                    <span className="text-stone-400 text-[10px] sm:text-xs flex-shrink-0 ml-2">
                      {count} pc{count > 1 ? "s" : ""}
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
        </div>
      </DialogContent>
    </Dialog>
  );
}

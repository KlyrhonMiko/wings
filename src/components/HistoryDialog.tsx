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
import { Separator } from "@/components/ui/separator";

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px] overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[85vh]">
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
            {confirmedBatches.map((batch, idx) => {
              const batchByPerson = groupByPerson(batch.items);
              const batchByFlavor = groupByFlavor(batch.items);
              const batchFlavorEntries = Object.entries(batchByFlavor).sort(
                ([, a], [, b]) => b - a
              );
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

                  {/* Per-order flavor summary */}
                  {batchFlavorEntries.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-stone-100">
                      <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 pl-1">
                        Summary
                      </div>
                      <div className="space-y-0.5">
                        {batchFlavorEntries.map(([flavor, count]) => (
                          <div
                            key={`summary-${batch.orderNumber}-${flavor}`}
                            className="flex justify-between items-baseline font-mono text-xs sm:text-sm pl-1"
                          >
                            <span className="text-stone-600">
                              <span className="text-stone-400 mr-2">
                                {count}x
                              </span>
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
                </div>
              );
            })}
          </div>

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

"use client";

import { LogOut, RotateCcw, Image, FileText, Feather } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Order, OrderBatch } from "@/types";
import { groupByPerson, groupByFlavor } from "@/lib/utils";

interface EndSessionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orders: Order[];
  confirmedBatches: OrderBatch[];
  allSessionOrders: Order[];
  byPerson: Record<string, Record<string, number>>;
  exporting: boolean;
  onExportImage: () => void;
  onExportPdf: () => void;
  onNewSession: () => void;
}

export function EndSessionDialog({
  open,
  onOpenChange,
  orders,
  confirmedBatches,
  allSessionOrders,
  byPerson,
  exporting,
  onExportImage,
  onExportPdf,
  onNewSession,
}: EndSessionDialogProps) {
  const sessionByPerson = groupByPerson(allSessionOrders);
  const sessionByFlavor = groupByFlavor(allSessionOrders);
  const sessionTotalWings = allSessionOrders.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <button
          disabled={confirmedBatches.length === 0 && orders.length === 0}
          className="w-full py-2.5 sm:py-3 bg-stone-800 hover:bg-stone-900 disabled:bg-stone-100 disabled:text-stone-300 text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98] touch-manipulation"
        >
          <LogOut className="h-3.5 w-3.5" />
          End Session
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[440px] overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[85vh]">
        <DialogHeader className="sr-only">
          <DialogTitle>Session Summary</DialogTitle>
        </DialogHeader>

        {/* Fixed header */}
        <div className="bg-white shrink-0">
          <div className="text-center pt-6 sm:pt-8 pb-4 sm:pb-5 px-4 sm:px-6">
            <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 items-center justify-center shadow-md shadow-orange-500/20 mb-3">
              <Feather className="h-5 w-5 sm:h-6 sm:w-6 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">
              Session Summary
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              {confirmedBatches.length + (orders.length > 0 ? 1 : 0)} order
              {confirmedBatches.length + (orders.length > 0 ? 1 : 0) !== 1
                ? "s"
                : ""}{" "}
              &middot; {sessionTotalWings} wing
              {sessionTotalWings !== 1 ? "s" : ""} total
            </p>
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
          {/* Per-person summary */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 space-y-3">
            <div className="text-[11px] font-bold text-stone-900 uppercase tracking-wider">
              Summary by Person
            </div>
            {Object.entries(sessionByPerson).map(
              ([personName, flavorCounts]) => {
                const personTotal = Object.values(flavorCounts).reduce(
                  (a, b) => a + b,
                  0
                );
                return (
                  <div key={`summary-${personName}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                        {personName}
                      </span>
                      <span className="text-[10px] font-semibold text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded-full">
                        {personTotal} wing{personTotal !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {Object.entries(flavorCounts)
                        .sort(([, a], [, b]) => b - a)
                        .map(([flavor, count]) => (
                          <div
                            key={`summary-${personName}-${flavor}`}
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
                        ))}
                    </div>
                  </div>
                );
              }
            )}
          </div>

          <div className="border-t-2 border-dashed border-stone-200 mx-4 sm:mx-6" />

          {/* Flavor totals summary */}
          <div className="px-4 sm:px-6 py-3 sm:py-4">
            <div className="text-[11px] font-bold text-stone-900 uppercase tracking-wider mb-2">
              All Flavors
            </div>
            <div className="space-y-1">
              {Object.entries(sessionByFlavor)
                .sort(([, a], [, b]) => b - a)
                .map(([flavor, count]) => (
                  <div
                    key={`total-${flavor}`}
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

          <div className="border-t-2 border-dashed border-stone-200 mx-4 sm:mx-6" />

          {/* Order-by-order breakdown */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 space-y-4">
            <div className="text-[11px] font-bold text-stone-900 uppercase tracking-wider">
              Order Details
            </div>
            {confirmedBatches.map((batch) => {
              const batchByPerson = groupByPerson(batch.items);
              return (
                <div key={batch.orderNumber}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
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
                        className="mb-1.5"
                      >
                        <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1 pl-1">
                          {personName}
                        </div>
                        <div className="space-y-0.5">
                          {Object.entries(flavorCounts).map(
                            ([flavor, count]) => (
                              <div
                                key={`session-${batch.orderNumber}-${personName}-${flavor}`}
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

            {/* Current unconfirmed order (if any) */}
            {orders.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                    Order #{confirmedBatches.length + 1}
                  </span>
                  <div className="flex-1 h-px bg-stone-100" />
                  <span className="text-[10px] font-semibold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded-full">
                    Current
                  </span>
                </div>
                {Object.entries(byPerson).map(([personName, flavorCounts]) => (
                  <div key={`current-${personName}`} className="mb-1.5">
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1 pl-1">
                      {personName}
                    </div>
                    <div className="space-y-0.5">
                      {Object.entries(flavorCounts).map(([flavor, count]) => (
                        <div
                          key={`session-current-${personName}-${flavor}`}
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
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Fixed footer */}
        <div className="bg-white shrink-0">
          <div className="border-t-2 border-dashed border-stone-200 mx-4 sm:mx-6" />

          {/* Grand Total */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
            <span className="text-sm font-bold text-stone-900 uppercase tracking-wide">
              Grand Total
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-stone-900 tabular-nums">
              {sessionTotalWings}{" "}
              <span className="text-sm font-semibold text-stone-400">
                wings
              </span>
            </span>
          </div>

          {/* Actions */}
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-stone-100 bg-stone-50 pb-safe space-y-2">
            {/* Export row */}
            <div className="flex gap-2">
              <button
                onClick={onExportImage}
                disabled={exporting}
                className="flex-1 py-2.5 sm:py-3 bg-stone-200 hover:bg-stone-300 disabled:opacity-50 text-stone-700 text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98] touch-manipulation"
              >
                <Image className="h-4 w-4" />
                {exporting ? "..." : "Image"}
              </button>
              <button
                onClick={onExportPdf}
                disabled={exporting}
                className="flex-1 py-2.5 sm:py-3 bg-stone-200 hover:bg-stone-300 disabled:opacity-50 text-stone-700 text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98] touch-manipulation"
              >
                <FileText className="h-4 w-4" />
                {exporting ? "..." : "PDF"}
              </button>
            </div>
            {/* New Session */}
            <button
              onClick={onNewSession}
              className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 active:scale-[0.98] touch-manipulation"
            >
              <RotateCcw className="h-4 w-4" />
              New Session
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

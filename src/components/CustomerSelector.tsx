"use client";

import { useState, useRef } from "react";
import { Plus, UserPlus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toCamelCase } from "@/lib/utils";
import { LONG_PRESS_MS } from "@/constants";

interface CustomerSelectorProps {
  customers: string[];
  orderingFor: string;
  onSelectCustomer: (name: string) => void;
  onAddCustomer: (name: string) => boolean;
  onRemoveCustomer: (name: string) => void;
}

export function CustomerSelector({
  customers,
  orderingFor,
  onSelectCustomer,
  onAddCustomer,
  onRemoveCustomer,
}: CustomerSelectorProps) {
  const [addCustomerOpen, setAddCustomerOpen] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [confirmRemoveCustomer, setConfirmRemoveCustomer] = useState<
    string | null
  >(null);

  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTriggeredRef = useRef(false);

  const handleAddCustomer = () => {
    const name = newCustomerName.trim();
    if (name) {
      const added = onAddCustomer(name);
      if (added) {
        setNewCustomerName("");
        setAddCustomerOpen(false);
      }
    }
  };

  const executeRemoveCustomer = () => {
    if (!confirmRemoveCustomer) return;
    onRemoveCustomer(confirmRemoveCustomer);
    setConfirmRemoveCustomer(null);
  };

  const cancelLongPress = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <p className="text-[10px] sm:text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
        Ordering for
      </p>
      <p className="text-[10px] text-stone-300 mb-1">
        Hold a name to remove
      </p>
      <div className="flex items-center gap-1.5 flex-wrap">
        {customers.map((name) => (
          <span
            key={name}
            role="group"
            className={
              "inline-flex items-center justify-center rounded-full text-[11px] sm:text-xs font-semibold touch-manipulation select-none " +
              (orderingFor === name
                ? "bg-orange-500 text-white shadow-sm shadow-orange-500/25 px-3 py-1 sm:px-3.5 sm:py-1.5"
                : "bg-stone-100 text-stone-500 hover:bg-orange-50 hover:text-orange-600 px-3 py-1 sm:px-3.5 sm:py-1.5")
            }
            onTouchStart={() => {
              longPressTriggeredRef.current = false;
              if (longPressTimerRef.current)
                clearTimeout(longPressTimerRef.current);
              longPressTimerRef.current = setTimeout(() => {
                longPressTimerRef.current = null;
                longPressTriggeredRef.current = true;
                setConfirmRemoveCustomer(name);
              }, LONG_PRESS_MS);
            }}
            onTouchEnd={cancelLongPress}
            onTouchMove={cancelLongPress}
            onMouseDown={() => {
              longPressTriggeredRef.current = false;
              if (longPressTimerRef.current)
                clearTimeout(longPressTimerRef.current);
              longPressTimerRef.current = setTimeout(() => {
                longPressTimerRef.current = null;
                longPressTriggeredRef.current = true;
                setConfirmRemoveCustomer(name);
              }, LONG_PRESS_MS);
            }}
            onMouseUp={cancelLongPress}
            onMouseLeave={cancelLongPress}
          >
            <button
              type="button"
              onClick={() => {
                if (longPressTriggeredRef.current) {
                  longPressTriggeredRef.current = false;
                  return;
                }
                onSelectCustomer(name);
              }}
              className="text-center"
            >
              {name}
            </button>
          </span>
        ))}

        {/* Add Customer */}
        <Dialog open={addCustomerOpen} onOpenChange={setAddCustomerOpen}>
          <DialogTrigger asChild>
            {customers.length === 0 ? (
              <button
                type="button"
                className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border-2 border-dashed border-stone-200 text-stone-400 hover:border-orange-300 hover:text-orange-500 transition-colors touch-manipulation flex items-center gap-1.5"
                title="Add customer"
              >
                <UserPlus className="h-3 w-3" />
                Add customer
              </button>
            ) : (
              <button
                type="button"
                className="h-[28px] w-[28px] sm:h-[30px] sm:w-[30px] rounded-full border-2 border-dashed border-stone-200 flex items-center justify-center text-stone-300 hover:border-orange-300 hover:text-orange-400 transition-colors touch-manipulation"
                title="Add customer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            )}
          </DialogTrigger>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader className="sr-only">
              <DialogTitle>Add Customer</DialogTitle>
            </DialogHeader>
            <div className="text-center pt-4 sm:pt-6 pb-3 px-4 sm:px-6">
              <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 items-center justify-center shadow-md shadow-orange-500/20 mb-3">
                <UserPlus className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 tracking-tight">
                Add Customer
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">Enter a name to start ordering</p>
            </div>
            <div className="px-4 sm:px-6 pb-5 sm:pb-6 pb-safe space-y-3">
              <Input
                placeholder="Customer name"
                value={newCustomerName}
                onChange={(e) => setNewCustomerName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCustomer();
                  }
                }}
                className="h-11 text-base"
                autoFocus
              />
              <button
                onClick={handleAddCustomer}
                disabled={
                  !newCustomerName.trim() ||
                  customers.some(
                    (c) =>
                      c.toLowerCase() ===
                      toCamelCase(newCustomerName.trim()).toLowerCase()
                  )
                }
                className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:from-stone-100 disabled:to-stone-100 disabled:text-stone-400 disabled:shadow-none text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 active:scale-[0.98] touch-manipulation"
              >
                <UserPlus className="h-4 w-4" />
                Add Customer
              </button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Confirm Remove Customer */}
        <Dialog
          open={confirmRemoveCustomer !== null}
          onOpenChange={(open) => {
            if (!open) setConfirmRemoveCustomer(null);
          }}
        >
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader className="sr-only">
              <DialogTitle>Remove Customer</DialogTitle>
            </DialogHeader>
            <div className="text-center pt-4 sm:pt-6 pb-3 px-4 sm:px-6">
              <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-red-100 items-center justify-center mb-3">
                <Trash2 className="h-5 w-5 sm:h-6 sm:w-6 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 tracking-tight">
                Remove Customer
              </h3>
              <p className="text-sm text-stone-500 mt-1">
                Remove{" "}
                <span className="font-semibold text-stone-700">
                  {confirmRemoveCustomer}
                </span>{" "}
                from the list?
              </p>
            </div>
            <div className="px-4 sm:px-6 pb-5 sm:pb-6 pb-safe space-y-2">
              <button
                onClick={executeRemoveCustomer}
                className="w-full py-2.5 sm:py-3 bg-red-500 hover:bg-red-600 text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] touch-manipulation"
              >
                Remove
              </button>
              <button
                onClick={() => setConfirmRemoveCustomer(null)}
                className="w-full py-2.5 sm:py-3 bg-stone-100 hover:bg-stone-200 text-stone-600 text-sm sm:text-base font-medium rounded-xl transition-all duration-200 flex items-center justify-center active:scale-[0.98] touch-manipulation"
              >
                Cancel
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

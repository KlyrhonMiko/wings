"use client";

import { useState, useRef } from "react";
import { Plus, UserPlus } from "lucide-react";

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
          <DialogContent className="sm:max-w-[360px]">
            <DialogHeader>
              <DialogTitle>Add Customer</DialogTitle>
            </DialogHeader>
            <div className="flex gap-2 pt-2">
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
                className="flex-1"
              />
              <Button
                onClick={handleAddCustomer}
                disabled={
                  !newCustomerName.trim() ||
                  customers.some(
                    (c) =>
                      c.toLowerCase() ===
                      toCamelCase(newCustomerName.trim()).toLowerCase()
                  )
                }
                className="bg-orange-500 hover:bg-orange-600"
              >
                <UserPlus className="h-4 w-4 mr-1.5" />
                Add
              </Button>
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
          <DialogContent className="sm:max-w-[320px]">
            <DialogHeader>
              <DialogTitle>Remove Customer</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-stone-500">
              Remove{" "}
              <span className="font-semibold text-stone-700">
                {confirmRemoveCustomer}
              </span>{" "}
              from the list?
            </p>
            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setConfirmRemoveCustomer(null)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={executeRemoveCustomer}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white"
              >
                Remove
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

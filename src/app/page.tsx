"use client";

import { useState } from "react";
import { RotateCcw, History, UserX } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useOrders } from "@/hooks/useOrders";
import { useCustomers } from "@/hooks/useCustomers";
import { useExport } from "@/hooks/useExport";
import { groupByPerson, countByFlavorForCustomer } from "@/lib/utils";

import { LoadingScreen } from "@/components/LoadingScreen";
import { Header } from "@/components/Header";
import { FlavorGrid } from "@/components/FlavorGrid";
import { CustomerSelector } from "@/components/CustomerSelector";
import { OrderItems } from "@/components/OrderItems";
import { ReceiptDialog } from "@/components/ReceiptDialog";
import { HistoryDialog } from "@/components/HistoryDialog";
import { EndSessionDialog } from "@/components/EndSessionDialog";
import { ExportReceipt } from "@/components/ExportReceipt";

export default function Home() {
  // ── Hooks ──
  const {
    orders,
    confirmedBatches,
    allSessionOrders,
    addOrder,
    incrementFlavor,
    decrementFlavor,
    confirmOrder,
    clearOrders,
    resetSession,
  } = useOrders();

  const {
    flavors,
    customers,
    orderingFor,
    effectiveCustomer,
    isLoaded,
    setOrderingFor,
    addFlavor,
    editFlavor,
    deleteFlavor,
    addCustomer,
    removeCustomer,
    clearCustomers,
    clearLocalStorage,
  } = useCustomers();

  const { receiptRef, exporting, exportAsImage, exportAsPdf } = useExport();

  // ── Local UI state ──
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [endSessionOpen, setEndSessionOpen] = useState(false);
  const [showNoCustomerAlert, setShowNoCustomerAlert] = useState(false);

  // ── Derived data ──
  const byPerson = groupByPerson(orders);
  const activeCustomerCounts = countByFlavorForCustomer(
    orders,
    effectiveCustomer
  );
  const totalWings = orders.length;

  // ── Handlers ──
  const handleSelectFlavor = (flavor: string) => {
    if (customers.length === 0) {
      setShowNoCustomerAlert(true);
      return;
    }
    addOrder(flavor, orderingFor);
  };

  const handleConfirmOrder = () => {
    confirmOrder();
    setReceiptOpen(false);
  };

  const handleNewSession = () => {
    resetSession();
    clearCustomers();
    setEndSessionOpen(false);
  };

  // ── Loading ──
  if (!isLoaded) {
    return <LoadingScreen />;
  }

  return (
    <main className="flex flex-col md:flex-row min-h-[100dvh] md:h-[100dvh] w-full md:overflow-hidden">
      {/* ───── Left: Menu Grid ───── */}
      <div className="flex-1 flex flex-col overflow-hidden bg-stone-50/80">
        <Header
          flavors={flavors}
          onAddFlavor={addFlavor}
          onEditFlavor={editFlavor}
          onDeleteFlavor={deleteFlavor}
          onClearLocalStorage={clearLocalStorage}
        />
        <FlavorGrid
          flavors={flavors}
          activeCustomerCounts={activeCustomerCounts}
          onSelectFlavor={handleSelectFlavor}
        />
      </div>

      {/* ───── Right: Order Panel ───── */}
      <div className="w-full md:w-[380px] bg-white border-t md:border-t-0 md:border-l border-stone-200/80 flex flex-col md:shadow-[-8px_0_30px_-12px_rgba(0,0,0,0.08)] z-10 min-h-[40vh] md:min-h-0 md:h-auto">
        {/* Panel Header + Customer Selector */}
        <div className="px-3.5 pt-3.5 pb-3 sm:px-5 sm:pt-5 sm:pb-4 border-b border-stone-100">
          <div className="flex items-center justify-between mb-2.5 sm:mb-3.5">
            <h2 className="text-sm sm:text-[15px] font-bold text-stone-900">
              Current Order
            </h2>
            {totalWings > 0 && (
              <span className="text-[11px] sm:text-xs font-semibold text-orange-600 bg-orange-50 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full">
                {totalWings} {totalWings === 1 ? "wing" : "wings"}
              </span>
            )}
          </div>
          <CustomerSelector
            customers={customers}
            orderingFor={orderingFor}
            onSelectCustomer={setOrderingFor}
            onAddCustomer={addCustomer}
            onRemoveCustomer={removeCustomer}
          />
        </div>

        {/* Order Items */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <OrderItems
            byPerson={byPerson}
            onIncrement={(flavor, name) => incrementFlavor(flavor, name)}
            onDecrement={(flavor, name) => decrementFlavor(flavor, name)}
          />
        </div>

        {/* Footer — Total, Receipt, New Order & End Session */}
        <div className="border-t border-stone-100 p-3.5 sm:p-5 space-y-2.5 sm:space-y-3 pb-[calc(0.875rem+env(safe-area-inset-bottom))] sm:pb-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium text-stone-400">
                Total Wings
              </span>
              {confirmedBatches.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHistoryOpen(true)}
                  className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-1.5 py-0.5 rounded-full transition-colors touch-manipulation flex items-center gap-1"
                >
                  <History className="h-2.5 w-2.5" />
                  {confirmedBatches.length} order
                  {confirmedBatches.length > 1 ? "s" : ""}
                </button>
              )}
            </div>
            <span className="text-2xl sm:text-3xl font-extrabold text-stone-900 tabular-nums">
              {totalWings}
            </span>
          </div>

          {/* Order History Dialog */}
          <HistoryDialog
            open={historyOpen}
            onOpenChange={setHistoryOpen}
            confirmedBatches={confirmedBatches}
          />

          {/* Receipt + New Order row */}
          <div className="flex gap-2">
            <ReceiptDialog
              open={receiptOpen}
              onOpenChange={setReceiptOpen}
              byPerson={byPerson}
              totalWings={totalWings}
              orderNumber={confirmedBatches.length + 1}
              onConfirm={handleConfirmOrder}
            />

            {/* New Order (clear without confirming) */}
            <button
              onClick={clearOrders}
              disabled={orders.length === 0}
              className="py-2.5 sm:py-3 px-4 bg-stone-100 hover:bg-stone-200 disabled:bg-stone-50 disabled:text-stone-300 text-stone-600 text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-[0.98] touch-manipulation"
              title="Clear current order"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* End Session */}
          <EndSessionDialog
            open={endSessionOpen}
            onOpenChange={setEndSessionOpen}
            orders={orders}
            confirmedBatches={confirmedBatches}
            allSessionOrders={allSessionOrders}
            byPerson={byPerson}
            exporting={exporting}
            onExportImage={exportAsImage}
            onExportPdf={exportAsPdf}
            onNewSession={handleNewSession}
          />

          {/* Alert: No Customer Selected */}
          <Dialog open={showNoCustomerAlert} onOpenChange={setShowNoCustomerAlert}>
            <DialogContent className="sm:max-w-[400px]">
              <DialogHeader className="sr-only">
                <DialogTitle>No Customer Selected</DialogTitle>
              </DialogHeader>
              <div className="text-center pt-4 sm:pt-6 pb-3 px-4 sm:px-6">
                <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-amber-100 items-center justify-center mb-3">
                  <UserX className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 tracking-tight">
                  No Customer Selected
                </h3>
                <p className="text-sm text-stone-500 mt-1">
                  Please add a customer first before placing an order.
                </p>
              </div>
              <div className="px-4 sm:px-6 pb-5 sm:pb-6 pb-safe">
                <button
                  onClick={() => setShowNoCustomerAlert(false)}
                  className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 shadow-md shadow-orange-500/20 flex items-center justify-center active:scale-[0.98] touch-manipulation"
                >
                  Got it
                </button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Hidden receipt for export capture */}
      <ExportReceipt
        ref={receiptRef}
        orders={orders}
        confirmedBatches={confirmedBatches}
        allSessionOrders={allSessionOrders}
        byPerson={byPerson}
      />
    </main>
  );
}

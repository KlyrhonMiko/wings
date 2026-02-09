"use client";

import { useState } from "react";

import type { Order, OrderBatch } from "@/types";

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [confirmedBatches, setConfirmedBatches] = useState<OrderBatch[]>([]);

  const addOrder = (flavor: string, customerName: string) => {
    const name = customerName.trim() || "—";
    const newOrder: Order = { id: Date.now(), flavor, name };
    setOrders((prev) => [newOrder, ...prev]);
  };

  const removeOrder = (id: number) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const incrementFlavor = (flavor: string, customerName: string) => {
    addOrder(flavor, customerName);
  };

  const decrementFlavor = (flavor: string, customerName: string) => {
    const matchName = customerName.trim() || "—";
    setOrders((prev) => {
      const lastIndex = prev.findLastIndex(
        (o) => o.flavor === flavor && o.name === matchName
      );
      if (lastIndex === -1) return prev;
      return prev.filter((_, i) => i !== lastIndex);
    });
  };

  const confirmOrder = () => {
    if (orders.length === 0) return;
    const batch: OrderBatch = {
      orderNumber: confirmedBatches.length + 1,
      items: [...orders],
      confirmedAt: Date.now(),
    };
    setConfirmedBatches((prev) => [...prev, batch]);
    setOrders([]);
  };

  const clearOrders = () => setOrders([]);

  const resetSession = () => {
    setOrders([]);
    setConfirmedBatches([]);
  };

  // All orders across confirmed batches + current
  const allSessionOrders: Order[] = [
    ...confirmedBatches.flatMap((b) => b.items),
    ...orders,
  ];

  return {
    orders,
    confirmedBatches,
    allSessionOrders,
    addOrder,
    removeOrder,
    incrementFlavor,
    decrementFlavor,
    confirmOrder,
    clearOrders,
    resetSession,
  };
}

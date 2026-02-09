"use client";

import { useState, useEffect } from "react";

import { FlavorManager } from "@/components/FlavorManager"; // Import FlavorManager

interface Order {
  id: number;
  flavor: string;
}

const DEFAULT_FLAVORS = [
  "Sizzling Sisig",
  "Takoyaki",
  "Classic Buffalo",
  "Extra Spicy Buffalo",
  "Nacho Cheese",
  "Salted Egg",
  "Honey Garlic",
  "Butter 'n Basil",
  "Korean BBQ",
  "Garlic Parmesan",
  "Yangnyeom",
  "Spicy Maple",
];

export default function Home() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [flavors, setFlavors] = useState<string[]>(DEFAULT_FLAVORS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load flavors from localStorage on mount
  useEffect(() => {
    const savedFlavors = localStorage.getItem("wing-flavors");
    if (savedFlavors) {
      try {
        setFlavors(JSON.parse(savedFlavors));
      } catch (e) {
        console.error("Failed to parse flavors", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save flavors to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("wing-flavors", JSON.stringify(flavors));
    }
  }, [flavors, isLoaded]);

  const handleAddOrder = (flavor: string) => {
    const newOrder = {
      id: Date.now(),
      flavor,
    };
    setOrders((prev) => [newOrder, ...prev]);
  };

  const removeOrder = (id: number) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const handleAddFlavor = (newFlavor: string) => {
    if (!flavors.includes(newFlavor)) {
      setFlavors([...flavors, newFlavor]);
    }
  };

  const handleEditFlavor = (oldFlavor: string, newFlavor: string) => {
    setFlavors(flavors.map(f => f === oldFlavor ? newFlavor : f));
  };

  const handleDeleteFlavor = (flavorToDelete: string) => {
    setFlavors(flavors.filter(f => f !== flavorToDelete));
  };




  const incrementFlavor = (flavor: string) => {
    handleAddOrder(flavor);
  };

  const decrementFlavor = (flavor: string) => {
    // Find the last order with this flavor
    const lastOrderIndex = orders.map(o => o.flavor).lastIndexOf(flavor);
    if (lastOrderIndex !== -1) {
      const orderToRemove = orders[lastOrderIndex];
      removeOrder(orderToRemove.id);
    }
  };

  // Calculate order summary
  const orderSummary = orders.reduce((acc, order) => {
    acc[order.flavor] = (acc[order.flavor] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalWings = orders.length;

  if (!isLoaded) {
    return null; // or a loading spinner
  }

  return (
    <main className="flex flex-col md:flex-row h-screen w-full bg-slate-50 overflow-hidden">
      {/* Left Side: Flavor Grid */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto h-full flex flex-col">
          <header className="mb-6 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Wingman POS</h1>
              <p className="text-slate-500">Quickly record flavor entries.</p>
            </div>
            <FlavorManager
              flavors={flavors}
              onAddFlavor={handleAddFlavor}
              onEditFlavor={handleEditFlavor}
              onDeleteFlavor={handleDeleteFlavor}
            />
          </header>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 flex-1 content-start">
            {flavors.map((flavor) => (
              <button
                key={flavor}
                onClick={() => handleAddOrder(flavor)}
                className="flex flex-col items-center justify-center p-6 h-32 bg-white rounded-xl shadow-sm border-2 border-slate-100 hover:border-indigo-500 hover:shadow-md transition-all active:scale-95 group"
              >
                <span className="text-xl font-bold text-slate-800 group-hover:text-indigo-600">{flavor}</span>
              </button>
            ))}


          </div>
        </div>
      </div>

      {/* Right Side: Order Summary / Receipt */}
      <div className="w-full md:w-96 bg-white border-t md:border-t-0 md:border-l border-slate-200 flex flex-col shadow-xl z-10 h-1/3 md:h-auto">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-800 uppercase tracking-wide">Current Order</h2>
          <p className="text-sm text-slate-500">Session Summary</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {Object.entries(orderSummary).length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
              <span className="text-4xl mb-2">🍗</span>
              <p>No wings added yet</p>
            </div>
          ) : (
            Object.entries(orderSummary).map(([flavor, count]) => (
              <div key={flavor} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100 group">
                <div className="flex items-center gap-3">
                  <div className="bg-indigo-600 text-white text-xs font-bold h-6 w-6 rounded-full flex items-center justify-center">
                    {count}
                  </div>
                  <span className="font-medium text-slate-900">{flavor}</span>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => decrementFlavor(flavor)}
                    className="h-7 w-7 flex items-center justify-center rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    title="Remove one"
                  >
                    -
                  </button>
                  <button
                    onClick={() => incrementFlavor(flavor)}
                    className="h-7 w-7 flex items-center justify-center rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                    title="Add one"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Recent History / Log (Optional, maybe keep it collapsible or at bottom) */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 max-h-48 overflow-y-auto">
          <h3 className="text-xs font-semibold text-slate-400 uppercase mb-2">Recent Log</h3>
          <ul className="space-y-1">
            {orders.slice(0, 5).map((order) => (
              <li key={order.id} className="text-xs flex justify-between text-slate-500">
                <span>{order.flavor}</span>
                <button
                  onClick={() => removeOrder(order.id)}
                  className="text-red-400 hover:text-red-600"
                  title="Remove"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 bg-slate-900 text-white mt-auto">
          <div className="flex justify-between items-end mb-4">
            <span className="text-slate-400 font-medium">Total Wings</span>
            <span className="text-4xl font-bold">{totalWings}</span>
          </div>
          <button
            onClick={() => setOrders([])}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 font-medium transition-colors"
            disabled={orders.length === 0}
          >
            Start New Order
          </button>
        </div>
      </div>
    </main>
  );
}

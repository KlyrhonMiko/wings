"use client";

import { useState, useEffect } from "react";
import { toCamelCase } from "@/lib/utils";
import { DEFAULT_FLAVORS, DEFAULT_CUSTOMERS } from "@/constants";

export function useCustomers() {
  const [flavors, setFlavors] = useState<string[]>(DEFAULT_FLAVORS);
  const [customers, setCustomers] = useState<string[]>(DEFAULT_CUSTOMERS);
  const [orderingFor, setOrderingFor] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedFlavors = localStorage.getItem("wing-flavors");
    if (savedFlavors) {
      try {
        setFlavors(JSON.parse(savedFlavors));
      } catch (e) {
        console.error("Failed to parse flavors", e);
      }
    }
    const savedCustomers = localStorage.getItem("wing-customers");
    if (savedCustomers) {
      try {
        const parsed = JSON.parse(savedCustomers) as string[];
        const normalized = parsed.map((name) => toCamelCase(name));
        setCustomers(normalized);
        setOrderingFor(normalized.length > 0 ? normalized[0] : "");
      } catch (e) {
        console.error("Failed to parse customers", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Persist flavors
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("wing-flavors", JSON.stringify(flavors));
    }
  }, [flavors, isLoaded]);

  // Persist customers
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("wing-customers", JSON.stringify(customers));
    }
  }, [customers, isLoaded]);

  // Flavor CRUD
  const addFlavor = (newFlavor: string) => {
    if (!flavors.includes(newFlavor)) {
      setFlavors((prev) => [...prev, newFlavor]);
    }
  };

  const editFlavor = (oldFlavor: string, newFlavor: string) => {
    setFlavors((prev) => prev.map((f) => (f === oldFlavor ? newFlavor : f)));
  };

  const deleteFlavor = (flavorToDelete: string) => {
    setFlavors((prev) => prev.filter((f) => f !== flavorToDelete));
  };

  // Customer CRUD
  const addCustomer = (name: string) => {
    const normalizedName = toCamelCase(name);
    const isDuplicate = customers.some(
      (c) => c.toLowerCase() === normalizedName.toLowerCase()
    );
    if (!isDuplicate) {
      setCustomers((c) => [...c, normalizedName]);
      setOrderingFor(normalizedName);
      return true;
    }
    return false;
  };

  const removeCustomer = (name: string) => {
    setCustomers((c) => c.filter((n) => n !== name));
    if (orderingFor === name) {
      const remaining = customers.filter((n) => n !== name);
      setOrderingFor(remaining.length > 0 ? remaining[0] : "");
    }
  };

  const clearCustomers = () => {
    setCustomers([]);
    setOrderingFor("");
  };

  const clearLocalStorage = () => {
    localStorage.removeItem("wing-flavors");
    localStorage.removeItem("wing-customers");
    setFlavors(DEFAULT_FLAVORS);
    setCustomers(DEFAULT_CUSTOMERS);
    setOrderingFor("");
  };

  const effectiveCustomer = orderingFor.trim() || "—";

  return {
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
  };
}

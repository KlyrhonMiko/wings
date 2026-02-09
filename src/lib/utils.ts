import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

import type { Order } from "@/types"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

/** Normalize a name to Title Case */
export function toCamelCase(str: string): string {
    return str
        .trim()
        .split(/\s+/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ");
}

/** Group orders by person name, then by flavor with counts */
export function groupByPerson(
    orders: Order[]
): Record<string, Record<string, number>> {
    return orders.reduce(
        (acc, order) => {
            const n = order.name || "—";
            if (!acc[n]) acc[n] = {};
            acc[n][order.flavor] = (acc[n][order.flavor] || 0) + 1;
            return acc;
        },
        {} as Record<string, Record<string, number>>
    );
}

/** Group orders by flavor with counts */
export function groupByFlavor(
    orders: Order[]
): Record<string, number> {
    return orders.reduce(
        (acc, o) => {
            acc[o.flavor] = (acc[o.flavor] || 0) + 1;
            return acc;
        },
        {} as Record<string, number>
    );
}

/** Count orders per flavor for a specific customer */
export function countByFlavorForCustomer(
    orders: Order[],
    customer: string
): Record<string, number> {
    return orders
        .filter((o) => o.name === customer)
        .reduce(
            (acc, o) => {
                acc[o.flavor] = (acc[o.flavor] || 0) + 1;
                return acc;
            },
            {} as Record<string, number>
        );
}

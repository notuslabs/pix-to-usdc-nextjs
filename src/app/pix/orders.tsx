"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { Card } from "@/components/card";
import { unwrap } from "@/lib/unwrap";
import { listRampOrders } from "@/server/ramp";

export type OrdersProps = { walletAddress: string };

export function Orders({ walletAddress }: OrdersProps) {
  const { data: orders } = useSuspenseQuery({
    queryKey: ["ramp-orders", walletAddress],
    queryFn: () => unwrap(listRampOrders(walletAddress)),
    refetchInterval: 5_000,
  });

  return (
    <Card title="Pix orders">
      {orders.length === 0 && <p className="text-sm text-neutral-600">No deposits or withdrawals yet.</p>}
      <ul className="flex flex-col gap-2 text-sm">
        {orders.map((order) => (
          <li key={order.id} className="flex justify-between gap-2">
            <span>{order.type === "ON_RAMP" ? "Deposit" : "Withdrawal"}</span>
            <span>{new Date(order.createdAt).toLocaleString()}</span>
            <span className="font-medium">{order.status}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

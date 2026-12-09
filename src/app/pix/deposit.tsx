"use client";

import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { Input } from "@/components/input";
import { unwrap } from "@/lib/unwrap";
import { createDeposit, quoteDeposit } from "@/server/ramp";
import { PixCharge } from "./pix-charge";

export type DepositProps = { identityId: string; walletAddress: string };

export function Deposit({ identityId, walletAddress }: DepositProps) {
  const {
    mutate: quote,
    data: depositQuote,
    isPending: isQuoting,
    error: quoteError,
  } = useMutation({
    mutationFn: (form: FormData) =>
      unwrap(quoteDeposit({ identityId, walletAddress, amountInBRL: String(form.get("amountInBRL")) })),
  });
  const {
    mutate: createOrder,
    data: order,
    isPending: isCreatingOrder,
    error: orderError,
  } = useMutation({ mutationFn: (quoteId: string) => unwrap(createDeposit(quoteId)) });

  return (
    <Card title="Deposit with Pix">
      <form action={quote} className="flex flex-col gap-3">
        <Input label="Amount in BRL" name="amountInBRL" type="number" min="1" step="0.01" required />
        <Button type="submit" disabled={isQuoting}>
          {isQuoting ? "Quoting…" : "Quote"}
        </Button>
      </form>
      <ErrorText error={quoteError} />
      {depositQuote && !order && (
        <div className="flex flex-col gap-2 text-sm">
          <p>
            Pay {depositQuote.from.amount} BRL, receive {depositQuote.to.amount} USDC. Valid until{" "}
            {new Date(depositQuote.expiresAt).toLocaleTimeString()}.
          </p>
          <Button onClick={() => createOrder(depositQuote.quoteId)} disabled={isCreatingOrder}>
            {isCreatingOrder ? "Creating the charge…" : "Create the Pix charge"}
          </Button>
        </div>
      )}
      <ErrorText error={orderError} />
      {order?.depositInstructions.type === "PIX" && (
        <PixCharge pixKey={order.depositInstructions.pixKey} base64QrCode={order.depositInstructions.base64QrCode} />
      )}
    </Card>
  );
}

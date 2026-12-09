"use client";

import { useMutation } from "@tanstack/react-query";
import { isHex } from "viem";
import type { PrivateKeyAccount } from "viem/accounts";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { Input } from "@/components/input";
import { unwrap } from "@/lib/unwrap";
import { createWithdrawal, executeUserOperation, quoteWithdrawal } from "@/server/ramp";

export type WithdrawProps = { identityId: string; walletAddress: string; signer: PrivateKeyAccount };

export function Withdraw({ identityId, walletAddress, signer }: WithdrawProps) {
  const {
    mutate: quote,
    data: withdrawalQuote,
    variables: quotedForm,
    isPending: isQuoting,
    error: quoteError,
  } = useMutation({
    mutationFn: (form: FormData) =>
      unwrap(quoteWithdrawal({ identityId, walletAddress, amountInUSDC: String(form.get("amountInUSDC")) })),
  });
  const {
    mutate: withdraw,
    data: order,
    isPending: isWithdrawing,
    error: withdrawError,
  } = useMutation({
    mutationFn: async ({ quoteId, pixKey }: { quoteId: string; pixKey: string }) => {
      const order = await unwrap(createWithdrawal({ quoteId, pixKey }));
      const { userOperationHash } = order.withdrawalInstructions;
      if (!isHex(userOperationHash)) throw new Error("The order returned an invalid operation hash");

      const signature = await signer.signMessage({ message: { raw: userOperationHash } });
      await unwrap(executeUserOperation({ userOperationHash, signature }));
      return order;
    },
  });

  return (
    <Card title="Withdraw to a Pix key">
      <form action={quote} className="flex flex-col gap-3">
        <Input label="Amount in USDC" name="amountInUSDC" type="number" min="1" step="0.01" required />
        <Input label="Pix key in the user's own name" name="pixKey" required />
        <Button type="submit" disabled={isQuoting}>
          {isQuoting ? "Quoting…" : "Quote"}
        </Button>
      </form>
      <ErrorText error={quoteError} />
      {withdrawalQuote && quotedForm && !order && (
        <div className="flex flex-col gap-2 text-sm">
          <p>
            Send {withdrawalQuote.from.amount} USDC, receive {withdrawalQuote.to.amount} BRL.
          </p>
          <Button
            onClick={() => withdraw({ quoteId: withdrawalQuote.quoteId, pixKey: String(quotedForm.get("pixKey")) })}
            disabled={isWithdrawing}
          >
            {isWithdrawing ? "Signing and sending…" : "Sign and withdraw"}
          </Button>
        </div>
      )}
      <ErrorText error={withdrawError} />
      {order && <p className="text-sm">Sent. The reais go to the Pix key once the USDC reaches the provider.</p>}
    </Card>
  );
}

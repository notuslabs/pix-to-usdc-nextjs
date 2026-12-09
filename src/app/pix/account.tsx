"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import type { Hex } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { Card } from "@/components/card";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { unwrap } from "@/lib/unwrap";
import { registerWallet } from "@/server/wallet";
import { Deposit } from "./deposit";
import { Kyc } from "./kyc";
import { Orders } from "./orders";
import { Withdraw } from "./withdraw";

export type AccountProps = { privateKey: Hex };

export function Account({ privateKey }: AccountProps) {
  const signer = useMemo(() => privateKeyToAccount(privateKey), [privateKey]);
  const { data: walletAddress } = useSuspenseQuery({
    queryKey: ["wallet", signer.address],
    queryFn: () => unwrap(registerWallet(signer.address)),
    staleTime: Infinity,
  });
  const { value: identityId, save: saveIdentityId } = useLocalStorage("pix-starter:identity-id");

  return (
    <>
      <Card title="Wallet">
        <p className="text-sm text-neutral-600">Smart wallet on Polygon. The user controls it; Notus never holds the key.</p>
        <code className="break-all text-sm">{walletAddress}</code>
      </Card>
      {identityId ? (
        <>
          <Deposit identityId={identityId} walletAddress={walletAddress} />
          <Withdraw identityId={identityId} walletAddress={walletAddress} signer={signer} />
          <Orders walletAddress={walletAddress} />
        </>
      ) : (
        <Kyc onApproved={saveIdentityId} />
      )}
    </>
  );
}

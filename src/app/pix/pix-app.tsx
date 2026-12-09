"use client";

import { Suspense } from "react";
import { isHex } from "viem";
import { generatePrivateKey } from "viem/accounts";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Account } from "./account";

export function PixApp() {
  const { value: privateKey, save: savePrivateKey } = useLocalStorage("pix-starter:signer-private-key");

  if (!privateKey || !isHex(privateKey)) {
    return (
      <Card title="Signer">
        <p className="text-sm text-neutral-600">
          The user&apos;s wallet is controlled by a signer key. This starter keeps a test key in the browser. In your
          app it comes from the user&apos;s login: Privy, Web3Auth, a passkey or their own wallet.
        </p>
        <Button onClick={() => savePrivateKey(generatePrivateKey())}>Create a test signer</Button>
      </Card>
    );
  }

  return (
    <Suspense fallback={<p className="text-sm text-neutral-600">Registering the wallet…</p>}>
      <Account privateKey={privateKey} />
    </Suspense>
  );
}

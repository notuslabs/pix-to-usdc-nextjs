"use client";

import { Button } from "@/components/button";

export type PixChargeProps = { pixKey: string; base64QrCode: string };

export function PixCharge({ pixKey, base64QrCode }: PixChargeProps) {
  function handleCopy() {
    navigator.clipboard.writeText(pixKey);
  }

  return (
    <div className="flex flex-col gap-2 text-sm">
      <p>Pay this charge from any Brazilian bank app. The USDC lands in the wallet seconds after the Pix clears.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={base64QrCode} alt="Pix QR code" className="h-56 w-56" />
      <textarea readOnly value={pixKey} className="h-20 rounded border border-neutral-300 p-2 font-mono text-xs" />
      <Button onClick={handleCopy}>Copy Pix code</Button>
    </div>
  );
}

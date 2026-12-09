"use client";

import { Liveness } from "@notus-api/react-sdk";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { unwrap } from "@/lib/unwrap";
import { processKycSession } from "@/server/kyc";
import { KycForm } from "./kyc-form";
import { KycResult } from "./kyc-result";

export type KycProps = { onApproved: (identityId: string) => void };

export function Kyc({ onApproved }: KycProps) {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isCaptured, setIsCaptured] = useState(false);
  const { mutate: processSession, isPending, error } = useMutation({
    mutationFn: (id: string) => unwrap(processKycSession(id)),
    onSuccess: () => setIsCaptured(true),
  });

  if (!sessionId) return <KycForm onCreated={setSessionId} />;

  if (!isCaptured) {
    return (
      <Card title="Liveness check">
        <Liveness sessionId={sessionId} onCaptured={() => processSession(sessionId)} className="h-[560px] w-full" />
        {isPending && <p className="text-sm text-neutral-600">Sending the verification…</p>}
        <ErrorText error={error} />
      </Card>
    );
  }

  return <KycResult sessionId={sessionId} onApproved={onApproved} />;
}

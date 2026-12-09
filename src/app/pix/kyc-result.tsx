"use client";

import type { GetVerificationSessionResultResult } from "@notus-api/sdk";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { unwrap } from "@/lib/unwrap";
import { getKycSession } from "@/server/kyc";

type KycStatus = GetVerificationSessionResultResult["session"]["status"];

const statusLabel: Record<KycStatus, string> = {
  PENDING: "Waiting to be processed",
  PROCESSING: "Being checked",
  VERIFYING: "Being checked",
  PENDING_MANUAL_REVIEW: "A person at Notus is reviewing it",
  COMPLETED: "Approved",
  FAILED: "Rejected",
  EXPIRED: "Expired. Reload the page and start again.",
};

const finishedStatuses: KycStatus[] = ["COMPLETED", "FAILED", "EXPIRED"];

export type KycResultProps = { sessionId: string; onApproved: (identityId: string) => void };

export function KycResult({ sessionId, onApproved }: KycResultProps) {
  const { data: session } = useSuspenseQuery({
    queryKey: ["kyc-session", sessionId],
    queryFn: () => unwrap(getKycSession(sessionId)),
    refetchInterval: ({ state }) => (state.data && finishedStatuses.includes(state.data.status) ? false : 3_000),
  });

  const { status, identityId, failureReason } = session;

  return (
    <Card title="Verification">
      <p className="text-sm">{statusLabel[status]}</p>
      {status === "FAILED" && <p className="text-sm text-red-700">{failureReason}</p>}
      {identityId && <Button onClick={() => onApproved(identityId)}>Continue to Pix</Button>}
    </Card>
  );
}

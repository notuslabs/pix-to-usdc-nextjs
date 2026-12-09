"use server";

import { notus, run } from "./notus";

export type CreateKycSessionInput = {
  firstName: string;
  lastName: string;
  birthDateDDMMYYYY: string;
  cpf: string;
  documentCategory: "IDENTITY_CARD" | "DRIVERS_LICENSE" | "PASSPORT";
};

export async function createKycSession({ birthDateDDMMYYYY, cpf, ...input }: CreateKycSessionInput) {
  return run(() =>
    notus.kyc.createStandardIndividualVerification({
      ...input,
      birthDate: birthDateDDMMYYYY,
      documentId: cpf,
      documentCountry: "BRAZIL",
      livenessRequired: true,
    }),
  );
}

export async function processKycSession(sessionId: string) {
  return run(() => notus.kyc.processVerificationSession({ sessionId }));
}

export async function getKycSession(sessionId: string) {
  return run(async () => {
    const { session } = await notus.kyc.getVerificationSessionResult({ sessionId });
    if (session.type !== "STANDARD_INDIVIDUAL") throw new Error(`Session ${sessionId} is not a standard individual verification`);

    const { status, individualId, failureReason } = session;
    return { status, identityId: individualId, failureReason };
  });
}

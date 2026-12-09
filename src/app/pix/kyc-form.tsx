"use client";

import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { Input } from "@/components/input";
import { unwrap } from "@/lib/unwrap";
import { uploadDocument } from "@/lib/upload-document";
import { createKycSession } from "@/server/kyc";

const documentCategories = ["IDENTITY_CARD", "DRIVERS_LICENSE", "PASSPORT"] as const;

function readKycForm(form: FormData) {
  const documentCategory = documentCategories.find((category) => category === form.get("documentCategory"));
  const front = form.get("front");
  const back = form.get("back");
  if (!documentCategory || !(front instanceof File) || !(back instanceof File)) {
    throw new Error("Fill in every field");
  }

  return {
    input: {
      firstName: String(form.get("firstName")),
      lastName: String(form.get("lastName")),
      birthDateDDMMYYYY: String(form.get("birthDate")).split("-").reverse().join("/"),
      cpf: String(form.get("cpf")).replace(/\D/g, ""),
      documentCategory,
    },
    front,
    back,
  };
}

export type KycFormProps = { onCreated: (sessionId: string) => void };

export function KycForm({ onCreated }: KycFormProps) {
  const { mutate: createSession, isPending, error } = useMutation({
    mutationFn: async (form: FormData) => {
      const { input, front, back } = readKycForm(form);
      const { session, frontDocumentUpload, backDocumentUpload } = await unwrap(createKycSession(input));
      await uploadDocument(front, frontDocumentUpload);
      if (backDocumentUpload && back.size > 0) await uploadDocument(back, backDocumentUpload);
      return session.id;
    },
    onSuccess: onCreated,
  });

  return (
    <Card title="Verify the user">
      <p className="text-sm text-neutral-600">
        Pix needs a verified Brazilian user: name, birth date, CPF, a document photo and a liveness check. It happens once.
      </p>
      <form action={createSession} className="flex flex-col gap-3">
        <Input label="First name" name="firstName" required />
        <Input label="Last name" name="lastName" required />
        <Input label="Birth date" name="birthDate" type="date" required />
        <Input label="CPF" name="cpf" inputMode="numeric" pattern="[\d.\-]{11,14}" required />
        <label className="flex flex-col gap-1 text-sm">
          Document
          <select name="documentCategory" className="rounded border border-neutral-300 px-2 py-1.5">
            <option value="DRIVERS_LICENSE">Driver&apos;s license (CNH)</option>
            <option value="IDENTITY_CARD">Identity card (RG)</option>
            <option value="PASSPORT">Passport</option>
          </select>
        </label>
        <Input label="Front of the document" name="front" type="file" accept="image/png,image/jpeg" required />
        <Input label="Back of the document (not for passports)" name="back" type="file" accept="image/png,image/jpeg" />
        <Button type="submit" disabled={isPending}>
          {isPending ? "Uploading…" : "Continue to liveness"}
        </Button>
        <ErrorText error={error} />
      </form>
    </Card>
  );
}

import { PixPage } from "./pix/pix-page";

export default function Page() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Pix to USDC</h1>
        <p className="text-sm text-neutral-600">
          Verify a Brazilian user, deposit reais with Pix, receive USDC on Polygon, and withdraw back to a Pix key.
        </p>
      </header>
      <PixPage />
    </main>
  );
}

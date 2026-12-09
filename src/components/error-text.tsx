export type ErrorTextProps = { error: Error | null };

export function ErrorText({ error }: ErrorTextProps) {
  if (!error) return null;

  return <p className="text-sm text-red-700">{error.message}</p>;
}

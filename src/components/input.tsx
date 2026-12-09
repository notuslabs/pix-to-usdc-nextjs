export type InputProps = React.ComponentProps<"input"> & { label: string };

export function Input({ label, ...props }: InputProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      {label}
      <input className="rounded border border-neutral-300 px-2 py-1.5" {...props} />
    </label>
  );
}

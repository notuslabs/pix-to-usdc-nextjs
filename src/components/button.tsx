export type ButtonProps = React.ComponentProps<"button">;

export function Button({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`self-start rounded bg-neutral-900 px-3 py-1.5 text-sm text-white disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}

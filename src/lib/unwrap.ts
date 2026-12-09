import type { ActionResult } from "@/server/notus";

export async function unwrap<T>(action: Promise<ActionResult<T>>) {
  const result = await action;
  if (result.error !== null) throw new Error(result.error);
  return result.data;
}

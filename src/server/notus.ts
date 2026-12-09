import "server-only";
import { Notus, NotusAPIError } from "@notus-api/sdk";

export const notus = new Notus({ apiKey: process.env.NOTUS_API_KEY });

export type ActionResult<T> = { data: T; error: null } | { data: null; error: string };

export async function run<T>(call: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    return { data: await call(), error: null };
  } catch (error) {
    if (error instanceof NotusAPIError) return { data: null, error: `${error.id}: ${error.message}` };
    throw error;
  }
}

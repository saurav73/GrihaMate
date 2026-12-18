/**
 * Message from a caught value. The API/location clients throw `Error`, so
 * narrow with `instanceof Error`; anything else gets the caller's fallback
 * instead of an `undefined` message.
 */
export const getErrorMessage = (err: unknown, fallback: string): string =>
  err instanceof Error && err.message ? err.message : fallback

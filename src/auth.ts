// Shared-passcode check for the private API.
//
// Rules:
//  - If no passcode has been configured on the server, nobody is let in
//    ("fail closed"). Forgetting to set the secret can never open the door.
//  - The passcode is compared in constant time, so response timing does not
//    leak how many characters were right.

const encoder = new TextEncoder();

/** Compare two strings without stopping at the first difference. */
export function safeEqual(a: string, b: string): boolean {
  const x = encoder.encode(a);
  const y = encoder.encode(b);
  const length = Math.max(x.length, y.length);
  let diff = x.length ^ y.length;
  for (let i = 0; i < length; i++) {
    diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  }
  return diff === 0;
}

/** True only if a passcode is configured AND the request supplied the same one. */
export function isAuthorized(supplied: string | null, configured: string | undefined): boolean {
  if (!configured) return false; // not configured: closed
  if (!supplied) return false;
  return safeEqual(supplied, configured);
}

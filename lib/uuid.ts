// lib/uuid.ts

import { v4 as uuidv4, parse as uuidParse, stringify as uuidStringify } from "uuid";

/**
 * Safely converts parsed UUID to Prisma-compatible Uint8Array<ArrayBuffer>
 */
function toPrismaBinary(parsed: Uint8Array): Uint8Array<ArrayBuffer> {
  const buffer = new ArrayBuffer(16);
  const view = new Uint8Array(buffer);
  view.set(parsed);
  return view;
}

/**
 * Generate UUID v4 as BINARY(16)
 */
export function generateUUIDBinary(): Uint8Array<ArrayBuffer> {
  const parsed = uuidParse(uuidv4());
  return toPrismaBinary(parsed);
}

/**
 * Convert BINARY(16) → UUID string
 */
export function binaryToUUIDString(binary: Uint8Array): string {
  return uuidStringify(binary);
}

/**
 * Convert UUID string → BINARY(16)
 */
export function uuidStringToBinary(uuid: string): Uint8Array<ArrayBuffer> {
  const parsed = uuidParse(uuid);
  return toPrismaBinary(parsed);
}

/** Reads the amount from text such as "Tax: $3.20". */
export function parsePrice(text: string): number {
  const value = /\$(\d+(?:\.\d+)?)/.exec(text)?.[1];
  if (value === undefined) throw new Error(`No price found in "${text}"`);
  return Number(value);
}

/** Runs an action and returns how long it took, in milliseconds. */
export async function measure(action: () => Promise<void>): Promise<number> {
  const start = performance.now();
  await action();
  return performance.now() - start;
}

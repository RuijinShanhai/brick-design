// This preview deliberately does not submit source to online sandbox services.
// Exact module alias also removes the unused barrel-export dependency edge.
export function openCodeSandbox(): never {
  throw new Error('Online CodeSandbox export is disabled in this stage preview. Use the local demo and source viewer.');
}

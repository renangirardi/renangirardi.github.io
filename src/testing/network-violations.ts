// The requests the network guard stopped and no test has been failed for yet.
const violations: string[] = [];

export function recordViolation(violation: string): void {
  violations.push(violation);
}

/**
 * Returns the pending violations and clears them. Besides the guard, only a
 * test of the guard calls this: it keeps the guard from failing that test.
 */
export function takeViolations(): string[] {
  return violations.splice(0);
}

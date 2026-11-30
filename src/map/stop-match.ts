/** Correspondance souple next_stop WS ↔ nom d’arrêt session. */
export function isSameStopName(stopName: string, nextStop: string): boolean {
  const a = stopName.trim().toLowerCase();
  const b = nextStop.trim().toLowerCase();
  if (!a || !b) {
    return false;
  }
  return a === b || a.includes(b) || b.includes(a);
}

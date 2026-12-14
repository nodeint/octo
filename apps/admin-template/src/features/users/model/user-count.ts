/** "1 user" or "3 users". */
export function formatUserCount(count: number): string {
  return count === 1 ? '1 user' : `${count} users`;
}

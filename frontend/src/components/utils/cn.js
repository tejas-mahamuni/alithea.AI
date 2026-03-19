/**
 * Utility function to merge class names
 */
export function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

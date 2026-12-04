/**
 * Calculates the fine for a late book return.
 * This is a pure function: same inputs always produce the same output, no side effects.
 * 
 * @param dueDate - The date the book was due
 * @param returnDate - The date the book was actually returned
 * @param ratePerDay - The fine amount per day late (default: 10)
 * @returns The total fine amount (0 if returned on time or early)
 */
export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay = 10): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysLate = Math.ceil((returnDate.getTime() - dueDate.getTime()) / msPerDay);
  
  // Ensure we never return a negative fine (early returns are free)
  return Math.max(0, daysLate) * ratePerDay;
}
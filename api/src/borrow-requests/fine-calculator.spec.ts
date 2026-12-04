import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when returned on time', () => {
    const due = new Date('2026-01-10T12:00:00Z');
    const returned = new Date('2026-01-10T10:00:00Z'); // Returned early
    expect(calculateFine(due, returned)).toBe(0);
  });

  it('returns 0 when returned exactly on the due date', () => {
    const due = new Date('2026-01-10T12:00:00Z');
    const returned = new Date('2026-01-10T12:00:00Z');
    expect(calculateFine(due, returned)).toBe(0);
  });

  it('charges for each day late', () => {
    const due = new Date('2026-01-10T12:00:00Z');
    const returned = new Date('2026-01-13T12:00:00Z'); // 3 days late
    expect(calculateFine(due, returned)).toBe(30); // 3 days * 10 ratePerDay
  });

  it('handles partial days by rounding up to the next full day', () => {
    const due = new Date('2026-01-10T12:00:00Z');
    const returned = new Date('2026-01-11T13:00:00Z'); // 1 day and 1 hour late
    expect(calculateFine(due, returned)).toBe(20); // Rounds up to 2 days * 10
  });
});
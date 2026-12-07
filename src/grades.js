export function calculateGrade(value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100) throw new RangeError('Enter a score from 0 to 100.');
  const grade = value >= 85 ? 'Excellent' : value >= 75 ? 'Very Good' : value >= 65 ? 'Good' : value >= 50 ? 'Pass' : 'Fail';
  return { score: value, grade, passed: value >= 50 };
}

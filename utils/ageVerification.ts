/**
 * Age eligibility for NoSolo creator accounts.
 * @see docs/age-verification.md
 */

export const MIN_CREATOR_AGE = 18;

export type AgeGateFailureReason = 'underage';

export type AgeGateResult =
  | { eligible: true }
  | { eligible: false; reason: AgeGateFailureReason };

/** Returns whether the user meets the minimum age to create a profile. */
export function checkCreatorAgeEligibility(age: number): AgeGateResult {
  if (age < MIN_CREATOR_AGE) {
    return { eligible: false, reason: 'underage' };
  }
  return { eligible: true };
}

/** Whole years between date of birth and a reference date (default: today). */
export function getAgeFromDateOfBirth(
  dateOfBirth: Date,
  asOf: Date = new Date(),
): number {
  let age = asOf.getFullYear() - dateOfBirth.getFullYear();
  const monthDiff = asOf.getMonth() - dateOfBirth.getMonth();
  const dayDiff = asOf.getDate() - dateOfBirth.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age -= 1;
  }

  return age;
}

/** User-facing copy when signup is blocked for being under 18. */
export const UNDERAGE_SIGNUP_MESSAGE =
  'NoSolo is only available to users who are 18 or older. You cannot create a profile at this time.';

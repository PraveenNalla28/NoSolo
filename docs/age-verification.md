# Age verification (18+ gate)

## Policy

NoSolo is for **adults only**. Users must be **18 years or older** to create a creator profile and use the platform.

**Age is collected for internal verification only.** It must never appear on public profile screens, open calls, chat, or any surface visible to other users.

## Why

- **User safety** — creator collab and in-person shoots require adult participants.
- **Legal and platform risk** — allowing under-18 users could expose founders and the team to regulatory, liability, and reputational issues.

This gate is **non-negotiable**. Do not add opt-outs, “parent consent” flows, or age display in the UI.

## Account setup (new user onboarding)

When building signup / profile creation:

1. **Collect date of birth** (preferred) or age during onboarding — before profile creation completes.
2. **Validate server-side** using `MIN_CREATOR_AGE` and helpers in `utils/ageVerification.ts`.
3. **Block profile creation** if under 18:
   - Do not create a profile record.
   - Do not allow posting open calls, interest, or chat.
   - Show a clear, respectful message that NoSolo is only available to users 18+.
4. **Store DOB/age in private account fields** — not in public profile payloads or API responses to other users.
5. **Never render age** on profile About, cards, or detail screens.

## Implementation reference

```ts
import {
  MIN_CREATOR_AGE,
  checkCreatorAgeEligibility,
  getAgeFromDateOfBirth,
} from '@/utils/ageVerification';

const age = getAgeFromDateOfBirth(new Date(dateOfBirth));
const result = checkCreatorAgeEligibility(age);

if (!result.eligible) {
  // Stop onboarding — do not create profile
}
```

## Data model notes

- `CreatorProfile.age` in mock data is **internal-only** for development; remove from any public `about` or API shape before shipping.
- Prefer persisting `date_of_birth` (private column) over a public `age` field in production.

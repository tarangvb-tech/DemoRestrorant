export interface ReservationInput {
  name: string;
  persons: string;
  time: string;
  date: string;
}

export interface ReservationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ReservationInput, string>>;
  sanitized?: {
    name: string;
    persons: number;
    time: string;
    date: string;
  };
}

export interface EmailSignupResult {
  valid: boolean;
  error?: string;
  email?: string;
}

export interface CloudTransform {
  leftX: number;
  rightX: number;
  opacity: number;
  captionOpacity: number;
  captionScale: number;
}

export function formatRupees(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function validateReservationInput(
  input: ReservationInput,
  todayIso: string
): ReservationValidationResult {
  const errors: Partial<Record<keyof ReservationInput, string>> = {};
  const trimmedName = input.name.trim();
  const parsedPersons = Number(input.persons);

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (
    !input.persons.trim() ||
    !Number.isInteger(parsedPersons) ||
    parsedPersons < 1 ||
    parsedPersons > 20
  ) {
    errors.persons = 'Enter between 1 and 20 guests.';
  }

  if (!input.time.trim()) {
    errors.time = 'Please choose a preferred seating time.';
  }

  if (!input.date.trim()) {
    errors.date = 'Please select a reservation date.';
  } else if (todayIso && input.date < todayIso) {
    errors.date = 'Please choose today or an upcoming date.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name: trimmedName,
      persons: parsedPersons,
      time: input.time.trim(),
      date: input.date.trim(),
    },
  };
}

export function validateEmailSignup(rawEmail: string): EmailSignupResult {
  const email = rawEmail.trim();
  if (!email) {
    return { valid: false, error: 'Please enter an email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, email };
}

export function computeCloudTransform(rawProgress: number): CloudTransform {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(rawProgress) ? rawProgress : 0));
  // Smooth ease-out cubic so clouds part briskly as the courtyard comes into center view
  const eased = 1 - Math.pow(1 - clamped, 2.2);
  const leftX = -eased * 112;
  const rightX = eased * 112;
  const opacity = Math.max(0, 1 - eased * 1.15);
  const captionOpacity = Math.min(1, Math.max(0, (clamped - 0.18) / 0.5));
  const captionScale = 0.94 + captionOpacity * 0.06;

  return {
    leftX: Number(leftX.toFixed(2)),
    rightX: Number(rightX.toFixed(2)),
    opacity: Number(opacity.toFixed(3)),
    captionOpacity: Number(captionOpacity.toFixed(3)),
    captionScale: Number(captionScale.toFixed(3)),
  };
}

export function getNextReviewIndex(
  current: number,
  direction: 'prev' | 'next',
  total: number,
  visibleCount = 1
): number {
  if (total <= 0) return 0;
  const maxIndex = Math.max(0, total - Math.max(1, visibleCount));
  if (direction === 'next') {
    return Math.min(maxIndex, current + 1);
  }
  return Math.max(0, current - 1);
}

export function filterDishesByDiet<T extends { diet: 'veg' | 'non-veg' }>(
  dishes: T[],
  dietFilter: 'all' | 'veg' | 'non-veg'
): T[] {
  if (dietFilter === 'all') return dishes;
  return dishes.filter((dish) => dish.diet === dietFilter);
}

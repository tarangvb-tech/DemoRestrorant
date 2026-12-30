import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AANGAN_ASSETS } from '../data/aanganData';
import {
  validateReservationInput,
  type ReservationInput,
} from '../utils/restaurantLogic';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ReservationSection() {
  const todayIso = getTodayIso();
  const [form, setForm] = useState<ReservationInput>({
    name: '',
    persons: '',
    time: '',
    date: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationInput, string>>>({});
  const [confirmation, setConfirmation] = useState<{
    name: string;
    persons: number;
    time: string;
    date: string;
  } | null>(null);

  const handleChange = (field: keyof ReservationInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (confirmation) {
      setConfirmation(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateReservationInput(form, todayIso);
    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setConfirmation(null);
      return;
    }

    setErrors({});
    setConfirmation(result.sanitized);
  };

  return (
    <section
      id="reservation"
      className="relative w-full overflow-hidden bg-[#161616] py-24 md:py-32"
    >
      {/* Dimmed atmospheric dining photo backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <SafeImage
          src={AANGAN_ASSETS.interior}
          alt=""
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#161616] via-[#161616]/72 to-[#161616]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[760px] px-6 md:px-10 text-center">
        <Reveal>
          <p className="text-[17px] text-[#f5f4ef]/85">Reservation</p>
          <h2 className="mt-1 font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.1] text-[#f5f4ef]">
            Book Your Table
          </h2>
        </Reveal>

        <Reveal delayMs={120}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-12 text-left"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="res-name"
                  className="mb-2 block text-[14px] text-[#e0ddd3]"
                >
                  Name
                </label>
                <input
                  id="res-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'res-name-error' : undefined}
                  className={`w-full border bg-[#161616]/55 px-4 py-3 text-[15px] text-[#f5f4ef] placeholder:text-[#9c998e] transition-colors focus:border-[#c0b153] focus:outline-none ${
                    errors.name ? 'border-[#e07a6d]' : 'border-white/40'
                  }`}
                />
                {errors.name && (
                  <p id="res-name-error" role="alert" className="mt-1.5 text-xs text-[#f09b90]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Persons */}
              <div>
                <label
                  htmlFor="res-persons"
                  className="mb-2 block text-[14px] text-[#e0ddd3]"
                >
                  Persons
                </label>
                <input
                  id="res-persons"
                  name="persons"
                  type="number"
                  min={1}
                  max={20}
                  inputMode="numeric"
                  placeholder="Number of guests (1–20)"
                  value={form.persons}
                  onChange={(e) => handleChange('persons', e.target.value)}
                  aria-invalid={Boolean(errors.persons)}
                  aria-describedby={errors.persons ? 'res-persons-error' : undefined}
                  className={`w-full border bg-[#161616]/55 px-4 py-3 text-[15px] text-[#f5f4ef] placeholder:text-[#9c998e] tabular-nums transition-colors focus:border-[#c0b153] focus:outline-none ${
                    errors.persons ? 'border-[#e07a6d]' : 'border-white/40'
                  }`}
                />
                {errors.persons && (
                  <p
                    id="res-persons-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#f09b90]"
                  >
                    {errors.persons}
                  </p>
                )}
              </div>

              {/* Time */}
              <div>
                <label
                  htmlFor="res-time"
                  className="mb-2 block text-[14px] text-[#e0ddd3]"
                >
                  Time
                </label>
                <input
                  id="res-time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={(e) => handleChange('time', e.target.value)}
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={errors.time ? 'res-time-error' : undefined}
                  className={`w-full border bg-[#161616]/55 px-4 py-3 text-[15px] text-[#f5f4ef] tabular-nums transition-colors focus:border-[#c0b153] focus:outline-none ${
                    errors.time ? 'border-[#e07a6d]' : 'border-white/40'
                  }`}
                />
                {errors.time && (
                  <p id="res-time-error" role="alert" className="mt-1.5 text-xs text-[#f09b90]">
                    {errors.time}
                  </p>
                )}
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor="res-date"
                  className="mb-2 block text-[14px] text-[#e0ddd3]"
                >
                  Date
                </label>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  min={todayIso}
                  value={form.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'res-date-error' : undefined}
                  className={`w-full border bg-[#161616]/55 px-4 py-3 text-[15px] text-[#f5f4ef] tabular-nums transition-colors focus:border-[#c0b153] focus:outline-none ${
                    errors.date ? 'border-[#e07a6d]' : 'border-white/40'
                  }`}
                />
                {errors.date && (
                  <p id="res-date-error" role="alert" className="mt-1.5 text-xs text-[#f09b90]">
                    {errors.date}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="submit"
                className="btn-outline-editorial min-w-[200px] px-10 py-3 text-[16px] cursor-pointer"
              >
                Book A Table
              </button>
            </div>
          </form>

          {confirmation && (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 border border-[#c0b153]/50 bg-[#1e1d18]/95 px-6 py-5 text-left"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#c0b153]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-serif text-[20px] text-[#f5f4ef]">
                    Demo reservation confirmed
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#d2cfc5] tabular-nums">
                    Table preview for <strong>{confirmation.name}</strong> ·{' '}
                    {confirmation.persons}{' '}
                    {confirmation.persons === 1 ? 'guest' : 'guests'} on{' '}
                    {confirmation.date} at {confirmation.time}.
                  </p>
                  <p className="mt-1.5 text-xs text-[#a9a69b]">
                    This is a demo confirmation only — nothing has been sent or saved.
                  </p>
                </div>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

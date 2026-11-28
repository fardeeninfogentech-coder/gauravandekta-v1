"use client";

import { useEffect, useState } from "react";

const events = [
  { name: "Welcome Lunch", date: "7 February" },
  { name: "Mehendi & Sangeet", date: "7 February" },
  { name: "Wedding", date: "8 February" },
  { name: "After-party", date: "8 February" },
];

export default function RSVPForm() {
  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    selectedEvents: events.map((event) => event.name),
    cannotAttend: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    if (!showPopup) return;

    const timeoutId = window.setTimeout(() => setShowPopup(false), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [showPopup]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || showPopup) return;

    if (!formData.cannotAttend && formData.selectedEvents.length === 0) {
      setEmailError("Please select an event or let us know you cannot attend.");
      return;
    }

    setIsSubmitting(true);
    setEmailError("");

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          countryCode: formData.countryCode,
          phone: formData.phone.trim(),
          events: formData.selectedEvents,
          cannotAttend: formData.cannotAttend,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "We couldn't send your RSVP. Please try again.",
        );
      }

      setShowPopup(true);
    } catch (error) {
      console.error("RSVP email error:", error);
      setEmailError(
        error.message || "We couldn't send your RSVP. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleEvent = (eventName, isSelected) => {
    setFormData((previous) => ({
      ...previous,
      selectedEvents: isSelected
        ? [...previous.selectedEvents, eventName]
        : previous.selectedEvents.filter((name) => name !== eventName),
    }));
    setEmailError("");
  };

  const handleCannotAttend = (isChecked) => {
    setFormData((previous) => ({
      ...previous,
      cannotAttend: isChecked,
      selectedEvents: isChecked ? [] : previous.selectedEvents,
    }));
    setEmailError("");
  };

  const labelClass =
    "block text-[10px] uppercase tracking-[3px] text-[#92917e]";

  return (
    <section className="relative rounded-xl bg-[#f6f1e6] px-0 pb-1 font-serif text-[#38372d]">
      <div className="mx-auto w-full max-w-[600px]">
        <p className="mb-1 text-[10px] uppercase tracking-[3px] text-[#92917e]">
          Kindly reply
        </p>
        <h2
          id="rsvp-title"
          className="mb-4 text-[36px] font-normal leading-tight text-[#38372d]"
        >
          RSVP
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="name" className={`${labelClass} mb-2`}>
              Guest name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={(event) =>
                setFormData((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
              }
              className="w-full border-0 border-b border-[#d8d2c4] bg-transparent px-0 py-2 text-[17px] text-[#38372d] outline-none placeholder:text-[#928f84] focus:border-[#73795d]"
              required
              maxLength={100}
              disabled={isSubmitting || showPopup}
            />
          </div>

          <div>
            <label htmlFor="phone" className={`${labelClass} mb-2`}>
              Contact number
            </label>
            <div className="flex items-center border-b border-[#d8d2c4] focus-within:border-[#73795d]">
              <select
                name="countryCode"
                aria-label="Country code"
                value={formData.countryCode}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    countryCode: event.target.value,
                  }))
                }
                className="w-[52px] appearance-none bg-transparent py-2 pr-1 text-[15px] text-[#928f84] outline-none"
                disabled={isSubmitting || showPopup}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
                <option value="+61">+61</option>
              </select>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="..."
                value={formData.phone}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    phone: event.target.value.replace(/\D/g, ""),
                  }))
                }
                className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-[#38372d] outline-none placeholder:text-[#928f84]"
                required
                maxLength={20}
                disabled={isSubmitting || showPopup}
              />
            </div>
          </div>

          <fieldset>
            <legend className={`${labelClass} mb-2`}>
              Events you’ll attend
            </legend>
            <div className="flex flex-col gap-2">
              {events.map((event) => {
                const isSelected = formData.selectedEvents.includes(
                  event.name,
                );

                return (
                  <label
                    key={event.name}
                    className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-[15px] border border-[#73795d] bg-[#fbf8f0] px-4 transition-colors focus-within:ring-2 focus-within:ring-[#73795d]/40"
                  >
                    <input
                      type="checkbox"
                      value={event.name}
                      checked={isSelected}
                      onChange={(inputEvent) =>
                        toggleEvent(event.name, inputEvent.target.checked)
                      }
                      className="sr-only"
                      disabled={
                        formData.cannotAttend || isSubmitting || showPopup
                      }
                    />
                    <span className="text-[17px] leading-tight text-[#514b3d]">
                      {event.name}
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-[9px] uppercase tracking-[2px] text-[#92917e]">
                        {event.date}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-[22px] w-[22px] items-center justify-center rounded-full text-[13px] text-white ${
                          isSelected ? "bg-[#73795d]" : "bg-[#c7c5b8]"
                        }`}
                      >
                        {isSelected ? "✓" : ""}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <label className="flex cursor-pointer items-center gap-2 text-[15px] italic text-[#969487]">
            <input
              type="checkbox"
              checked={formData.cannotAttend}
              onChange={(event) => handleCannotAttend(event.target.checked)}
              className="h-[13px] w-[13px] accent-[#73795d]"
              disabled={isSubmitting || showPopup}
            />
            Sadly, I won’t be able to attend
          </label>

          {emailError && (
            <p
              role="alert"
              className="text-center text-sm leading-relaxed text-red-700"
            >
              {emailError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || showPopup}
            className="flex w-full cursor-pointer items-center justify-center rounded-full bg-[#73795d] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[3px] text-[#f8f4eb] transition hover:bg-[#62684f] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send RSVP"}
          </button>
        </form>
      </div>

      {showPopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-success-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#261411]/55 p-5"
        >
          <div className="w-full max-w-[340px] animate-[popupIn_0.3s_ease] rounded-[14px] border border-[#d8d2c4] bg-[#f6f1e6] px-6 py-8 text-center shadow-2xl">
            <div className="mb-2 text-[32px] text-[#73795d]">♥</div>
            <h3
              id="rsvp-success-title"
              className="mb-2 text-3xl font-normal text-[#38372d]"
            >
              Thank You!
            </h3>
            <p className="text-sm leading-[1.8] text-[#777668]">
              Your response means so much to us. We look forward to celebrating
              with you!
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes popupIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </section>
  );
}

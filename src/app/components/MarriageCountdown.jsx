"use client";
import { useEffect, useState } from "react";

export default function MarriageCountdown() {
  const TARGET_DATE = new Date("2027-02-08").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = TARGET_DATE - now;

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="grid grid-cols-4 gap-3 w-full px-3 md:px-0 md:w-[600px] mx-auto pt-15">
        {[
          { value: timeLeft.days, label: "Days" },
          { value: timeLeft.hours, label: "Hours" },
          { value: timeLeft.minutes, label: "Minutes" },
          { value: timeLeft.seconds, label: "Seconds" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center justify-center w-full border-2 border-[#DEDAD0] py-4 rounded-[8px] bg-[#FBF7EF]"
          >
            <span className="cormorant-garamond text-[#38372D] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] leading-none tabular-nums">
              {item.value}
            </span>

            <p className="cormorant-garamond text-[#86826F] text-[14px] md:text-xl uppercase mt-2">
              {item.label}
            </p>
          </div>
        ))}
      </div>
      <p className="text-center cormorant-garamond text-[#38372D] font-medium text-[17px] md:text-xl mt-6">
        until the Welcome Lunch · Sunday 7 February, 12:00 PM, Hua Hin time
      </p>
    </>
  );
}

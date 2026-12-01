"use client";

import { useRef, useState } from "react";
import RevealText from "./RevealText";
const events = [
  {
    date: "Sunday · 7 February",
    title: "Welcome Lunch",
    time: "12:00–3:00 PM",
    venue: "STAA’s",
    image: "/assets/iternary_2.webp",
  },

  {
    date: "Sunday · 7 February",
    title: "Mehendi & Sangeet",
    time: "4:00 PM onwards",
    venue: "Beachfront Lawn",
    image: "/assets/iternary_4.webp",
  },

  {
    date: "Monday · 8 February",
    title: "Wedding",
    time: (
      <>
        Baraat 2:00–3:00 PM{" "}
        <span className="font-semibold text-[10px] md:text-[12px] italic cormorant-garamond">
          Followed by the wedding ceremony.
        </span>
      </>
    ),
    subtitle: "Reception Dinner · 7:00 PM onwards",
    venue: "Beachfront Lawn",
    image: "/assets/iternary_3.webp",
  },
  {
    date: "Monday · 8 February",
    title: "After-party",
    time: "11:30 PM onwards",
    venue: "Blue Biscuit",
    image: "/assets/iternary_1.webp",
    dark: true,
  },
  {
    date: "Tuesday · 9 February",
    title: "Checkout",
    time: "11:00 AM",

    image: "/assets/iternary_5.webp",
  },
];

export default function Itinerary() {
  const sliderRef = useRef(null);
  const [active, setActive] = useState(0);

  const scrollToCard = (index) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.children[index];
    if (!card) return;

    slider.scrollTo({
      left: card.offsetLeft - slider.offsetLeft,
      behavior: "smooth",
    });

    setActive(index);
  };

  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cards = [...slider.children];
    let closest = 0;
    let distance = Infinity;

    cards.forEach((card, index) => {
      const currentDistance = Math.abs(
        card.offsetLeft - slider.offsetLeft - slider.scrollLeft,
      );

      if (currentDistance < distance) {
        distance = currentDistance;
        closest = index;
      }
    });

    setActive(closest);
  };

  const next = () => {
    scrollToCard(Math.min(active + 1, events.length - 1));
  };

  const prev = () => {
    scrollToCard(Math.max(active - 1, 0));
  };

  return (
    <>
     <RevealText>
      <p className="cormorant-garamond text-[#38372D] font-medium md:text-5xl text-[36px] mt-26">
        The Wedding Itinerary
      </p>
      <p className="text-center cormorant-garamond text-[#38372D] font-medium text-[17px] md:text-xl md:mt-6 mt-4">
        All times are local to Hua Hin.
      </p>
</RevealText>
      <section className="w-full bg-[#F8F1E6] py-10 md:py-14 overflow-hidden">
        <div className="w-full pl-3 md:pl-[120px] pr-3 md:pr-0">
          {/* Event Cards */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide md:pr-[120px]"
          >
            {events.map((event, index) => (
              <div
                key={index}
                className="flex-none w-[82%] sm:w-[48%] lg:w-[calc((100%-36px)/3)] snap-start"
              >
                <div
                  className={`h-full overflow-hidden border border-[#E4DDCF] ${
                    event.dark
                      ? "bg-[#202F26] text-[#F5EBD9]"
                      : "bg-[#FCF9F1] text-[#514B3D]"
                  }`}
                >
                  {/* Image */}
                  <div className="w-full aspect-[1.45/1] overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-3 md:p-3 min-h-[125px]">
                    <p className="cormorant-garamond text-[13px] md:text-[17px] tracking-wide opacity-80 mb-2">
                      {event.date}
                    </p>

                    <h3
                      className={`cormorant-garamond text-xl md:text-[28px] leading-tight mb-3 text-[#38372D]
                    ${event.dark ? " text-[#F5EBD9]" : " text-[#514B3D]"} `}
                    >
                      {event.title}
                    </h3>

                    <div className="border-t border-current/10 pt-2">
                      <p
                        className={`cormorant-garamond text-[12px] md:text-[15px] text-[#38372D] font-medium   ${event.dark ? " text-[#F5EBD9]" : " text-[#514B3D]"} `}
                      >
                        {event.time}
                      </p>

                      {event.subtitle && (
                        <p
                          className={`cormorant-garamond text-[12px] md:text-[15px] mt-2 text-[#38372D] font-medium"  ${event.dark ? " text-[#F5EBD9]" : " text-[#514B3D]"} `}
                        >
                          {event.subtitle}
                        </p>
                      )}

                      <p
                        className={`cormorant-garamond text-[12px] md:text-[15px] mt-2 pt-2 border-t border-current/10 text-[#38372D] font-medium  ${event.dark ? " text-[#F5EBD9]" : " text-[#514B3D]"} `}
                      >
                        {event.venue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <button
              onClick={prev}
              disabled={active === 0}
              className="w-7 h-7 rounded-full border border-[#D8CFBE] cursor-pointer  bg-white flex items-center justify-center text-[#766D5D] disabled:opacity-30"
              aria-label="Previous event"
            >
              ‹
            </button>

            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`rounded-full transition-all ${
                  active === index
                    ? "w-5 h-2 bg-[#A18B60]"
                    : "w-2 h-2 bg-[#D6CBB8]"
                }`}
                aria-label={`Go to event ${index + 1}`}
              />
            ))}

            <button
              onClick={next}
              disabled={active === events.length - 1}
              className="w-7 h-7 rounded-full border border-[#D8CFBE] cursor-pointer bg-white flex items-center justify-center text-[#766D5D] disabled:opacity-30"
              aria-label="Next event"
            >
              ›
            </button>
          </div>

          {/* Calendar Button */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => {
                const calendarUrl =
                  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+Events&details=Join+us+for+our+wedding+celebrations";
                window.open(calendarUrl, "_blank");
              }}
              className="border border-[#CFC3AE] rounded-full px-5 py-2 text-[9px] cursor-pointer md:text-[12px] tracking-[1.5px] uppercase font-serif text-[#6D6A63] hover:bg-[#EDE4D5] transition"
            >
              Add all to my calendar
            </button>
          </div>
        </div>

        <style jsx>{`
          .scrollbar-hide {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </section>
    </>
  );
}

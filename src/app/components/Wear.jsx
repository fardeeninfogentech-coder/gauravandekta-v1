"use client";

import { useEffect, useRef, useState } from "react";
import RSVPForm from "./RSVPForm";
import RevealText from "./RevealText";
const events = [
  {
    title: "Mehendi & Sangeet",
    subtext: "Bright Indian attire",
    venue: "Lively colours and varied silhouettes. Pick a colour you love.",
    image: "/assets/wear_2.webp",
  },

  {
    title: "Wedding",
    subtext: "Indian attire in muted pastels",
    venue: "Soft, gentle tones for the day by the sea.",
    image: "/assets/wear_1.webp",
  },
  {
    title: "After-party at Blue Biscuit",
    subtext: "Coordinated set",
    venue: "Wear a matching set in a colour of your choice.",
    image: "/assets/wear_3.webp",
  },
];

export default function Wear() {
  const sliderRef = useRef(null);
  const [active, setActive] = useState(0);
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);

  useEffect(() => {
    if (!isRSVPOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsRSVPOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRSVPOpen]);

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
          What to wear?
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
                    <h3
                      className={`cormorant-garamond text-xl md:text-[28px] leading-tight mb-3 text-[#38372D]
                    ${event.dark ? " text-[#F5EBD9]" : " text-[#514B3D]"} `}
                    >
                      {event.title}
                    </h3>

                    <p className="cormorant-garamond text-[12px] md:text-[15px] text-[#86826F] font-semibold">
                      {event.subtext}
                    </p>

                    <p className="cormorant-garamond text-[12px] md:text-[15px] mt-2 pb-5 text-[#38372D] font-medium">
                      {event.venue}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-3 mt-5 lg:hidden">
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
      <RevealText>
        <p className="text-center cormorant-garamond text-[#38372D] font-medium text-[18px] md:text-xl mt-6">
          Venue & travel
        </p>
        <p className="cormorant-garamond text-[#38372D] font-medium md:text-5xl text-[36px] mt-3">
          Getting to Hua Hin
        </p>
      </RevealText>
      <section className="w-full bg-[#F8F1E6] py-10 md:py-14">
        <div className="w-full pl-3 md:pl-[120px] pr-3 md:pr-0">
          {/* Event Cards */}
          <div className="flex justify-center gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide md:pr-[120px]">
            <div className="flex-none w-[98%]  lg:w-[calc((100%-36px)/3)] snap-start">
              <div className="h-full overflow-hidden border border-[#E4DDCF] bg-[#FCF9F1] text-[#514B3D]">
                {/* Image */}
                <div className="w-full aspect-[1.45/1] overflow-hidden">
                  <img
                    src="/assets/venue.webp"
                    alt="img"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-3 md:p-3 min-h-[125px]">
                  <p className="cormorant-garamond text-[12px] md:text-[15px] text-[#86826F] font-semibold">
                    The venue
                  </p>
                  <h3 className="cormorant-garamond text-xl md:text-[28px] leading-tight text-[#38372D] py-1">
                    Avani+ Hua Hin Resort
                  </h3>

                  <p className="cormorant-garamond text-[12px] md:text-[15px] text-[#86826F] font-semibold">
                    Hua Hin, Thailand
                  </p>

                  <div className="flex flex-col-1 gap-10 border-t border-current/10 py-2 mt-2 ">
                    <p className="cormorant-garamond text-[12px] md:text-[17px]  text-[#86826F] font-medium">
                      Fly into
                    </p>
                    <p className="cormorant-garamond text-[12px] md:text-[17px]  text-[#38372D] font-semibold">
                      Bangkok Suvarnabhumi Airport (BKK)
                    </p>
                  </div>

                  <div className="flex flex-col-1 gap-10 border-t border-current/10 py-2 mt-2 ">
                    <p className="cormorant-garamond text-[12px] md:text-[17px]  text-[#86826F] font-medium">
                      By road
                    </p>
                    <p className="cormorant-garamond text-[12px] md:text-[17px]  text-[#38372D] font-semibold">
                      Approximately 3 hours from Bangkok airport.
                    </p>
                  </div>

                  <div className="flex flex-col-1 gap-7 border-t border-b border-current/10 py-2 mt-2 ">
                    <p className="cormorant-garamond text-[12px] md:text-[17px]  text-[#86826F] font-medium">
                      Transfers
                    </p>
                    <div>
                      <p className="cormorant-garamond text-[12px] md:text-[17px]  text-[#38372D] font-semibold">
                        Shuttle service will be available. <br />
                        7 February · Bangkok Suvarnabhumi Airport (BKK) to
                        Avani+Hua Hin Resort <br />9 February · Avani+ Hua Hin
                        Resort to Bangkok Suvarnabhumi Airport (BKK)
                      </p>
                    </div>
                  </div>

                  <div className="flex md:flex-col-1 flex-col-2 gap-4 pt-3 pb-5">
                    <a
                      href="https://maps.app.goo.gl/BEa8UXjhzofacxjN8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#6F7558] rounded-full md:px-8 px-4 py-1.5 md:py-2.5 text-[11px] md:text-[14px] cormorant-garamond text-[#FBF7EF] inline-block"
                    >
                      Google Maps
                    </a>
                    <a
                      href="https://www.avanihotels.com/en/hua-hin/gallery"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-[#6F7558] border-1 rounded-full md:px-8 px-4 py-1.5 md:py-2.5 text-[11px] md:text-[14px] cormorant-garamond text-[#6F7558]"
                    >
                      Resort gallery
                    </a>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Avani%2B+Hua+Hin+Resort+Thailand"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-[#6F7558] border-1 rounded-full md:px-8 px-4 py-1.5 md:py-2.5 text-[11px] md:text-[14px] cormorant-garamond text-[#6F7558]"
                    >
                      Resort directions
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[url('/assets/rsvp_bg.webp')] bg-no-repeat bg-cover py-10 md:py-30 mt-15">
        <RevealText>
          <div className="flex flex-col items-center">
            <img
              src="/assets/logo.png"
              alt="img"
              className="w-20 object-cover"
            />
          </div>
          <p className="text-center italic cormorant-garamond text-[#38372D] font-medium md:text-5xl text-[36px] mt-3">
            See you by the sea
          </p>
          <p className="text-center cormorant-garamond text-[#3A4650] font-semibold text-[18px] md:text-xl mt-6">
            Kindly confirm your presence
          </p>
        </RevealText>
        <div className="flex flex-col-1 justify-center pt-3 pb-5 mt-2">
          <button
            type="button"
            onClick={() => setIsRSVPOpen(true)}
            className="bg-[#6F7558] rounded-full px-8 py-2.5 text-[14px] cormorant-garamond text-[#FBF7EF] cursor-pointer"
          >
            Click here
          </button>
        </div>
      </section>
      {isRSVPOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-title"
          onClick={() => setIsRSVPOpen(false)}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#261411]/55 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-xl bg-[#f6f1e6] p-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsRSVPOpen(false)}
              aria-label="Close RSVP form"
              className="absolute right-4 top-3 z-10 cursor-pointer text-[12px] text-black border border-[#cdcdcd] px-3 py-2 rounded-full"
            >
              X
            </button>
            <RSVPForm />
          </div>
        </div>
      )}
      <h3 className="cormorant-garamond text-[15px] md:text-[18px] leading-tight text-[#38372D] pt-14 text-center">
        Gaurav & Ekta · 7 & 8 February 2027 · Avani+ Hua Hin Resort, Thailand
      </h3>

      <div className="flex flex-col justify-center items-center mt-6 mb-14">
        <a
          href="https://invitearc.com/"
          target="_blank"
          rel="noopener noreferrer"
          className=" flex items-center"
        >
          {" "}
          <img
            src="/assets/logo_invite.png"
            alt="Wedding Logo"
            className="md:w-17 w-13"
          />
        </a>

        <a
          href="https://www.instagram.com/theinvitearc/"
          target="_blank"
          rel="noopener noreferrer"
          className=" flex items-center gap-3 font-serif text-[16px] md:text-[18px] text-[#775A19] mt-2"
        >
          <img
            src="/assets/insta.png"
            alt="Instagram"
            className="object-contain h-4 w-5"
          />

          <span>Follow us on Instagram</span>
        </a>
      </div>
    </>
  );
}


"use client";

import { useState } from "react";

export default function DoorOpening({ children }) {
  const [isOpening, setIsOpening] = useState(false);
  const [doorStage, setDoorStage] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [showText, setShowText] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;

    setIsOpening(true);

    setTimeout(() => {
      setDoorStage(1);

      setTimeout(() => {
        setDoorStage(2);

        // Door animation complete hone ke baad text show hoga
        setTimeout(() => {
          setShowText(true);
          setIsHidden(true);
        }, 2000);

      }, 1200);
    }, 300);
  };

  return (
    <>
      {typeof children === "function"
        ? children(showText)
        : children}

      {!isHidden && (
        <div
          className="fixed inset-0 z-[99999] overflow-hidden"
          style={{
            perspective: "1600px",
            perspectiveOrigin: "50% 50%",
          }}
        >
          {/* LEFT DOOR */}
          <div
            className="absolute left-0 top-0 h-full w-1/2 transition-transform duration-[2000ms] ease-in-out"
            style={{
              backgroundImage: "url('/assets/wedding-door.jpeg')",
              backgroundSize: "200% 100%",
              backgroundPosition: "left center",
              backgroundRepeat: "no-repeat",
              transformOrigin: "left center",
              transform:
                doorStage === 0
                  ? "rotateY(0deg)"
                  : doorStage === 1
                  ? "rotateY(-45deg)"
                  : "rotateY(-110deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              boxShadow: "inset -10px 0 25px rgba(0,0,0,0.3)",
            }}
          />

          {/* RIGHT DOOR */}
          <div
            className="absolute right-0 top-0 h-full w-1/2 transition-transform duration-[2000ms] ease-in-out"
            style={{
              backgroundImage: "url('/assets/wedding-door.jpeg')",
              backgroundSize: "200% 100%",
              backgroundPosition: "right center",
              backgroundRepeat: "no-repeat",
              transformOrigin: "right center",
              transform:
                doorStage === 0
                  ? "rotateY(0deg)"
                  : doorStage === 1
                  ? "rotateY(45deg)"
                  : "rotateY(110deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              boxShadow: "inset 10px 0 25px rgba(0,0,0,0.3)",
            }}
          />

          {/* LOGO & BUTTON */}
          <button
            onClick={handleOpen}
            disabled={isOpening}
            className={`absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 transition-all duration-500 ${
              isOpening
                ? "scale-90 opacity-0"
                : "scale-100 opacity-100"
            }`}
          >
            <div className="flex h-30 w-30 items-center justify-center overflow-hidden p-3 md:h-32 md:w-32">
              <img
                src="/assets/logo.png"
                alt="Wedding Logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="text-center text-[#635638]">
              <span className="block text-[16px] font-semibold tracking-[1px] cormorant-garamond">
                ✦ TAP TO OPEN ✦
              </span>
            </div>
          </button>
        </div>
      )}
    </>
  );
}

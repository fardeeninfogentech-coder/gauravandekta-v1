"use client";
import { motion } from "framer-motion";
import RevealText from "./RevealText";
export default function Hero({ showText = false }) {
  return (
    <>
      <div className="relative w-full overflow-hidden">
        <img
          src="/assets/hero_img.webp"
          alt="Wedding couple"
          className="block w-full lg:h-auto md:h-270 h-140"
        />

        <div className="absolute inset-x-0 top-5 md:top-20 lg:top-50 flex flex-col items-center text-center">
          {showText && (
            <>
              {/* <motion.span
                initial={{
                  clipPath: "inset(-10% 100% -10% -10%)",
                }}
                animate={{
                  clipPath: "inset(-10% -10% -10% -10%)",
                }}
                transition={{
                  duration: 3,
                  ease: "linear",
                }}
                className="block w-fit mx-auto"
              > */}
              {/* <motion.span
  initial={{
    clipPath: "inset(-15% 110% -15% -10%)",
  }}
  animate={{
    clipPath: "inset(-15% -25% -15% -10%)",
  }}
  transition={{
    duration: 3,
    ease: "linear",
  }}
  className="block w-fit mx-auto overflow-visible"
>
                <h2 className="md:mt-6 mt-2 flex flex-col items-center md:gap-6 text-[#3D4A52] text-4xl md:text-5xl lg:text-[80px] font-semibold md:font-medium">
                  <span className="pt-serif-regular italic">Gaurav</span>
                  <span className="pt-serif-regular text-2xl md:text-4xl lg:text-7xl italic px-2">
                    &
                  </span>
                  <span className="pt-serif-regular italic">Ekta</span>
                </h2>
              </motion.span> */}



<motion.span
  initial={{
    clipPath: "inset(-20% 110% -20% -10%)",
  }}
  animate={{
    clipPath: "inset(-20% -35% -20% -10%)",
  }}
  transition={{
    duration: 3,
    ease: "linear",
  }}
  className="block w-fit mx-auto overflow-visible"
>
  <h2 className="md:mt-6 mt-2 flex flex-col items-center md:gap-6 text-[#3D4A52] text-4xl md:text-5xl lg:text-[80px] font-semibold md:font-medium">
    <span className="pt-serif-regular italic inline-block pr-3">
      Gaurav
    </span>

    <span className="pt-serif-regular text-2xl md:text-4xl lg:text-7xl italic px-2">
      &
    </span>

    <span className="pt-serif-regular italic inline-block pr-3">
      Ekta
    </span>
  </h2>
</motion.span>


              <div className="flex items-center justify-center gap-3 md:py-7 lg:py-10 py-7">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="h-[5px] w-[5px] bg-[#B69E65]" />
                ))}
              </div>
              <RevealText>
                <span className="cormorant-garamond  text-[#3D4A52] font-bold md:text-3xl text-[15px]">
                  7 & 8 February 2027
                </span>{" "}
                <br />
                <span className="cormorant-garamond md:mt-3 text-[#3D4A52] font-medium md:text-2xl text-[16px]">
                  Avani+ Hua Hin Resort · Thailand
                </span>
              </RevealText>
            </>
          )}
        </div>


        <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1, duration: 1 }}
  className="absolute bottom-25 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-20"
>
  <span className="text-[9px] md:text-[11px] tracking-[5px] font-light text-[#3D4A52] mb-4">
    SCROLL
  </span>

  <motion.div
    animate={{
      scaleY: [0, 1, 0],
      opacity: [0.3, 1, 0.3],
    }}
    transition={{
      duration: 1.8,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    style={{ transformOrigin: "top" }}
    className="w-[1px] h-8 md:h-12 bg-[#3D4A52]"
  />
</motion.div>
      </div>

      <div className="w-full block bg-[#F4EDDF] bg-cover text-center md:py-22 py-15">
        {showText && (
          <RevealText>
            <span className="cormorant-garamond md:mt-8 mt-2 text-[#86826F] font-medium md:text-3xl text-[17px]">
              Welcome to our wedding
            </span>

            <div className="">
              <motion.span
                initial={{
                  clipPath: "inset(-10% 100% -10% -10%)",
                }}
                animate={{
                  clipPath: "inset(-10% -10% -10% -10%)",
                }}
                transition={{
                  duration: 3,
                  ease: "linear",
                }}
                className="block w-fit mx-auto"
              >
                <h2 className="md:mt-6 mt-2 flex  justify-center items-center  md:gap-6 text-[#38372D] text-4xl md:text-5xl lg:text-[80px]">
                  <span>एकत्व</span>
                  <span className="cormorant-garamond text-3xl md:text-5xl text-[#6F7560] font-medium">
                    · Ekatva
                  </span>
                </h2>
              </motion.span>
            </div>
            <p className="cormorant-garamond md:mt-8 mt-2 text-[#86826F] font-medium md:text-3xl text-[17px]">
              In love, we find our oneness.
            </p>

            <div className="flex flex-col items-center">
              <img
                src="/assets/element.png"
                alt="icon"
                className="md:w-30 w-20 object-contain mt-5"
              />
            </div>
          </RevealText>
        )}
      </div>
    </>
  );
}

"use client";

import RevealText from "./RevealText";

export default function DetailSection() {
  return (
    <>
      <div className="bg-[#F8F2E7] flex md:items-center items-start  justify-between w-full">
        <img
          src="/assets/side_element1.png"
          alt="icon"
          className="md:w-55 w-22 md:block hidden"
        />

        <img
          src="/assets/mobile_side_element1.webp"
          alt="icon"
          className="md:w-55 w-22 md:hidden"
        />
         <RevealText>
        <div className="text-center md:mt-0 mt-10">
          <h2 className=" flex  justify-center items-center  font-semibold md:gap-6 text-[#38372D] text-4xl md:text-5xl lg:text-[50px]">
            ॐ
          </h2>
          <p className="cormorant-garamond md:mt-8 mt-2 text-[#38372D] font-medium md:text-6xl text-[20px]">
            With the blessings
          </p>
          <p className="cormorant-garamond mt-2 text-[#38372D] font-medium md:text-3xl text-[20px]">
            of the Divine and our families
          </p>

          <p className="cormorant-garamond mt-2 text-[#38372D] font-medium md:text-xl text-[16px]">
            we invite you and your family to celebrate the wedding of
          </p>

          <h2 className="md:mt-8 mt-2 flex flex-col items-center  text-[#3D4A52] text-2xl md:text-4xl lg:text-[60px]">
            <span className="pt-serif-regular italic font-semibold">Gaurav</span>
            <p className="cormorant-garamond text-[#38372D] font-bold md:text-xl text-[16px] mt-2">
              Son of Mrs. Punam Goyal <br />& Mr. Joginder Kumar Goyal
            </p>
          </h2>
          <h2 className="md:mt-8 mt-2 gap-6 flex flex-col items-center  text-[#3D4A52] text-2xl md:text-4xl lg:text-[60px]">
            <span className="pt-serif-regular text-2xl md:text-4xl lg:text-7xl italic px-2">
              &
            </span>
            <span className="pt-serif-regular font-semibold italic">Ekta</span>
          </h2>
          <p className="cormorant-garamond text-[#38372D] font-bold md:text-xl text-[16px] mt-2">
            Daughter of Mrs. Manisha Nagpal
            <br />& Late Mr. Anil Nagpal
          </p>
          <p className="cormorant-garamond mt-7 text-[#38372D] font-medium md:text-xl text-[16px]">
            Your presence and blessings will make <br className="md:block hidden"/>
            our day special.
          </p>
        </div>
        </RevealText>
        <img
          src="/assets/side_element2.png"
          alt="icon"
          className="md:w-55 w-22 object-contain md:block hidden"
        />
        <img
          src="/assets/mobile_side_element2.webp"
          alt="icon"
          className="md:w-55 w-22 md:hidden"
        />
      </div>
    </>
  );
}

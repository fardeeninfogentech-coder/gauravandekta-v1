import Image from "next/image";
import Hero from "./components/Hero";
import DetailSection from "./components/DetailSection";
import ScratchText from "./components/ScratchText";
import MarriageCountdown from "./components/MarriageCountdown";
import Itinerary from "./components/Itinerary";
import Wear from "./components/Wear";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
  <Hero/>
<DetailSection/>
<div className="py-10 bg-[#F8F2E7] w-full flex flex-col items-center">
  <ScratchText/>
  <MarriageCountdown/>
  <Itinerary/>
  <Wear/>
</div>
    </div>
  );
}

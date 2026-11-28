import Image from "next/image";
import Link from "next/link";

export default function ThankYouRoute() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f8f2e7] px-6 text-center text-[#38372d]">
      <Image
        src="/assets/logo.png"
        alt="Gaurav and Ekta"
        width={80}
        height={80}
        className="mb-6 object-contain"
      />
      <p className="cormorant-garamond mb-2 text-xs uppercase tracking-[3px] text-[#73795d]">
        Kindly reply
      </p>
      <h1 className="cormorant-garamond text-5xl font-normal">Thank you</h1>
      <p className="cormorant-garamond mt-4 max-w-md text-xl">
        Your response means so much to us. We look forward to celebrating with
        you.
      </p>
      <Link
        href="/"
        className="cormorant-garamond mt-8 rounded-full bg-[#73795d] px-8 py-3 text-sm text-[#f8f4eb] transition hover:bg-[#62684f]"
      >
        Return to invitation
      </Link>
    </main>
  );
}
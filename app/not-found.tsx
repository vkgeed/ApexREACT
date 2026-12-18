import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="sticker bg-orange">404</p>
      <h1 className="mt-4 font-display text-5xl">This topic is off the map</h1>
      <p className="mt-4 text-lg">The page you asked for is not in the ApexReact library.</p>
      <Link
        href="/learn"
        className="pressable mt-8 inline-flex border-[3px] border-ink bg-lime px-5 py-3 font-extrabold uppercase shadow-[6px_6px_0_#111]"
      >
        Back to library
      </Link>
    </div>
  );
}

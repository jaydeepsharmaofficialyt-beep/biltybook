import Link from "next/link";

export default function Hero({ headline, subheadline, ctaText, ctaHref }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center md:py-24">
      <h1 className="text-3xl font-bold text-gray-900 md:text-5xl">
        {headline}
      </h1>
      <p className="mt-4 text-base text-gray-600 md:text-lg">{subheadline}</p>
      <Link
        href={ctaHref}
        className="mt-8 inline-block rounded-lg bg-blue-700 px-8 py-3 font-semibold text-white hover:bg-blue-800"
      >
        {ctaText}
      </Link>
    </section>
  );
}
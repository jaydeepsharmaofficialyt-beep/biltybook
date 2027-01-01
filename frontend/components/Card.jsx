import Image from "next/image";
import Link from "next/link";

export default function Card({ title, description, image, actionText, actionHref }) {
  return (
    <div className="rounded-xl border border-gray-200 p-6 shadow-sm">
      <Image src={image} alt="" width={40} height={40} />
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
      {actionText && (
        <Link
          href={actionHref}
          className="mt-4 inline-block text-sm font-semibold text-blue-700"
        >
          {actionText} →
        </Link>
      )}
    </div>
  );
}
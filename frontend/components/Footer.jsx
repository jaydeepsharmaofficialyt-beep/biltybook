import Image from "next/image";
import Link from "next/link";

const iconStyle =
  "flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-xs font-bold";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-6 text-sm text-gray-600 md:flex-row md:justify-between">
        <div className="flex gap-6">
          <Link href="/about">About</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>

        <p>© 2027 BiltyBook</p>

        <div className="flex gap-3">
          <a
            href="https://github.com/jaydeepsharmaofficialyt-beep/biltybook"
            aria-label="GitHub"
            className={iconStyle}
          >
            GH
          </a>
          <a
            href="https://biltybook-nine.vercel.app"
            aria-label="Website"
            className={iconStyle}
          >
            <Image src="/globe.svg" alt="" width={16} height={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
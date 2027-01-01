import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
  { href: "/login", label: "Login" },
];

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="text-xl font-bold text-blue-700">
          BiltyBook
        </Link>

        <ul className="order-last flex w-full justify-between text-sm text-gray-700 md:order-none md:w-auto md:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-blue-700">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/login"
          aria-label="Profile"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700"
        >
          J
        </Link>
      </nav>
    </header>
  );
}
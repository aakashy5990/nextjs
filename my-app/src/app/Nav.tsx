"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigations = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
  { title: "Blog", href: "/blog" },
  { title: "Product", href: "/product" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <div className="bg-white text-black text-2xl flex py-5 pl-5 space-x-8">
      {navigations.map((nav, index) => {
        const isActive =
          pathname === nav.href ||
          (pathname.startsWith(nav.href) && nav.href !== "/");
        return (
          <Link
            key={index}
            className={`hover:text-gray-500 ${isActive ? "text-red-500" : ""}`}
            href={nav.href}
          >
            {nav.title}
          </Link>
        );
      })}
    </div>
  );
}



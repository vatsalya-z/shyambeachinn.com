import React from "react";
import Link from "next/link";
import { IoChevronForward, IoHome } from "react-icons/io5";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <div className="border-b border-[#E7E1D6] bg-[#FAF8F4]">
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-2.5"
      >
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#526273]">
          <li className="inline-flex items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-medium text-[#0B2239] hover:text-[#0F6D72] transition-colors"
            >
              <IoHome className="h-3.5 w-3.5 text-[#0F6D72]" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li
                key={item.label}
                className="inline-flex items-center gap-1.5"
              >
                <IoChevronForward
                  className="h-3 w-3 text-[#526273]/60 shrink-0"
                  aria-hidden="true"
                />
                {isLast || !item.href ? (
                  <span
                    aria-current="page"
                    className="font-semibold text-[#0F6D72]"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="font-medium text-[#0B2239] hover:text-[#0F6D72] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}

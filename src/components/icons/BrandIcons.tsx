import React from "react";

export type IconProps = React.SVGProps<SVGSVGElement>;

/** Signature Hotel Dreamland Puri coastal sun-arch & wave emblem */
export function BrandCrest({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M5 13.5a7 7 0 0 1 14 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="10.5" r="2.2" fill="currentColor" />
      <path
        d="M3.5 16.5c1.7 1 3.4 1 5.1 0 1.7-1 3.4-1 5.1 0 1.7 1 3.4 1 5.1 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M5.5 20c1.4.7 2.8.7 4.2 0 1.4-.7 2.8-.7 4.2 0 1.4.7 2.8.7 4.2 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.78"
      />
    </svg>
  );
}

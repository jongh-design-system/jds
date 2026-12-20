import type { SVGProps } from "react"

export const badgeIcons = {
  default: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="12" cy="5.5" r="1.7" />
      <path
        d="M9.5 10H12v9h2.5M12 19H9.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  success: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      overflow="visible"
      {...props}
    >
      <path
        data-part="check"
        d="m5 12.6 4.4 4.3L19 7.4"
        pathLength="1"
        strokeDasharray="1"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        data-part="rays"
        d="m-13 -5 -4 -4 M12 -17v-5 M37 -5l4 -4"
        strokeWidth="2.4"
        opacity="0"
      />
    </svg>
  ),
  error: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        d="M12 4.5v9"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="18.5" r="1.7" />
    </svg>
  ),
}

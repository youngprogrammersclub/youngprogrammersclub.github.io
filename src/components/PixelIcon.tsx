import type { SVGProps, ReactNode } from "react";

type IconName =
  | "sun" | "moon" | "menu" | "close" | "arrow" | "code" | "terminal"
  | "robot" | "game" | "calendar" | "users" | "target" | "check"
  | "chevron" | "message" | "spark" | "mail" | "github" | "clock"
  | "bulb" | "shield" | "play" | "plus" | "gift";

type Props = SVGProps<SVGSVGElement> & { name: IconName; size?: number };

const shapes: Record<IconName, ReactNode> = {
  sun: <><path d="M10 1h4v3h-4zM10 20h4v3h-4zM1 10h3v4H1zM20 10h3v4h-3zM4 3h3v3H4zM17 18h3v3h-3zM17 3h3v3h-3zM4 18h3v3H4z" fill="currentColor"/><path d="M8 6h8v2h2v8h-2v2H8v-2H6V8h2z" fill="currentColor"/></>,
  moon: <path d="M14 1h5v3h2v5h-3v-3h-4v3h-3v5h3v3h5v-3h3v5h-3v3H9v-3H6v-3H3V8h3V5h3V2h5z" fill="currentColor"/>,
  menu: <path d="M2 4h20v4H2zM2 10h20v4H2zM2 16h20v4H2z" fill="currentColor"/>,
  close: <path d="M3 1h5v5h3v3h2V6h3V1h5v5h-5v3h-3v2h3v3h5v5h-5v-5h-3v-3h-2v3H8v5H3v-5h5v-3h3v-2H8V6H3z" fill="currentColor"/>,
  arrow: <path d="M2 10h12V5h4v5h4v4h-4v5h-4v-5H2z" fill="currentColor"/>,
  code: <><path d="M2 6h4v3H3v6h3v3H2zM22 6h-4v3h3v6h-3v3h4zM10 3h4v4h-2v10h2v4h-4v-4h2V7h-2z" fill="currentColor"/></>,
  terminal: <><path d="M2 3h20v18H2z" fill="currentColor"/><path d="M5 7h3v3H5zM8 10h3v3H8zM5 14h7v2H5z" fill="var(--panel)"/><path d="M14 14h5v2h-5z" fill="var(--accent)"/></>,
  robot: <><path d="M10 1h4v3h-4zM5 6h14v3h3v10h-3v2H5v-2H2V9h3z" fill="currentColor"/><path d="M7 10h3v3H7zM14 10h3v3h-3z" fill="var(--panel)"/><path d="M8 16h8v2H8zM1 11h2v5H1zM21 11h2v5h-2z" fill="var(--accent)"/></>,
  game: <><path d="M3 5h18v14H3z" fill="currentColor"/><path d="M6 9h2v6H6zM4 11h6v2H4zM15 9h2v2h-2zM18 13h2v2h-2z" fill="var(--panel)"/></>,
  calendar: <><path d="M3 3h18v18H3z" fill="currentColor"/><path d="M3 8h18v2H3zM7 1h3v6H7zM14 1h3v6h-3zM7 13h3v3H7zM13 13h3v3h-3z" fill="var(--panel)"/></>,
  users: <><path d="M4 3h6v3H4zM2 7h10v7H2zM1 16h12v5H1zM15 5h5v3h-5zM14 9h8v6h-8zM14 17h9v4h-9z" fill="currentColor"/></>,
  target: <><path d="M9 1h6v3H9zM9 20h6v3H9zM1 9h3v6H1zM20 9h3v6h-3zM5 5h14v14H5z" fill="currentColor"/><path d="M9 9h6v6H9z" fill="var(--panel)"/><path d="M11 11h2v2h-2z" fill="var(--accent)"/></>,
  check: <path d="M2 12h5v4h3v-3h3v-3h3V7h3V4h4v5h-4v3h-3v3h-3v3H8v-3H5v-3H2z" fill="currentColor"/>,
  chevron: <path d="M3 8h4v4h3v3h4v-3h3V8h4v5h-4v4h-3v3h-4v-3H7v-4H3z" fill="currentColor"/>,
  message: <><path d="M2 3h20v15H9l-5 4v-4H2z" fill="currentColor"/><path d="M6 8h3v3H6zM11 8h3v3h-3zM16 8h3v3h-3z" fill="var(--panel)"/></>,
  spark: <path d="M10 1h4v7h3v3h6v4h-6v3h-3v5h-4v-5H7v-3H1v-4h6V8h3z" fill="currentColor"/>,
  mail: <><path d="M2 4h20v16H2z" fill="currentColor"/><path d="M4 7h2v2h3v2h6V9h3V7h2v2h-3v2h-3v2h-4v-2H7V9H4z" fill="var(--panel)"/></>,
  github: <><path d="M7 2h10v3h3v4h2v8h-3v3h-4v2h-6v-2H5v-3H2V9h2V5h3z" fill="currentColor"/><path d="M7 9h3v3H7zM14 9h3v3h-3zM8 15h8v2H8z" fill="var(--panel)"/></>,
  clock: <><path d="M9 1h6v3H9zM9 20h6v3H9zM1 9h3v6H1zM20 9h3v6h-3zM5 5h14v14H5z" fill="currentColor"/><path d="M11 7h2v5h4v2h-6z" fill="var(--panel)"/></>,
  bulb: <><path d="M8 2h8v3h3v7h-3v3h-2v4h-4v-4H8v-3H5V5h3z" fill="currentColor"/><path d="M9 6h6v5H9z" fill="var(--panel)"/><path d="M9 21h6v2H9z" fill="currentColor"/></>,
  shield: <path d="M10 1h4v2h7v10h-2v4h-3v3h-4v2h-4v-2H4v-3H2v-4H1V3h9z" fill="currentColor"/>,
  play: <path d="M4 2h4v3h4v3h4v3h4v3h-4v3h-4v3H8v3H4z" fill="currentColor"/>,
  plus: <path d="M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8z" fill="currentColor"/>,
  gift: <><path d="M2 9h20v4H2zM4 13h7v9H4zM13 13h7v9h-7z" fill="currentColor"/><path d="M11 9H6V6h5zM13 9h5V6h-5z" fill="var(--panel)"/><path d="M9 2h3v7H9zM13 2h3v7h-3z" fill="currentColor"/></>,
};

export default function PixelIcon({ name, size = 22, ...props }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      shapeRendering="crispEdges"
      fill="none"
      {...props}
    >
      {shapes[name]}
    </svg>
  );
}

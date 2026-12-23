import type { SVGProps } from "react";

const base = {
  width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
} as const;

type P = SVGProps<SVGSVGElement>;

export const PersonIcon = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="7.5" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7Z" /></svg>);
export const ScissorsIcon = (p: P) => (<svg {...base} {...p}><circle cx="6" cy="18.5" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="M7.4 16.4 18 3M16.6 16.4 6 3" /></svg>);
export const HomeIcon = (p: P) => (<svg {...base} {...p}><path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4Z" /></svg>);
export const ListIcon = (p: P) => (<svg {...base} {...p}><path d="M4 6h16M4 12h16M4 18h10" /></svg>);
export const CalendarIcon = (p: P) => (<svg {...base} {...p}><rect x="4" y="5.5" width="16" height="15" rx="2" /><path d="M4 10h16M8.5 3v4M15.5 3v4" /></svg>);
export const ChatIcon = (p: P) => (<svg {...base} {...p}><path d="M4 5h16v11h-6l-4 4v-4H4Z" /></svg>);
export const ChevronIcon = (p: P) => (<svg {...base} {...p}><path d="m9 5 7 7-7 7" /></svg>);
export const PlusIcon = (p: P) => (<svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>);
export const CheckIcon = (p: P) => (<svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7" /></svg>);
export const PlayIcon = (p: P) => (<svg {...base} {...p}><path d="M8 5v14l11-7Z" /></svg>);
export const PauseIcon = (p: P) => (<svg {...base} {...p}><path d="M8 5v14M16 5v14" /></svg>);

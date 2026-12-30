import type { SVGProps } from "react";

// Line icons drawn on one 24px grid, with the logo's round line ends.
const Icon = ({ children, className = "h-6 w-6", ...rest }: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className} {...rest}>
    {children}
  </svg>
);

type Props = SVGProps<SVGSVGElement>;
export const SearchIcon = (props: Props) => <Icon {...props}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></Icon>;
export const CartIcon = (props: Props) => <Icon {...props}><path d="M5.5 8.5h13l1 10.2a1.6 1.6 0 0 1-1.6 1.8H6.1a1.6 1.6 0 0 1-1.6-1.8z" /><path d="M8.5 11V7.2a3.5 3.5 0 0 1 7 0V11" /></Icon>;
export const HeartIcon = ({ filled, ...props }: Props & { filled?: boolean }) => <Icon {...props} fill={filled ? "currentColor" : "none"}><path d="M12 20S4 15.2 4 9.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.2 12 20 12 20Z" /></Icon>;
export const MenuIcon = (props: Props) => <Icon {...props}><path d="M4 7.5h16M4 12h11M4 16.5h16" /></Icon>;
export const HomeIcon = (props: Props) => <Icon {...props}><path d="m4 11 8-6.5 8 6.5v7.4a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 18.4z" /><path d="M9.5 20v-5.5h5V20" /></Icon>;
export const GridIcon = (props: Props) => <Icon {...props}><rect x="4" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" /></Icon>;
export const CloseIcon = (props: Props) => <Icon {...props}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const PlusIcon = (props: Props) => <Icon {...props}><path d="M12 5.5v13M5.5 12h13" /></Icon>;
export const MinusIcon = (props: Props) => <Icon {...props}><path d="M5.5 12h13" /></Icon>;
export const ArrowIcon = (props: Props) => <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
export const ShareIcon = (props: Props) => <Icon {...props}><path d="M12 15V4M8 7.5 12 4l4 3.5" /><path d="M6.5 11.5H6A1.5 1.5 0 0 0 4.5 13v5.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V13a1.5 1.5 0 0 0-1.5-1.5h-.5" /></Icon>;
export const CheckIcon = (props: Props) => <Icon {...props}><path d="m5 12.5 4.5 4.5L19 7" /></Icon>;

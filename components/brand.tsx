import Link from "next/link";
import Image from "next/image";
export const pages = [
  ["Home", "/"],
  ["Products", "/products"],
  ["About Us", "/about"],
  ["Contact Us", "/contact-us"],
];

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Meow Billy home">
      <Image
        src="/logo.png"
        alt="Meow Billy"
        width={520}
        height={254}
        unoptimized
        priority
      />
    </Link>
  );
}

export function WhatsApp() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12 1.1a10.8 10.8 0 0 0-9.38 16.16L1.1 22.9l5.76-1.51A10.8 10.8 0 1 0 12 1.1Zm0 1.83a8.98 8.98 0 1 1-4.57 16.71l-.33-.2-3.4.9.9-3.31-.22-.35A8.98 8.98 0 0 1 12 2.93Z"
      />
      <path d="M8.6 6.95c-.4 0-.72.13-1.03.48-.38.43-1.04 1.13-1.04 2.46 0 1.38 1 2.7 1.13 2.9.15.2 2.01 3.17 4.95 4.26 2.5.94 3.01.55 3.57.32.56-.23 1.72-.86 1.72-2.48 0-.22-.08-.31-.33-.44l-2.46-1.16c-.22-.09-.4-.1-.56.13l-1 1.24c-.16.18-.31.2-.57.08a8.01 8.01 0 0 1-3.35-2.96c-.14-.24-.05-.36.1-.53.17-.18.82-.95.86-1.2.04-.14.03-.27-.04-.45L9.5 7.35c-.15-.36-.32-.4-.55-.4Z" />
    </svg>
  );
}

export function Paw() {
  return (
    <svg viewBox="0 0 28 24" fill="currentColor" aria-hidden="true">
      <ellipse cx="4" cy="10" rx="3" ry="4" transform="rotate(-28 4 10)" />
      <ellipse cx="10" cy="5" rx="3.2" ry="4.3" transform="rotate(-12 10 5)" />
      <ellipse cx="18" cy="5" rx="3.2" ry="4.3" transform="rotate(12 18 5)" />
      <ellipse cx="24" cy="10" rx="3" ry="4" transform="rotate(28 24 10)" />
      <path d="M14 10C11 10 9 13 6.8 16Q3 22 9.1 23C11 23 12.3 22 14 22S17 23 19 23Q25 22 21.2 16C19 13 17 10 14 10Z" />
    </svg>
  );
}

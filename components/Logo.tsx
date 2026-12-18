import Image from "next/image";
import Link from "next/link";

const Logo = ({ onInk = false, small = false }: { onInk?: boolean; small?: boolean }) => (
  <Link href="/" className="flex shrink-0 items-center" aria-label="Petradot home">
    <Image
      src="/Petradot_1.png"
      alt="Petradot"
      width={900}
      height={216}
      priority={!onInk}
      // The artwork is navy on transparent; render it white on dark surfaces.
      // The negative margin cancels the file's built-in left padding so it lines up with content.
      className={`w-auto ${small ? "-ml-[11px] h-9" : "-ml-[14px] h-11"} ${
        onInk ? "brightness-0 invert" : ""
      }`}
    />
  </Link>
);

export default Logo;

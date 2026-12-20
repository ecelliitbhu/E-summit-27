import Link from "next/link";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";

const SOCIALS = [
  { href: "https://x.com/ecelliitbhu", label: "E-Cell IIT BHU on X", Icon: FaXTwitter },
  { href: "https://www.instagram.com/ecelliitbhu/", label: "E-Cell IIT BHU on Instagram", Icon: FaInstagram },
  { href: "https://www.linkedin.com/company/ecelliitbhu/", label: "E-Cell IIT BHU on LinkedIn", Icon: FaLinkedin },
  { href: "https://www.youtube.com/c/ecelliitbhu", label: "E-Cell IIT BHU on YouTube", Icon: FaYoutube },
];

const SUMMIT_LINKS = [
  { href: "/events", text: "Events" },
  { href: "/speakers", text: "Speakers" },
  { href: "/itinerary", text: "Itinerary" },
  { href: "/partners", text: "Partners" },
  { href: "/contact", text: "Contact" },
];

const ECELL_LINKS = [
  { href: "https://techstars-weekend.vercel.app/", text: "Startup Weekend Varanasi" },
  { href: "https://www.ecelliitbhu.in/cd/", text: "Campus Ambassador" },
];

export default function Footer() {
  return (
    <footer className="relative z-20 w-full border-t border-[#F5EFE6]/10 bg-[#07111D] text-[#F5EFE6]">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-16 sm:px-10 md:grid-cols-12 md:py-20 lg:px-16">
        <div className="md:col-span-6">
          <Link href="/" className="inline-block" aria-label="E-Summit'27 home">
            <img
              src="/brand/logo-main.webp"
              alt="IIT BHU's E-Summit'27: Dawn of the Defiant"
              width={640}
              height={217}
              className="-ml-3 h-auto w-[17rem] sm:w-[19rem]"
            />
          </Link>
          <p className="mt-8 max-w-[28rem] text-sm leading-relaxed text-[#F5EFE6]/65">
            E-Cell, IIT BHU Varanasi is a non-profit organization established to nurture the
            entrepreneurial culture in our college and open doors for the next generation of
            startup founders, entrepreneurs, and change makers to leave behind a legacy!
          </p>
          <ul className="mt-8 flex gap-3">
            {SOCIALS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#F5EFE6]/20 text-[#F5EFE6]/80 transition-colors duration-300 hover:border-transparent hover:bg-[#F5EFE6] hover:text-[#07111D]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Summit" className="md:col-span-3">
          <h2 className="text-sm font-semibold text-[#FFBA75]">E-Summit</h2>
          <ul className="mt-5 space-y-3">
            {SUMMIT_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[15px] text-[#F5EFE6]/75 underline-offset-4 transition-colors hover:text-[#F5EFE6] hover:underline"
                >
                  {l.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="E-Cell" className="md:col-span-3">
          <h2 className="text-sm font-semibold text-[#FFBA75]">E-Cell IIT BHU</h2>
          <ul className="mt-5 space-y-3">
            {ECELL_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] text-[#F5EFE6]/75 underline-offset-4 transition-colors hover:text-[#F5EFE6] hover:underline"
                >
                  {l.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-[#F5EFE6]/10">
        <p className="mx-auto max-w-[88rem] px-5 py-6 text-xs text-[#F5EFE6]/55 sm:px-10 lg:px-16">
          &copy; 2027 E-Cell IIT BHU. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

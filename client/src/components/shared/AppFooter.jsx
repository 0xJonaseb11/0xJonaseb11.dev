import { FiArrowUp, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { FaLinkedin, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

export const email = "sebejaz99@gmail.com";

const profiles = [
  { name: "GitHub", href: "https://github.com/0xJonaseb11", Icon: FiGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/jonassebera/", Icon: FaLinkedin },
  { name: "Telegram", href: "https://t.me/OxJonaseb11", Icon: FaTelegramPlane },
  { name: "WhatsApp", href: "https://wa.me/250795107436", Icon: FaWhatsapp },
];

export function SocialLinks({ compact = false }) {
  return (
    <div className="social flex items-center">
      {profiles.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" title={compact ? name : undefined}>
          <Icon aria-hidden="true" />
          <span className={compact ? "sr-only" : undefined}>{name}</span>
        </a>
      ))}
    </div>
  );
}

export default function AppFooter() {
  return (
    <footer className="wrap" id="contact">
      <div className="contact flex flex-wrap items-end justify-between gap-7">
        <div>
          <h2>Get in touch</h2>
          <p>I’m open to new roles in full-stack and blockchain engineering.</p>
          <a className="email" href={`mailto:${email}`}>{email} <FiArrowUpRight /></a>
        </div>
        <SocialLinks />
      </div>
      <div className="colophon flex items-center justify-between">
        <span>© {new Date().getFullYear()} Jonas Sebera</span>
        <a href="#root">Back to top <FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}

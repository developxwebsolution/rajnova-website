import { socials } from "@/lib/site";
import { Icon } from "./Icon";

/** Round social icons. Pass tone="dark" on light backgrounds. */
export function SocialLinks({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <ul className={`social ${tone} ${className}`} aria-label="Follow RAJNOVA on social media">
      {socials.length > 0 && socials.map((s) => (
        <li key={s.name}>
          <a href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={`RAJNOVA on ${s.label}`} title={s.label}>
            <Icon name={s.name} size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}

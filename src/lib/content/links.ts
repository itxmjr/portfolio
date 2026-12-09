import type { IconName } from "@/components/ui/Icon";
import { contactCopy, ui } from "./copy";
import type { Profile } from "./types";

export interface SocialItem {
  name: IconName;
  label: string;
  href: string;
}

const order = ["github", "linkedin", "youtube", "x", "instagram", "fiverr", "upwork"] as const;

export function socialItems(profile: Profile, { withWhatsapp = false } = {}): SocialItem[] {
  const items: SocialItem[] = [];
  if (withWhatsapp && profile.whatsapp) items.push({ name: "whatsapp", label: ui.social.whatsapp, href: whatsappUrl(profile) });
  for (const key of order) {
    const href = profile.socials[key];
    if (href) items.push({ name: key, label: ui.social[key], href });
  }
  return items;
}

export const whatsappUrl = (p: Profile) =>
  p.whatsapp ? `https://wa.me/${p.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(contactCopy.whatsapp.prefill)}` : "";

export const mailtoUrl = (p: Profile) => (p.email ? `mailto:${p.email}` : "");

export const gmailUrl = (p: Profile) => (p.email ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(p.email)}` : "");

export const bookingUrl = (p: Profile) => p.calUrl || "/#contact";

export const fullName = (p: Profile) => `M ${p.firstName} ${p.lastName}`;

import { site } from "@/config/site";

export const whatsappUrl = (message?: string, number: string = site.contact.whatsapp) => {
  const clean = number.replace(/\D/g, "");
  const q = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${clean}${q}`;
};

export const telUrl = (n: string) => `tel:+57${n.replace(/\D/g, "")}`;

export const mailtoUrl = (to: string, subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const q = params.toString().replace(/\+/g, "%20");
  return `mailto:${to}${q ? `?${q}` : ""}`;
};

export const mapsEmbedUrl = (address: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
export const mapsLinkUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

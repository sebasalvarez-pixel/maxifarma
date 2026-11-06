import { describe, expect, it } from "vitest";
import { mailtoUrl, telUrl, whatsappUrl } from "@/lib/links";
import { formatPhone } from "@/config/site";

describe("links", () => {
  it("whatsapp con mensaje codificado", () => {
    expect(whatsappUrl("Hola & más", "+57 305 397 9307")).toBe("https://wa.me/573053979307?text=Hola%20%26%20m%C3%A1s");
  });
  it("tel con indicativo de Colombia", () => expect(telUrl("305 397 9307")).toBe("tel:+573053979307"));
  it("mailto con espacios como %20", () => expect(mailtoUrl("a@b.co", "Hola mundo")).toBe("mailto:a@b.co?subject=Hola%20mundo"));
  it("formato de teléfono", () => expect(formatPhone("3053979307")).toBe("305 397 9307"));
});

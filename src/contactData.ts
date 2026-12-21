export const studio = {
  email: "merhaba@avlumimarlik.example",
  phone: "+90 (212) 000 00 00",
  address: "Avlu Çıkmazı No. 00, Kat 2",
  city: "Karaköy, Beyoğlu / İstanbul",
  profiles: [
    {
      slug: "instagram",
      name: "Instagram",
      handle: "@avlu.mimarlik",
      images: ["a", "kitap1", "bag3", "b1", "10", "p2"],
    },
    {
      slug: "pinterest",
      name: "Pinterest",
      handle: "Avlu · Malzeme seçkisi",
      images: ["p2", "p4", "bag2", "kitap2", "p3", "p1"],
    },
    {
      slug: "linkedin",
      name: "LinkedIn",
      handle: "Avlu Mimarlık · İstanbul",
      images: ["30", "31", "01"],
    },
  ],
};
export type Inquiry = {
  name: string;
  email: string;
  topic: string;
  message: string;
};
export type Errors = Partial<Record<keyof Inquiry, string>>;
export function validate(input: Inquiry) {
  const errors: Errors = {};
  if (input.name.trim().length < 2)
    errors.name = "Adınızı ve soyadınızı yazın.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim()))
    errors.email = "Geçerli bir e-posta adresi yazın.";
  if (!input.topic) errors.topic = "Bir konu seçin.";
  if (input.message.trim().length < 10)
    errors.message = "Lütfen en az 10 karakter yazın.";
  return errors;
}

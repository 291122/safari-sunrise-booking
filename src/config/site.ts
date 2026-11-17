/** Business contact details. Placeholder values — replace with the real ones. */
export const site = {
  name: "Lejiona Tours And Travels",
  shortName: "Lejiona",
  tagline: "Savannah, coast and summit — Kenya, beautifully planned.",
  description:
    "Book Kenya safaris, day trips, lodges, transfers and private guides with Lejiona Tours And Travels. Local experts, transparent prices in KES, USD or EUR.",
  phoneDisplay: "+254 700 000 000",
  whatsappNumber: "254700000000", // digits only, used for wa.me links
  email: "hello@lejiona.co.ke",
  address: "Westlands, Nairobi, Kenya",
  hours: "Mon–Sat, 8:00–18:00 EAT",
  /** Placeholder marketing numbers — replace with real figures. */
  stats: {
    travellersHosted: 2500,
    yearsOperating: 12,
  },
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

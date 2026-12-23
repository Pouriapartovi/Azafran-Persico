// Restaurant facts used across the site. Change them here and every page follows.
export const site = {
  name: "Azafrán Pérsico",
  tagline: "Persian kitchen, Mediterranean table",
  description:
    "Persian and Mediterranean restaurant in Barcelona's Eixample. Saffron kebabs, tapas, salads and seafood paella, cooked with real saffron from Iran.",
  url: "https://www.azafranpersico.com",
  address: {
    street: "Carrer de Girona, 127",
    corner: "corner of Carrer de Mallorca, 317",
    // The same line in each language.
    cornerBy: {
      es: "esquina con Carrer de Mallorca, 317",
      en: "corner of Carrer de Mallorca, 317",
      ca: "cantonada amb el Carrer de Mallorca, 317",
      fr: "à l'angle du Carrer de Mallorca, 317",
      fa: "نبش خیابان مایورکا، شماره‌ی ۳۱۷",
    } as Record<string, string>,
    city: "08037 Barcelona",
    area: "Eixample",
  },
  // Calls and WhatsApp both go to the same number.
  phone: { display: "627 99 85 68", tel: "+34627998568", whatsapp: "https://wa.me/34627998568", whatsappDisplay: "627 99 85 68" },
  // TODO: add the restaurant's email address once confirmed.
  email: "",
  // Legal owner for the privacy policy. Not known yet: ask the owner. The policy shows "PENDIENTE" until filled.
  legal: { owner: "Azafran Persico SL", nif: "B24740342", email: "azafranpersico@gmail.com" },
  instagram: { handle: "@azafran_persico", url: "https://www.instagram.com/azafran_persico/" },
  // The restaurant's own Google Business Profile link, so "Cómo llegar" opens our listing, not just the street address.
  mapsLink: "https://share.google/m4vY4dTAqu8SILDt8",
  // Searching by name + address makes the embedded map show the restaurant listing instead of a bare address pin.
  mapsEmbed: "https://www.google.com/maps?q=Azafr%C3%A1n+P%C3%A9rsico,+Carrer+de+Girona+127,+08037+Barcelona&z=17&output=embed",
  rating: "4.8", // shown until live Google data is connected
} as const;


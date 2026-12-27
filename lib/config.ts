// Fill in these values before publishing.
// Provisional price per 500 ml bottle.
export const PRICE: number | null = 30000;
export const WHATSAPP_NUMBER = "6289654630320";
// Provisional pickup area. Confirm the meeting point over WhatsApp.
export const PICKUP_LOCATION: string | null = "Sleman";
export const SITE_URL: string | null = "https://arenco.netlify.app";
export const INSTAGRAM_URL = "https://www.instagram.com/arenco.aren/";

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function orderUrl(quantity: number) {
  const message = `Halo Arenco, saya mau pesan ${quantity} botol 500 ml.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Fill in these values before publishing.
export const PRICE: number | null = null;
export const WHATSAPP_NUMBER = "6289654630320";
export const PICKUP_LOCATION: string | null = null;
export const SITE_URL: string | null = null;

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

export const generateWhatsAppLink = (
  productName: string,
  price: number,
  unit: string,
  productSlug: string
): string => {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '233244123456';
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  const productUrl = `${window.location.origin}${window.location.pathname}#product-${productSlug}`;
  const message = `Hello, I'd like to buy:\nProduct: ${productName}\nPrice: GHS ${price} per ${unit}\nLink: ${productUrl}`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
};

export const generateGeneralWhatsAppLink = (): string => {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '233244123456';
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent("Hello, I have a question about Faben Posh fabrics.")}`;
};
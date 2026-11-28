export const generateWhatsAppLink = (
  productName: string,
  price: number,
  unit: string,
  productSlug: string
): string => {
  // Always use PRIMARY number for product inquiries
  const number = import.meta.env.VITE_WHATSAPP_PRIMARY || '233240741400';
  const cleanNumber = number.replace(/\D/g, '');
  
  const productUrl = `${window.location.origin}${window.location.pathname}#product-${productSlug}`;
  const message = `Hello Faben Posh Ventures, I'd like to buy:\n\nProduct: ${productName}\nPrice: GHS ${price} per ${unit}\nLink: ${productUrl}`;
  
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
};

export const generateGeneralWhatsAppLink = (isBackup: boolean = false): string => {
  const number = isBackup 
    ? (import.meta.env.VITE_WHATSAPP_BACKUP || '233240741400')
    : (import.meta.env.VITE_WHATSAPP_PRIMARY || '233594936616');
    
  const cleanNumber = number.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent("Hello Faben Posh Ventures, I have a question about your fabrics.")}`;
};
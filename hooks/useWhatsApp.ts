import { bakeryConfig } from "@/data/config";

export function useWhatsApp() {
  const generateMessage = (productName: string, price: number): string => {
    return `Hello, I want to order ${productName} (${price.toLocaleString()} CFA)`;
  };

  const openWhatsApp = (
    productName: string,
    price: number,
    message?: string,
  ) => {
    const defaultMessage = generateMessage(productName, price);
    const finalMessage = message || defaultMessage;
    const encodedMessage = encodeURIComponent(finalMessage);
    const whatsappNumber = bakeryConfig.whatsapp.replace(/\D/g, "");

    // Open WhatsApp Web or app
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  const openWhatsAppDirect = (customMessage: string) => {
    const encodedMessage = encodeURIComponent(customMessage);
    const whatsappNumber = bakeryConfig.whatsapp.replace(/\D/g, "");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return {
    generateMessage,
    openWhatsApp,
    openWhatsAppDirect,
    whatsappNumber: bakeryConfig.whatsapp,
  };
}

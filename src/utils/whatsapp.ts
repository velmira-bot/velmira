import { Product, Address, CurrencyType } from '../types';

export const VELMIRA_EMAIL = 'velmirafashion00@gmail.com';

// UAE Concierge
export const WHATSAPP_UAE_DISPLAY = '+971 556787854';
export const WHATSAPP_UAE_RAW = '971556787854';

export const OFFICIAL_WHATSAPP_NUMBER = WHATSAPP_UAE_DISPLAY;
export const WHATSAPP_RAW_NUMBER = WHATSAPP_UAE_RAW;

/**
 * Returns the UAE WhatsApp concierge contact.
 */
export function getWhatsAppContact(_countryOrCurrency?: string, _phone?: string): { display: string; raw: string } {
  return { display: WHATSAPP_UAE_DISPLAY, raw: WHATSAPP_UAE_RAW };
}

export interface WhatsAppOrderDetails {
  orderId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress: Address;
  items: Array<{
    name: string;
    brand: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
    priceAED?: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  couponDiscount?: number;
  totalAmount: number;
  currency: CurrencyType;
  paymentMethod?: string;
  notes?: string;
}

export function formatWhatsAppOrderMessage(data: WhatsAppOrderDetails): string {
  const currencySymbol = 'AED ';

  let msg = `👑 *VELMIRA — HAUTE HORLOGERIE ORDER* 👑\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
  if (data.orderId) {
    msg += `🔖 *Order ID:* ${data.orderId}\n`;
  }
  msg += `📅 *Date:* ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}\n`;
  msg += `🇦🇪 *Region:* United Arab Emirates\n\n`;

  msg += `👤 *CUSTOMER DETAILS:*\n`;
  msg += `• *Name:* ${data.customerName}\n`;
  msg += `• *WhatsApp Mobile:* ${data.customerPhone}\n`;
  if (data.customerEmail) {
    msg += `• *Email:* ${data.customerEmail}\n`;
  }
  msg += `\n📍 *DELIVERY ADDRESS:*\n`;
  msg += `${data.shippingAddress.addressLine1}\n`;
  if (data.shippingAddress.addressLine2) {
    msg += `${data.shippingAddress.addressLine2}\n`;
  }
  msg += `${data.shippingAddress.city ? `${data.shippingAddress.city}, ` : ''}${data.shippingAddress.state}\n`;
  if (data.shippingAddress.pincode) {
    msg += `*Makani / Area:* ${data.shippingAddress.pincode}\n`;
  }
  msg += `*Country:* United Arab Emirates\n\n`;

  msg += `⌚ *ORDERED TIMEPIECES:*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;

  data.items.forEach((item, idx) => {
    const itemPrice = item.priceAED || Math.round(item.price / 22.5);
    const itemTotal = itemPrice * item.quantity;
    msg += `${idx + 1}. *${item.name}*\n`;
    msg += `   • Brand: ${item.brand}\n`;
    msg += `   • Model/Size: ${item.size} | Colour: ${item.color}\n`;
    msg += `   • Qty: ${item.quantity} × ${currencySymbol}${itemPrice.toLocaleString('en-US')}\n`;
    msg += `   • Item Total: *${currencySymbol}${itemTotal.toLocaleString('en-US')}*\n\n`;
  });

  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `💰 *ORDER SUMMARY:*\n`;
  msg += `• Subtotal: ${currencySymbol}${data.subtotal.toLocaleString('en-US')}\n`;
  if (data.couponDiscount && data.couponDiscount > 0) {
    msg += `• Voucher Discount: -${currencySymbol}${data.couponDiscount.toLocaleString('en-US')}\n`;
  }
  msg += `• White-Glove Shipping: ${data.deliveryFee === 0 ? 'FREE' : `${currencySymbol}${data.deliveryFee}`}\n`;
  msg += `• *FINAL PAYABLE:* *${currencySymbol}${data.totalAmount.toLocaleString('en-US')}*\n\n`;

  if (data.paymentMethod) {
    msg += `💳 *Preferred Payment:* ${data.paymentMethod.toUpperCase()}\n`;
  }
  if (data.notes) {
    msg += `📝 *Client Note:* ${data.notes}\n`;
  }

  msg += `\n✨ *Velmira Dispatch Team:* Please confirm availability & dispatch tracking for this order!`;

  return msg;
}

export function openWhatsAppOrder(data: WhatsAppOrderDetails): void {
  const message = formatWhatsAppOrderMessage(data);
  const encodedText = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${WHATSAPP_UAE_RAW}?text=${encodedText}`;
  window.open(whatsappUrl, '_blank');
}

export function openDirectProductWhatsApp(product: Product, size: string, color: string, _currency?: CurrencyType): void {
  const price = product.priceAED || Math.round(product.discountedPrice / 22.5);
  const symbol = 'AED ';

  let msg = `👑 *VELMIRA — HAUTE HORLOGERIE INQUIRY / ORDER* 👑\n\n`;
  msg += `Hello Velmira Concierge, I would like to order this timepiece:\n\n`;
  msg += `⌚ *Timepiece:* ${product.name}\n`;
  msg += `🏷️ *Brand:* ${product.brand}\n`;
  msg += `📐 *Size:* ${size || product.sizes[0]}\n`;
  msg += `🎨 *Colour:* ${color || product.colors[0]?.name}\n`;
  msg += `💰 *Price:* ${symbol}${price.toLocaleString('en-US')}\n`;
  msg += `🇦🇪 *Delivery Region:* United Arab Emirates\n\n`;
  msg += `Please send me the ordering details and delivery timeline.`;

  const encodedText = encodeURIComponent(msg);
  window.open(`https://wa.me/${WHATSAPP_UAE_RAW}?text=${encodedText}`, '_blank');
}

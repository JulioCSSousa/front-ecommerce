const WHATSAPP_NUMBER = '5511918369018';

export function getProductPurchaseLink(product) {
  if (product.saleType === 'dropshipping') {
    const message = `Olá! Tenho interesse no produto ${product.name}.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  if (product.saleType !== 'affiliate' || !product.affiliateUrl) {
    return null;
  }

  try {
    const affiliateUrl = new URL(product.affiliateUrl);
    if (affiliateUrl.protocol !== 'https:' && affiliateUrl.protocol !== 'http:') {
      return null;
    }

    return affiliateUrl.toString();
  } catch {
    return null;
  }
}

export function getProductPurchaseLabel(product) {
  if (product.saleType === 'affiliate') {
    return 'Ver oferta';
  }

  if (product.saleType === 'dropshipping') {
    return 'Pedir pelo WhatsApp';
  }

  return 'Link de compra indisponível';
}

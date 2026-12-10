const WHATSAPP_NUMBER = '5511918369018';

export function getProductPurchaseLink(product) {
  if (product.saleType === 'dropshipping') {
    const message = `Olá! Tenho interesse no produto ${product.name}.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  if (product.saleType !== 'affiliate' || !product.affiliateLink) {
    return null;
  }

  try {
    const affiliateLink = new URL(product.affiliateLink);
    if (affiliateLink.protocol !== 'https:' && affiliateLink.protocol !== 'http:') {
      return null;
    }

    return affiliateLink.toString();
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

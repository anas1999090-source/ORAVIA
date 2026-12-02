declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function callFbq(eventType: 'track' | 'trackCustom', eventName: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  if (params) {
    window.fbq(eventType, eventName, params);
  } else {
    window.fbq(eventType, eventName);
  }
}

export function trackViewContent(params: {
  contentName: string;
  contentId?: string;
  value: number;
  currency?: string;
}) {
  callFbq('track', 'ViewContent', {
    content_name: params.contentName,
    content_ids: [params.contentId ?? 'oravia-pack-3in1'],
    content_type: 'product',
    value: params.value,
    currency: params.currency ?? 'MAD',
  });
}

export function trackAddToCart(params: {
  contentName: string;
  contentId?: string;
  value: number;
  quantity?: number;
  currency?: string;
}) {
  callFbq('track', 'AddToCart', {
    content_name: params.contentName,
    content_ids: [params.contentId ?? 'oravia-pack-3in1'],
    content_type: 'product',
    value: params.value,
    num_items: params.quantity ?? 1,
    currency: params.currency ?? 'MAD',
  });
}

export function trackInitiateCheckout(params: {
  contentName: string;
  value: number;
  quantity?: number;
  currency?: string;
}) {
  callFbq('track', 'InitiateCheckout', {
    content_name: params.contentName,
    content_ids: ['oravia-pack-3in1'],
    content_type: 'product',
    value: params.value,
    num_items: params.quantity ?? 1,
    currency: params.currency ?? 'MAD',
  });
}

export function trackPurchase(params: {
  contentName: string;
  value: number;
  quantity: number;
  currency?: string;
}) {
  callFbq('track', 'Purchase', {
    content_name: params.contentName,
    content_ids: ['oravia-pack-3in1'],
    content_type: 'product',
    value: params.value,
    num_items: params.quantity,
    currency: params.currency ?? 'MAD',
  });
}

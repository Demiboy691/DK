const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export const isAwsConfigured = Boolean(API_BASE);

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export async function uploadArtworkToS3(file) {
  if (!API_BASE) {
    return { key: null, localOnly: true };
  }

  const { uploadUrl, key } = await request('/uploads/presign', {
    method: 'POST',
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type || 'application/octet-stream',
      fileSize: file.size,
    }),
  });

  const putRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type || 'application/octet-stream' },
    body: file,
  });

  if (!putRes.ok) {
    throw new Error('Failed to upload artwork to S3');
  }

  return { key, localOnly: false };
}

export async function submitOrderToAws(payload) {
  if (!API_BASE) {
    return {
      orderId: `DK-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Order Received',
      stepIndex: 0,
      localOnly: true,
    };
  }
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchOrderStatus(orderId) {
  if (!API_BASE) {
    return {
      orderId,
      status: 'Printing',
      stepIndex: 4,
      localOnly: true,
    };
  }
  return request(`/orders/${encodeURIComponent(orderId)}`);
}

export async function submitQuoteToAws(payload) {
  if (!API_BASE) {
    return { quoteId: `QT-${Date.now()}`, localOnly: true };
  }
  return request('/quotes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

import crypto from 'node:crypto';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, GetCommand } from '@aws-sdk/lib-dynamodb';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

const s3 = new S3Client({});
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const ses = new SESClient({});

const ALLOWED_EXTENSIONS = new Set(['pdf', 'ai', 'eps', 'psd', 'png', 'jpg', 'jpeg', 'svg']);
const MAX_FILE_BYTES = 50 * 1024 * 1024;

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  },
  body: JSON.stringify(body),
});

const parseBody = (event) => {
  try {
    return event?.body ? JSON.parse(event.body) : {};
  } catch {
    return null;
  }
};

async function sendNotificationEmail({ to, subject, text }) {
  const sender = process.env.SES_SENDER_EMAIL;
  if (!sender || !to) return false;
  try {
    await ses.send(
      new SendEmailCommand({
        Source: sender,
        Destination: { ToAddresses: Array.isArray(to) ? to : [to] },
        Message: {
          Subject: { Data: subject, Charset: 'UTF-8' },
          Body: { Text: { Data: text, Charset: 'UTF-8' } },
        },
      })
    );
    return true;
  } catch (err) {
    console.warn('SES send skipped/failed:', err.message);
    return false;
  }
}

export async function presignUpload(event) {
  const body = parseBody(event);
  if (!body) return json(400, { error: 'Invalid JSON body' });

  const { fileName, contentType = 'application/octet-stream', fileSize = 0 } = body;
  if (!fileName || typeof fileName !== 'string') {
    return json(400, { error: 'fileName is required' });
  }

  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return json(400, { error: `Unsupported file type .${ext}. Allowed: PDF, AI, EPS, PSD, PNG, JPG, SVG` });
  }

  if (Number(fileSize) > MAX_FILE_BYTES) {
    return json(400, { error: 'File exceeds 50MB limit' });
  }

  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
  const key = `artwork/${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${safeName}`;

  const command = new PutObjectCommand({
    Bucket: process.env.ARTWORK_BUCKET,
    Key: key,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 300 });
  return json(200, { uploadUrl, key, bucket: process.env.ARTWORK_BUCKET });
}

export async function createOrder(event) {
  const body = parseBody(event);
  if (!body) return json(400, { error: 'Invalid JSON body' });

  const { items, total, customerEmail, customerName, promoCode } = body;
  if (!Array.isArray(items) || items.length === 0) {
    return json(400, { error: 'Order must contain at least one item' });
  }

  const orderId = `DK-${new Date().getFullYear()}-${crypto.randomInt(1000, 9999)}`;
  const now = new Date().toISOString();

  const order = {
    orderId,
    status: 'Order Received',
    stepIndex: 0,
    items,
    total: Number(total) || 0,
    promoCode: promoCode || null,
    customerName: customerName || 'Guest Customer',
    customerEmail: customerEmail || null,
    createdAt: now,
    updatedAt: now,
  };

  await ddb.send(
    new PutCommand({
      TableName: process.env.ORDERS_TABLE,
      Item: order,
    })
  );

  const summaryLines = items
    .map((item) => `- ${item.quantity}x ${item.name || item.product?.name} (${item.config?.size || ''}, ${item.config?.color || ''})`)
    .join('\n');

  await sendNotificationEmail({
    to: process.env.STUDIO_NOTIFY_EMAIL,
    subject: `New Print Order ${orderId}`,
    text: `Order ${orderId} received.\nCustomer: ${order.customerName} (${order.customerEmail || 'N/A'})\nTotal: NGN ${order.total}\n\nItems:\n${summaryLines}`,
  });

  if (customerEmail) {
    await sendNotificationEmail({
      to: customerEmail,
      subject: `DEE'S KraftPrint Hub — Order ${orderId} Received`,
      text: `Thank you for your order (${orderId}).\n\nItems:\n${summaryLines}\n\nTotal: NGN ${order.total}\nTrack your order anytime using reference: ${orderId}.`,
    });
  }

  return json(201, { orderId, status: order.status, stepIndex: order.stepIndex, createdAt: now });
}

export async function getOrder(event) {
  const orderId = event?.pathParameters?.orderId?.trim();
  if (!orderId) return json(400, { error: 'orderId is required' });

  const result = await ddb.send(
    new GetCommand({
      TableName: process.env.ORDERS_TABLE,
      Key: { orderId },
    })
  );

  if (!result.Item) {
    return json(404, { error: `Order ${orderId} not found` });
  }

  return json(200, result.Item);
}

export async function createQuote(event) {
  const body = parseBody(event);
  if (!body) return json(400, { error: 'Invalid JSON body' });

  const { name, email, phone, category, details } = body;
  if (!name || !email || !details) {
    return json(400, { error: 'name, email, and details are required' });
  }

  const quoteId = `QT-${Date.now()}-${crypto.randomInt(100, 999)}`;
  const now = new Date().toISOString();

  const quote = {
    quoteId,
    name,
    email,
    phone: phone || '',
    category: category || 'General',
    details,
    createdAt: now,
  };

  await ddb.send(
    new PutCommand({
      TableName: process.env.QUOTES_TABLE,
      Item: quote,
    })
  );

  await sendNotificationEmail({
    to: process.env.STUDIO_NOTIFY_EMAIL,
    subject: `New Quote Request ${quoteId} (${quote.category})`,
    text: `Quote ${quoteId}\nFrom: ${name} <${email}>\nPhone: ${phone || 'N/A'}\nCategory: ${quote.category}\n\nDetails:\n${details}`,
  });

  return json(201, { quoteId, createdAt: now });
}

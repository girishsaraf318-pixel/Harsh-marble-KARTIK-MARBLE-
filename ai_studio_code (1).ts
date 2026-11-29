import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  CATALOG_PRODUCTS,
  FREE_DELIVERY_THRESHOLD,
  POLISHING_FINISHES,
  POLISHING_SURFACES,
  STANDARD_FREIGHT_FEE,
  computeBulkDiscount,
  computePolishingPricePerSqFt,
} from './src/data/catalogData.ts';
import type {
  OrderRecord,
  PaymentMethod,
  PolishFinishId,
  QuoteSubmission,
  SurfaceTypeId,
} from './src/types/stone.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const ORDERS_FILE = path.resolve(DATA_DIR, 'orders.json');
const QUOTES_FILE = path.resolve(DATA_DIR, 'quotes.json');

function assertConfinedPath(targetPath: string, baseDir: string): string {
  const resolved = path.resolve(targetPath);
  const resolvedBase = path.resolve(baseDir);
  if (!resolved.startsWith(resolvedBase + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

function readJsonArray<T>(filePath: string): T[] {
  const safePath = assertConfinedPath(filePath, DATA_DIR);
  const raw = fs.readFileSync(safePath, 'utf8');
  const parsed: unknown = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as T[]) : [];
}

function writeJsonArray<T>(filePath: string, data: T[]): void {
  const safePath = assertConfinedPath(filePath, DATA_DIR);
  const tempPath = assertConfinedPath(`${filePath}.tmp`, DATA_DIR);
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, safePath);
}

function ensureStorageReady(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const safeOrdersPath = assertConfinedPath(ORDERS_FILE, DATA_DIR);
  const sampleOrder: OrderRecord = {
    orderId: 'HMM-1042',
    createdAt: '2026-11-26T10:15:00.000Z',
    status: 'Quality Inspection & Crating',
    estimatedDelivery: '2026-11-30',
    paymentMethod: 'TRADE_INVOICE',
    customer: {
      name: 'Arjun Mehta · Mehta Builders',
      phone: '+91 98290 44120',
      email: 'procurement@mehtabuilders.example',
      address: 'Plot 14, Makrana Road Industrial Area, Kishangarh',
      postalCode: '305801',
      preferredDate: '2026-11-30',
      notes: 'Crane offload scheduled for 10:00 AM.',
    },
    items: [
      {
        kind: 'material',
        productId: 'calacatta-gold-slab',
        variantId: 'calacatta-600-polished',
        title: 'Calacatta & Statuario Bookmatched Slab',
        subtitle: '600×600×20mm Mirror Polished',
        unitLabel: 'sq.ft',
        unitPrice: 365,
        quantity: 120,
        lineTotal: 43800,
      },
      {
        kind: 'material',
        productId: 'snow-white-crushed-chips',
        variantId: 'snow-5-12-ton',
        title: 'Snow White Crushed Marble Chips (5–12mm)',
        subtitle: '5–12mm · 1 Metric Ton Tote',
        unitLabel: 'metric ton',
        unitPrice: 3400,
        quantity: 2,
        lineTotal: 6800,
      },
    ],
    subtotal: 50600,
    deliveryFee: 0,
    total: 50600,
  };

  if (!fs.existsSync(safeOrdersPath)) {
    fs.writeFileSync(safeOrdersPath, JSON.stringify([sampleOrder], null, 2), 'utf8');
  } else {
    const existing = readJsonArray<OrderRecord>(ORDERS_FILE);
    if (!existing.some((o) => o.orderId === 'HMM-1042')) {
      existing.unshift(sampleOrder);
      writeJsonArray(ORDERS_FILE, existing);
    }
  }

  const safeQuotesPath = assertConfinedPath(QUOTES_FILE, DATA_DIR);
  if (!fs.existsSync(safeQuotesPath)) {
    fs.writeFileSync(safeQuotesPath, JSON.stringify([], null, 2), 'utf8');
  }
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const VALID_PAYMENT_METHODS = new Set<PaymentMethod>(['COD', 'TRADE_INVOICE', 'SITE_DISPATCH']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;
const ORDER_ID_REGEX = /^(HMM|VRN)-[A-Z0-9]{4,8}$/i;

async function startServer() {
  ensureStorageReady();

  const app = express();
  app.use(express.json({ limit: '200kb' }));

  app.get('/api/catalog', (_req, res) => {
    res.json({
      products: CATALOG_PRODUCTS,
      polishingSurfaces: POLISHING_SURFACES,
      polishingFinishes: POLISHING_FINISHES,
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      standardFreightFee: STANDARD_FREIGHT_FEE,
    });
  });

  app.get('/api/orders/:orderId', (req, res) => {
    const rawId = sanitizeText(req.params.orderId, 20).toUpperCase();
    if (!ORDER_ID_REGEX.test(rawId)) {
      res.status(400).json({ error: 'Order ID must follow format HMM-XXXX (e.g., HMM-1042).' });
      return;
    }

    const orders = readJsonArray<OrderRecord>(ORDERS_FILE);
    const found = orders.find((o) => o.orderId.toUpperCase() === rawId);
    if (!found) {
      res.status(404).json({ error: `No order found matching reference ${rawId}.` });
      return;
    }

    res.json({
      orderId: found.orderId,
      createdAt: found.createdAt,
      status: found.status,
      estimatedDelivery: found.estimatedDelivery,
      paymentMethod: found.paymentMethod,
      customer: {
        name: found.customer.name,
        address: found.customer.address,
        postalCode: found.customer.postalCode,
        preferredDate: found.customer.preferredDate,
      },
      items: found.items,
      subtotal: found.subtotal,
      totalUnits: found.totalUnits,
      discountRate: found.discountRate,
      discountLabel: found.discountLabel,
      discountAmount: found.discountAmount,
      deliveryFee: found.deliveryFee,
      total: found.total,
    });
  });

  app.post('/api/orders', (req, res) => {
    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid order payload.' });
      return;
    }

    const rawCustomer = (body.customer ?? {}) as Record<string, unknown>;
    const name = sanitizeText(rawCustomer.name, 100);
    const phone = sanitizeText(rawCustomer.phone, 30);
    const email = sanitizeText(rawCustomer.email, 120);
    const address = sanitizeText(rawCustomer.address, 220);
    const postalCode = sanitizeText(rawCustomer.postalCode, 20);
    const preferredDate = sanitizeText(rawCustomer.preferredDate, 20);
    const notes = sanitizeText(rawCustomer.notes, 400);
    const paymentMethod = sanitizeText(body.paymentMethod, 30) as PaymentMethod;

    if (name.length < 2) {
      res.status(400).json({ error: 'Please provide a valid recipient or company name.' });
      return;
    }
    if (!PHONE_REGEX.test(phone)) {
      res.status(400).json({ error: 'Please enter a valid contact phone number.' });
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address for order receipt.' });
      return;
    }
    if (address.length < 5 || postalCode.length < 3) {
      res.status(400).json({ error: 'Please provide a complete site delivery address and PIN code.' });
      return;
    }
    if (!VALID_PAYMENT_METHODS.has(paymentMethod)) {
      res.status(400).json({ error: 'Please select a valid payment method.' });
      return;
    }

    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 40) {
      res.status(400).json({ error: 'Your order must contain between 1 and 40 line items.' });
      return;
    }

    const verifiedItems: OrderRecord['items'] = [];
    for (const rawItem of body.items) {
      if (!rawItem || typeof rawItem !== 'object') {
        res.status(400).json({ error: 'Invalid line item format.' });
        return;
      }
      const item = rawItem as Record<string, unknown>;
      const kind = item.kind === 'polishing' ? 'polishing' : 'material';
      const qty = Number(item.quantity);
      if (!Number.isFinite(qty) || qty <= 0 || qty > 50000) {
        res.status(400).json({ error: 'Item quantity must be a positive number.' });
        return;
      }

      if (kind === 'material') {
        const productId = sanitizeText(item.productId, 80);
        const variantId = sanitizeText(item.variantId, 80);
        const product = CATALOG_PRODUCTS.find((p) => p.id === productId);
        const variant = product?.variants.find((v) => v.id === variantId);
        if (!product || !variant) {
          res.status(400).json({ error: `Unrecognized material SKU in order: ${productId}` });
          return;
        }
        const safeQty = Math.max(variant.minQty, Math.round(qty));
        const lineTotal = Math.round(variant.pricePerUnit * safeQty * 100) / 100;
        verifiedItems.push({
          kind: 'material',
          productId: product.id,
          variantId: variant.id,
          title: product.name,
          subtitle: variant.dimensionsOrGrade,
          unitLabel: variant.unitLabel,
          unitPrice: variant.pricePerUnit,
          quantity: safeQty,
          lineTotal,
        });
      } else {
        const meta = (item.metadata ?? {}) as Record<string, unknown>;
        const surfaceType = sanitizeText(meta.surfaceType, 30) as SurfaceTypeId;
        const finishLevel = sanitizeText(meta.finishLevel, 30) as PolishFinishId;
        const surfaceObj = POLISHING_SURFACES.find((s) => s.id === surfaceType);
        const finishObj = POLISHING_FINISHES.find((f) => f.id === finishLevel);
        if (!surfaceObj || !finishObj) {
          res.status(400).json({ error: 'Invalid polishing service specification.' });
          return;
        }
        const safeSqFt = Math.max(100, Math.round(qty));
        const unitPrice = computePolishingPricePerSqFt(surfaceType, finishLevel);
        const lineTotal = Math.round(unitPrice * safeSqFt * 100) / 100;
        verifiedItems.push({
          kind: 'polishing',
          productId: `polish-${surfaceType}`,
          variantId: finishLevel,
          title: `Diamond Polishing · ${surfaceObj.label}`,
          subtitle: `${finishObj.label} (${finishObj.glossUnits})`,
          unitLabel: 'sq.ft',
          unitPrice,
          quantity: safeSqFt,
          lineTotal,
        });
      }
    }

    const subtotal =
      Math.round(verifiedItems.reduce((sum, line) => sum + line.lineTotal, 0) * 100) / 100;
    const totalUnits = verifiedItems.reduce((sum, line) => sum + line.quantity, 0);
    const bulkDiscount = computeBulkDiscount(totalUnits, subtotal);

    const hasPhysicalGoods = verifiedItems.some((line) => line.kind === 'material');
    const deliveryFee =
      !hasPhysicalGoods || bulkDiscount.discountedSubtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : STANDARD_FREIGHT_FEE;
    const total = Math.round((bulkDiscount.discountedSubtotal + deliveryFee) * 100) / 100;

    const orders = readJsonArray<OrderRecord>(ORDERS_FILE);
    const nextNumber = 1043 + orders.length;
    const orderId = `HMM-${nextNumber}`;

    const dispatchDate = new Date(Date.now() + 2 * 86400 * 1000).toISOString().slice(0, 10);

    const newOrder: OrderRecord = {
      orderId,
      createdAt: new Date().toISOString(),
      status: 'Order Received',
      estimatedDelivery: preferredDate || dispatchDate,
      paymentMethod,
      customer: {
        name,
        phone,
        email,
        address,
        postalCode,
        preferredDate: preferredDate || dispatchDate,
        notes: notes || undefined,
      },
      items: verifiedItems,
      subtotal,
      totalUnits: bulkDiscount.totalUnits,
      discountRate: bulkDiscount.discountRate,
      discountLabel: bulkDiscount.discountLabel ?? undefined,
      discountAmount: bulkDiscount.discountAmount,
      deliveryFee,
      total,
    };

    orders.push(newOrder);
    writeJsonArray(ORDERS_FILE, orders);

    res.status(201).json(newOrder);
  });

  app.post('/api/quotes', (req, res) => {
    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid quote request.' });
      return;
    }

    const name = sanitizeText(body.name, 100);
    const phone = sanitizeText(body.phone, 30);
    const email = sanitizeText(body.email, 120);
    const city = sanitizeText(body.city, 80);
    const surfaceType = sanitizeText(body.surfaceType, 30) as SurfaceTypeId;
    const finishLevel = sanitizeText(body.finishLevel, 30) as PolishFinishId;
    const areaSqFt = Number(body.areaSqFt);
    const notes = sanitizeText(body.notes, 400);

    if (name.length < 2 || !PHONE_REGEX.test(phone) || !EMAIL_REGEX.test(email) || city.length < 2) {
      res.status(400).json({ error: 'Please complete your name, phone, email, and project city.' });
      return;
    }

    const surfaceObj = POLISHING_SURFACES.find((s) => s.id === surfaceType);
    const finishObj = POLISHING_FINISHES.find((f) => f.id === finishLevel);
    if (!surfaceObj || !finishObj || !Number.isFinite(areaSqFt) || areaSqFt < 50 || areaSqFt > 100000) {
      res.status(400).json({ error: 'Please enter a valid surface area between 50 and 100,000 sq.ft.' });
      return;
    }

    const rate = computePolishingPricePerSqFt(surfaceType, finishLevel);
    const estimatedTotal = Math.round(rate * Math.round(areaSqFt) * 100) / 100;

    const quotes = readJsonArray<QuoteSubmission>(QUOTES_FILE);
    const quoteId = `QT-${3201 + quotes.length}`;
    const record: QuoteSubmission = {
      quoteId,
      createdAt: new Date().toISOString(),
      name,
      phone,
      email,
      city,
      surfaceType,
      finishLevel,
      areaSqFt: Math.round(areaSqFt),
      estimatedTotal,
      notes: notes || undefined,
    };

    quotes.push(record);
    writeJsonArray(QUOTES_FILE, quotes);

    res.status(201).json(record);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Harsh Marble & Minerals server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
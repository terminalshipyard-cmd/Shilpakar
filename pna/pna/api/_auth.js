import crypto from 'node:crypto';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://www.capna.com.np',
  'https://capna.com.np',
];

export function applyApiSecurityHeaders(res) {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
}

const rateBuckets = new Map();

export function checkRateLimit(req, res, { keyPrefix = 'api', max = 10, windowMs = 60_000 } = {}) {
  const ip = getClientIp(req) || 'unknown';
  const key = `${keyPrefix}:${ip}`;
  const now = Date.now();

  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    if (rateBuckets.size > 1000) {
      for (const [k, v] of rateBuckets) {
        if (now > v.resetAt) rateBuckets.delete(k);
      }
    }
    return true;
  }

  entry.count += 1;
  if (entry.count > max) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    res.setHeader('Retry-After', String(Math.max(1, retryAfter)));
    res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
    return false;
  }

  return true;
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getAllowedOrigins() {
  const origins = [...DEFAULT_ALLOWED_ORIGINS];
  if (process.env.SITE_URL) {
    origins.push(process.env.SITE_URL.replace(/\/+$/, ''));
  }
  if (process.env.VERCEL_URL) {
    origins.push(`https://${process.env.VERCEL_URL}`);
  }
  return origins;
}

export function isAllowedBrowserOrigin(req) {
  const origin = req.headers.origin;
  const referer = req.headers.referer;
  const allowed = getAllowedOrigins();

  if (origin) {
    return allowed.some((a) => origin === a);
  }
  if (referer) {
    return allowed.some((a) => referer.startsWith(`${a}/`) || referer === a);
  }
  return false;
}

export function getClientIp(req) {
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || '';
}

export function isIpAllowed(req) {
  const raw = process.env.ADMIN_ALLOWED_IPS;
  if (!raw || !raw.trim()) return true;
  const allowlist = raw
    .split(',')
    .map((ip) => ip.trim())
    .filter(Boolean);
  if (allowlist.length === 0) return true;
  const clientIp = getClientIp(req);
  return allowlist.includes(clientIp);
}

function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminRequest(req, res) {
  applyApiSecurityHeaders(res);

  if (!isIpAllowed(req)) {
    res.status(403).json({ error: 'Forbidden' });
    return false;
  }

  // If request comes from a browser (has Origin/Referer), enforce allowed origin
  if ((req.headers.origin || req.headers.referer) && !isAllowedBrowserOrigin(req)) {
    res.status(403).json({ error: 'Forbidden origin' });
    return false;
  }

  const adminSecret = process.env.NEWSLETTER_ADMIN_SECRET;
  if (!adminSecret || adminSecret.length < 12) {
    res.status(503).json({ error: 'Admin authentication is not configured.' });
    return false;
  }

  const headerSecret = req.headers['x-admin-secret'];
  const authHeader = req.headers.authorization;
  const bearerSecret =
    typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

  const provided = typeof headerSecret === 'string' ? headerSecret : bearerSecret;

  if (!provided || !timingSafeEqualStr(provided, adminSecret)) {
    res.status(401).json({ error: 'Unauthorized' });
    return false;
  }

  return true;
}

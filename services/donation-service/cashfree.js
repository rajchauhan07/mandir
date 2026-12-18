import { randomUUID } from 'node:crypto'

export class CashfreeApiError extends Error {
  constructor(status, message = 'Cashfree request failed.') {
    super(message)
    this.name = 'CashfreeApiError'
    this.status = status
  }
}

export function getCashfreeConfig(env = process.env) {
  const mode = (env.CASHFREE_ENVIRONMENT || 'sandbox').toLowerCase()
  if (!['sandbox', 'production'].includes(mode)) {
    throw new Error('CASHFREE_ENVIRONMENT must be sandbox or production.')
  }
  const publicAppUrl = (env.PUBLIC_APP_URL || 'http://localhost:5173').replace(/\/+$/, '')
  const returnUrl = `${publicAppUrl}/donation?order_id={order_id}`
  const allowedOrigins = (env.DONATION_ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
  let returnUrlValid = false
  try {
    const parsedUrl = new URL(returnUrl.replace('{order_id}', 'dn_test'))
    const allowed = allowedOrigins.some((origin) => new URL(origin).origin === parsedUrl.origin)
    returnUrlValid = allowed && (mode === 'production'
      ? parsedUrl.protocol === 'https:'
      : ['http:', 'https:'].includes(parsedUrl.protocol))
  } catch {
    returnUrlValid = false
  }
  return {
    mode,
    apiVersion: env.CASHFREE_API_VERSION || '2026-01-01',
    baseUrl: mode === 'production' ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg',
    appId: env.CASHFREE_APP_ID || '',
    secretKey: env.CASHFREE_SECRET_KEY || '',
    returnUrl,
    paymentsEnabled: Boolean(env.CASHFREE_APP_ID && env.CASHFREE_SECRET_KEY && returnUrlValid),
    allowedOrigins,
  }
}

function donationSummary(selections) {
  return selections.map(({ option, amountPaise }) => `${option.code}:${(amountPaise / 100).toFixed(2)}`).join(', ')
}

export function buildCashfreeOrderRequest(donation, config) {
  const orderId = `dn_${randomUUID().replace(/-/g, '')}`
  return {
    orderId,
    payload: {
      order_id: orderId,
      order_amount: donation.totalAmount,
      order_currency: 'INR',
      customer_details: {
        customer_id: `donor_${randomUUID().replace(/-/g, '')}`,
        customer_name: donation.donor.name,
        customer_email: donation.donor.email,
        customer_phone: donation.donor.phone,
      },
      order_meta: {
        return_url: config.returnUrl,
      },
      order_note: `Padmavatipuri Dham donation: ${donationSummary(donation.selections)}`,
      ...(donation.donor.address ? { order_tags: { donor_address: donation.donor.address } } : {}),
    },
  }
}

async function cashfreeRequest(url, options, fetchImpl) {
  let response
  try {
    response = await fetchImpl(url, { ...options, signal: AbortSignal.timeout(10000) })
  } catch (error) {
    throw new CashfreeApiError(502, error?.name === 'TimeoutError' ? 'Cashfree request timed out.' : 'Could not connect to Cashfree.')
  }
  if (!response.ok) throw new CashfreeApiError(response.status)
  try {
    return await response.json()
  } catch {
    throw new CashfreeApiError(502, 'Cashfree returned an invalid response.')
  }
}

function cashfreeHeaders(config) {
  return {
    'content-type': 'application/json',
    accept: 'application/json',
    'x-client-id': config.appId,
    'x-client-secret': config.secretKey,
    'x-api-version': config.apiVersion,
    'x-request-id': randomUUID(),
    'x-idempotency-key': randomUUID(),
  }
}

export async function createCashfreeOrder(donation, config, fetchImpl = fetch) {
  const { orderId, payload } = buildCashfreeOrderRequest(donation, config)
  const result = await cashfreeRequest(`${config.baseUrl}/orders`, {
    method: 'POST',
    headers: cashfreeHeaders(config),
    body: JSON.stringify(payload),
  }, fetchImpl)
  if (result.order_id !== orderId
    || result.order_amount !== donation.totalAmount
    || result.order_currency !== 'INR'
    || typeof result.payment_session_id !== 'string'
    || !result.payment_session_id) {
    throw new CashfreeApiError(502, 'Cashfree returned an incomplete order response.')
  }
  return {
    orderId,
    paymentSessionId: result.payment_session_id,
    amount: donation.totalAmount,
  }
}

export async function fetchCashfreeOrder(orderId, config, fetchImpl = fetch) {
  const result = await cashfreeRequest(`${config.baseUrl}/orders/${encodeURIComponent(orderId)}`, {
    method: 'GET',
    headers: cashfreeHeaders(config),
  }, fetchImpl)
  if (result.order_id !== orderId
    || typeof result.order_status !== 'string'
    || typeof result.order_amount !== 'number'
    || result.order_currency !== 'INR') {
    throw new CashfreeApiError(502, 'Cashfree returned an incomplete order status.')
  }
  return {
    orderId,
    status: result.order_status,
    amount: result.order_amount,
    currency: result.order_currency,
  }
}

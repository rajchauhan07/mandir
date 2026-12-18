import assert from 'node:assert/strict'
import { once } from 'node:events'
import test from 'node:test'
import { createApp } from './index.js'
import { DonationValidationError, validateDonationRequest } from './catalog.js'

const validDonation = {
  name: 'Test Donor',
  email: 'donor@example.com',
  phone: '9876543210',
  selectedOptions: [
    { id: 'aarti' },
    { id: 'community-building', amount: '125.50' },
  ],
}

async function withServer(app, run) {
  const server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  try {
    await run(`http://127.0.0.1:${address.port}`)
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
  }
}

test('validates server-owned fixed amounts and flexible amount bounds', () => {
  assert.throws(() => validateDonationRequest({
    ...validDonation,
    selectedOptions: [{ id: 'aarti', amount: 1 }],
  }), DonationValidationError)
  assert.throws(() => validateDonationRequest({
    ...validDonation,
    selectedOptions: [{ id: 'community-building', amount: '0.99' }],
  }), DonationValidationError)

  const donation = validateDonationRequest(validDonation)
  assert.equal(donation.totalAmount, 225.5)
})

test('exposes options and leaves payments disabled without private credentials', async () => {
  const app = createApp({ env: {} })
  await withServer(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/options`)
    const result = await response.json()
    assert.equal(response.status, 200)
    assert.equal(result.options.length, 20)
    assert.equal(result.paymentsEnabled, false)

    const orderResponse = await fetch(`${baseUrl}/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(validDonation),
    })
    assert.equal(orderResponse.status, 503)
  })
})

test('creates an order from validated amounts and returns only verified status fields', async () => {
  const cashfreeCalls = []
  const env = {
    CASHFREE_ENVIRONMENT: 'sandbox',
    CASHFREE_APP_ID: 'test-app-id',
    CASHFREE_SECRET_KEY: 'test-secret',
    PUBLIC_APP_URL: 'http://localhost:5173',
    DONATION_ALLOWED_ORIGINS: 'http://localhost:5173',
  }
  const fetchImpl = async (url, options) => {
    cashfreeCalls.push({ url, options })
    if (options.method === 'POST') {
      const requestBody = JSON.parse(options.body)
      return new Response(JSON.stringify({
        order_id: requestBody.order_id,
        order_amount: requestBody.order_amount,
        order_currency: requestBody.order_currency,
        payment_session_id: 'sandbox-session',
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    return new Response(JSON.stringify({
      order_id: url.split('/').pop(),
      order_status: 'PAID',
      order_amount: 225.5,
      order_currency: 'INR',
      customer_details: { customer_email: 'must-not-be-exposed@example.com' },
    }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  const app = createApp({ env, fetchImpl })

  await withServer(app, async (baseUrl) => {
    const createdResponse = await fetch(`${baseUrl}/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'http://localhost:5173' },
      body: JSON.stringify(validDonation),
    })
    const createdOrder = await createdResponse.json()
    assert.equal(createdResponse.status, 201)
    assert.equal(cashfreeCalls[0].options.headers['x-client-secret'], 'test-secret')
    assert.equal(JSON.parse(cashfreeCalls[0].options.body).order_amount, 225.5)

    const statusResponse = await fetch(`${baseUrl}/orders/${createdOrder.orderId}`)
    const status = await statusResponse.json()
    assert.equal(statusResponse.status, 200)
    assert.deepEqual(status, {
      orderId: createdOrder.orderId,
      status: 'PAID',
      amount: 225.5,
      currency: 'INR',
    })
  })
})

test('rejects fixed-amount tampering before contacting Cashfree', async () => {
  let cashfreeCalled = false
  const app = createApp({
    env: {
      CASHFREE_APP_ID: 'test-app-id',
      CASHFREE_SECRET_KEY: 'test-secret',
      PUBLIC_APP_URL: 'http://localhost:5173',
      DONATION_ALLOWED_ORIGINS: 'http://localhost:5173',
    },
    fetchImpl: async () => {
      cashfreeCalled = true
      throw new Error('Cashfree must not be called for invalid amounts')
    },
  })

  await withServer(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'http://localhost:5173' },
      body: JSON.stringify({ ...validDonation, selectedOptions: [{ id: 'aarti', amount: 1 }] }),
    })
    assert.equal(response.status, 400)
    assert.equal(cashfreeCalled, false)
  })
})

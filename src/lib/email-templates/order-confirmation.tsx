import * as React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Item {
  description?: string
  quantity?: number
  amount?: number
}

interface Props {
  orderNumber?: string
  customerName?: string
  items?: Item[]
  subtotal?: number
  shipping?: number
  discount?: number
  tax?: number
  total?: number
  currency?: string
  address?: {
    line1?: string
    line2?: string
    city?: string
    state?: string
    postal_code?: string
    country?: string
  }
}

const money = (cents?: number, currency = 'usd') =>
  typeof cents === 'number'
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(
        cents / 100,
      )
    : '—'

const Email = ({
  orderNumber,
  customerName,
  items = [],
  subtotal,
  shipping,
  discount,
  tax,
  total,
  currency = 'usd',
  address,
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`Your AIRONÉ order ${orderNumber ?? ''} is confirmed`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>AIRONÉ</Text>
        <Heading style={h1}>Thank you{customerName ? `, ${customerName}` : ''}.</Heading>
        <Text style={text}>
          Your order is confirmed. We&rsquo;ll email you again the moment it ships.
        </Text>
        <Text style={label}>Order number</Text>
        <Text style={strong}>{orderNumber ?? '—'}</Text>

        <Hr style={hr} />

        <Section>
          {items.map((item, i) => (
            <Text key={i} style={text}>
              {item.quantity ?? 1} × {item.description ?? 'Item'} — {money(item.amount, currency)}
            </Text>
          ))}
          {typeof subtotal === 'number' && (
            <Text style={text}>Subtotal: {money(subtotal, currency)}</Text>
          )}
          {typeof discount === 'number' && discount > 0 && (
            <Text style={text}>Discount: −{money(discount, currency)}</Text>
          )}
          {typeof shipping === 'number' && (
            <Text style={text}>Shipping: {money(shipping, currency)}</Text>
          )}
          {typeof tax === 'number' && tax > 0 && <Text style={text}>Tax: {money(tax, currency)}</Text>}
          <Text style={totalStyle}>Total: {money(total, currency)}</Text>
        </Section>

        {address?.line1 && (
          <>
            <Hr style={hr} />
            <Text style={label}>Shipping to</Text>
            <Text style={text}>
              {address.line1}
              {address.line2 ? `, ${address.line2}` : ''}
              <br />
              {[address.city, address.state, address.postal_code].filter(Boolean).join(', ')}
              <br />
              {address.country ?? ''}
            </Text>
          </>
        )}

        <Hr style={hr} />
        <Text style={muted}>
          Questions? Reply to this email or write to info@aironecollection.com.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `Your AIRONÉ order ${data['orderNumber'] ?? ''} is confirmed`,
  displayName: 'Order confirmation (customer)',
  previewData: {
    orderNumber: 'AIR-1042',
    customerName: 'Jane',
    items: [{ description: 'Aironé Studio', quantity: 1, amount: 12900 }],
    subtotal: 12900,
    shipping: 995,
    total: 13895,
    currency: 'usd',
    address: {
      line1: '1 Market St',
      city: 'Chicago',
      state: 'IL',
      postal_code: '60601',
      country: 'US',
    },
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '32px 28px', maxWidth: '600px' }
const eyebrow = { fontSize: '10px', letterSpacing: '0.32em', color: '#8a7a55', margin: '0 0 14px' }
const h1 = { fontSize: '26px', margin: '0 0 12px', color: '#111111' }
const text = { fontSize: '14px', color: '#222222', margin: '0 0 6px', lineHeight: 1.6 }
const strong = { fontSize: '16px', color: '#111111', margin: '0 0 4px', fontWeight: 600 }
const label = { fontSize: '10px', letterSpacing: '0.18em', color: '#8a8a8a', margin: '14px 0 4px' }
const muted = { fontSize: '12px', color: '#8a8a8a', lineHeight: 1.6 }
const totalStyle = { fontSize: '16px', color: '#111111', margin: '12px 0 0', fontWeight: 600 }
const hr = { borderColor: '#eeeeee', margin: '22px 0' }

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
  email?: string
  phone?: string
  items?: Item[]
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
  email,
  phone,
  items = [],
  total,
  currency = 'usd',
  address,
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`New order ${orderNumber ?? ''} — ${money(total, currency)}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>AIRONÉ · NEW ORDER</Text>
        <Heading style={h1}>{orderNumber ?? 'New order'}</Heading>
        <Text style={text}>
          {customerName ?? 'Customer'}
          {email ? ` · ${email}` : ''}
          {phone ? ` · ${phone}` : ''}
        </Text>

        <Hr style={hr} />

        <Section>
          {items.length === 0 ? (
            <Text style={text}>No line items captured.</Text>
          ) : (
            items.map((item, i) => (
              <Text key={i} style={text}>
                {item.quantity ?? 1} × {item.description ?? 'Item'} — {money(item.amount, currency)}
              </Text>
            ))
          )}
          <Text style={totalStyle}>Total: {money(total, currency)}</Text>
        </Section>

        <Hr style={hr} />

        <Text style={label}>Ship to</Text>
        <Text style={text}>
          {address?.line1 ?? '—'}
          {address?.line2 ? `, ${address.line2}` : ''}
          <br />
          {[address?.city, address?.state, address?.postal_code].filter(Boolean).join(', ')}
          <br />
          {address?.country ?? ''}
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `New order ${data['orderNumber'] ?? ''} — ${money(data['total'], data['currency'] ?? 'usd')}`,
  displayName: 'New order (internal)',
  previewData: {
    orderNumber: 'AIR-1042',
    customerName: 'Jane Doe',
    email: 'jane@example.com',
    items: [{ description: 'Aironé Studio', quantity: 1, amount: 12900 }],
    total: 13895,
    currency: 'usd',
    address: { line1: '1 Market St', city: 'Chicago', state: 'IL', postal_code: '60601', country: 'US' },
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '28px', maxWidth: '600px' }
const eyebrow = { fontSize: '10px', letterSpacing: '0.22em', color: '#8a7a55' }
const h1 = { fontSize: '24px', margin: '4px 0 10px', color: '#111111' }
const text = { fontSize: '14px', color: '#222222', margin: '0 0 6px', lineHeight: 1.6 }
const label = { fontSize: '10px', letterSpacing: '0.18em', color: '#8a8a8a', margin: '0 0 6px' }
const totalStyle = { fontSize: '16px', color: '#111111', margin: '12px 0 0', fontWeight: 600 }
const hr = { borderColor: '#eeeeee', margin: '20px 0' }

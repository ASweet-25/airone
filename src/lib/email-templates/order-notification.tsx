import * as React from 'react'
import { Heading, Hr, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { EmailLayout, money, styles } from './theme'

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
  <EmailLayout
    preview={`New order ${orderNumber ?? ''} — ${money(total, currency)}`}
    eyebrow="Internal · New Order"
    footerNote="Internal notification — manage this order in the Aironé admin dashboard."
  >
    <Heading style={styles.h1}>{orderNumber ?? 'New order'}</Heading>
    <Text style={styles.text}>
      {customerName ?? 'Customer'}
      {email ? ` · ${email}` : ''}
      {phone ? ` · ${phone}` : ''}
    </Text>

    <Hr style={styles.hr} />

    <Section>
      <Text style={styles.label}>Items</Text>
      {items.length === 0 ? (
        <Text style={styles.lineItem}>No line items captured.</Text>
      ) : (
        items.map((item, i) => (
          <Text key={i} style={styles.lineItem}>
            {item.quantity ?? 1} × {item.description ?? 'Item'} — {money(item.amount, currency)}
          </Text>
        ))
      )}
      <Text style={styles.total}>Total {money(total, currency)}</Text>
    </Section>

    <Hr style={styles.hr} />

    <Text style={styles.label}>Ship to</Text>
    <Text style={styles.meta}>
      {address?.line1 ?? '—'}
      {address?.line2 ? `, ${address.line2}` : ''}
      <br />
      {[address?.city, address?.state, address?.postal_code].filter(Boolean).join(', ')}
      <br />
      {address?.country ?? ''}
    </Text>
  </EmailLayout>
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
    address: {
      line1: '1 Market St',
      city: 'Chicago',
      state: 'IL',
      postal_code: '60601',
      country: 'US',
    },
  },
} satisfies TemplateEntry

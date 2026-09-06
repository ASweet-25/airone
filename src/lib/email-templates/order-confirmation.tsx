import * as React from 'react'
import { Heading, Hr, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { EmailLayout, money, styles } from './theme'

interface Item {
  description?: string
  quantity?: number
  amount?: number
}

/** Sold-out systems that customers may still buy as a pre-order. */
const PRE_ORDER_NAMES = ['aironé essential', 'airone essential', 'aironé home', 'airone home']

const isPreOrder = (description?: string) =>
  !!description && PRE_ORDER_NAMES.some((n) => description.toLowerCase().includes(n))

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
  <EmailLayout
    preview={`Your Aironé order ${orderNumber ?? ''} is confirmed`}
    eyebrow="Order Confirmed"
  >
    <Heading style={styles.h1}>Thank you{customerName ? `, ${customerName}` : ''}.</Heading>
    <Text style={styles.text}>
      Your order is confirmed and being prepared for shipment. We&rsquo;ll write again the moment it
      leaves us.
    </Text>

    <Text style={styles.label}>Order number</Text>
    <Text style={styles.strong}>{orderNumber ?? '—'}</Text>

    <Hr style={styles.hr} />

    <Section>
      <Text style={styles.label}>Your order</Text>
      {items.map((item, i) => (
        <Text key={i} style={styles.lineItem}>
          {item.quantity ?? 1} × {item.description ?? 'Item'} — {money(item.amount, currency)}
          {isPreOrder(item.description) ? ' (pre-order)' : ''}
        </Text>
      ))}
      <Hr style={styles.hairline} />
      {typeof subtotal === 'number' && (
        <Text style={styles.meta}>Subtotal — {money(subtotal, currency)}</Text>
      )}
      {typeof discount === 'number' && discount > 0 && (
        <Text style={styles.meta}>Discount — −{money(discount, currency)}</Text>
      )}
      {typeof shipping === 'number' && (
        <Text style={styles.meta}>Shipping — {money(shipping, currency)}</Text>
      )}
      {typeof tax === 'number' && tax > 0 && (
        <Text style={styles.meta}>Tax — {money(tax, currency)}</Text>
      )}
      <Text style={styles.total}>Total {money(total, currency)}</Text>
    </Section>

    {items.some((item) => isPreOrder(item.description)) && (
      <>
        <Hr style={styles.hr} />
        <Text style={styles.label}>Pre-order</Text>
        <Text style={styles.meta}>
          One or more items in this order are currently sold out and reserved for you as a
          pre-order. They are paid in full today and ship as soon as stock arrives.
        </Text>
      </>
    )}

    {address?.line1 && (
      <>
        <Hr style={styles.hr} />
        <Text style={styles.label}>Shipping to</Text>
        <Text style={styles.meta}>
          {address.line1}
          {address.line2 ? `, ${address.line2}` : ''}
          <br />
          {[address.city, address.state, address.postal_code].filter(Boolean).join(', ')}
          <br />
          {address.country ?? ''}
        </Text>
      </>
    )}
  </EmailLayout>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `Your Aironé order ${data['orderNumber'] ?? ''} is confirmed`,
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

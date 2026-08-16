import * as React from 'react'
import { Button, Heading, Hr, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { EmailLayout, styles } from './theme'

interface Props {
  orderNumber?: string
  customerName?: string
  carrier?: string
  trackingNumber?: string
  trackingUrl?: string
}

const Email = ({ orderNumber, customerName, carrier, trackingNumber, trackingUrl }: Props) => (
  <EmailLayout preview={`Your Aironé order ${orderNumber ?? ''} has shipped`} eyebrow="On Its Way">
    <Heading style={styles.h1}>
      It&rsquo;s on the way{customerName ? `, ${customerName}` : ''}.
    </Heading>
    <Text style={styles.text}>
      Order {orderNumber ?? ''} has left the studio{carrier ? ` with ${carrier}` : ''}. Give it a
      moment to appear with the carrier.
    </Text>

    {trackingNumber && (
      <>
        <Text style={styles.label}>Tracking number</Text>
        <Text style={styles.strong}>{trackingNumber}</Text>
      </>
    )}

    {trackingUrl && (
      <>
        <Hr style={styles.hr} />
        <Button style={styles.button} href={trackingUrl}>
          Track Shipment
        </Button>
      </>
    )}

    <Hr style={styles.hr} />
    <Text style={styles.meta}>
      When it arrives: unbox, fill the tank with your Aironé fragrance, and let the room settle.
    </Text>
  </EmailLayout>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `Your Aironé order ${data['orderNumber'] ?? ''} has shipped`,
  displayName: 'Shipping notification (customer)',
  previewData: {
    orderNumber: 'AIR-1042',
    customerName: 'Jane',
    carrier: 'UPS',
    trackingNumber: '1Z999AA10123456784',
    trackingUrl: 'https://www.ups.com/track',
  },
} satisfies TemplateEntry

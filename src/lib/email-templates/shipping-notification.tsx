import * as React from 'react'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  orderNumber?: string
  customerName?: string
  carrier?: string
  trackingNumber?: string
  trackingUrl?: string
}

const Email = ({ orderNumber, customerName, carrier, trackingNumber, trackingUrl }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`Your AIRONÉ order ${orderNumber ?? ''} has shipped`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>AIRONÉ</Text>
        <Heading style={h1}>It&rsquo;s on the way{customerName ? `, ${customerName}` : ''}.</Heading>
        <Text style={text}>
          Order {orderNumber ?? ''} has left our studio
          {carrier ? ` with ${carrier}` : ''}.
        </Text>
        {trackingNumber && (
          <>
            <Text style={label}>Tracking number</Text>
            <Text style={strong}>{trackingNumber}</Text>
          </>
        )}
        {trackingUrl && (
          <Button style={button} href={trackingUrl}>
            Track your shipment
          </Button>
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
    `Your AIRONÉ order ${data['orderNumber'] ?? ''} has shipped`,
  displayName: 'Shipping notification (customer)',
  previewData: {
    orderNumber: 'AIR-1042',
    customerName: 'Jane',
    carrier: 'UPS',
    trackingNumber: '1Z999AA10123456784',
    trackingUrl: 'https://www.ups.com/track',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '32px 28px', maxWidth: '600px' }
const eyebrow = { fontSize: '10px', letterSpacing: '0.32em', color: '#8a7a55', margin: '0 0 14px' }
const h1 = { fontSize: '26px', margin: '0 0 12px', color: '#111111' }
const text = { fontSize: '14px', color: '#222222', margin: '0 0 6px', lineHeight: 1.6 }
const strong = { fontSize: '16px', color: '#111111', margin: '0 0 14px', fontWeight: 600 }
const label = { fontSize: '10px', letterSpacing: '0.18em', color: '#8a8a8a', margin: '14px 0 4px' }
const muted = { fontSize: '12px', color: '#8a8a8a', lineHeight: 1.6 }
const button = {
  backgroundColor: '#111111',
  color: '#ffffff',
  fontSize: '12px',
  letterSpacing: '0.18em',
  padding: '14px 24px',
  textDecoration: 'none',
  display: 'inline-block',
}
const hr = { borderColor: '#eeeeee', margin: '24px 0' }

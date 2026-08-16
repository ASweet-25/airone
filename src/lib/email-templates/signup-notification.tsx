import * as React from 'react'
import { Body, Container, Head, Heading, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  email?: string
  source?: string
}

const Email = ({ email, source }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`New Aironé List signup: ${email ?? ''}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>AIRONÉ · LIST SIGNUP</Text>
        <Heading style={h1}>New subscriber</Heading>
        <Text style={text}>{email ?? 'unknown address'}</Text>
        <Text style={muted}>Source: {source ?? 'site'}</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) => `New Aironé List signup: ${data['email'] ?? ''}`,
  displayName: 'List signup (internal)',
  previewData: { email: 'jane@example.com', source: 'newsletter popup' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '28px', maxWidth: '560px' }
const eyebrow = { fontSize: '10px', letterSpacing: '0.22em', color: '#8a7a55' }
const h1 = { fontSize: '22px', margin: '4px 0 12px', color: '#111111' }
const text = { fontSize: '15px', color: '#222222', margin: '0 0 8px' }
const muted = { fontSize: '12px', color: '#8a8a8a' }

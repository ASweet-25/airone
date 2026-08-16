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
  email?: string
  siteUrl?: string
}

const Email = ({ siteUrl = 'https://aironecollection.com' }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Welcome to AIRONÉ — music for the air.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>AIRONÉ</Text>
        <Heading style={h1}>Welcome to the air.</Heading>
        <Text style={text}>
          You&rsquo;re on the list. Expect new fragrance releases, system drops, and quiet notes on
          scenting your space — nothing more.
        </Text>
        <Button style={button} href={siteUrl}>
          Explore the collection
        </Button>
        <Hr style={hr} />
        <Text style={muted}>
          Not sure where to begin? Take the scent quiz at {siteUrl}/scent-quiz.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: 'Welcome to AIRONÉ',
  displayName: 'Welcome (customer)',
  previewData: { email: 'jane@example.com' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '32px 28px', maxWidth: '600px' }
const eyebrow = { fontSize: '10px', letterSpacing: '0.32em', color: '#8a7a55', margin: '0 0 14px' }
const h1 = { fontSize: '28px', margin: '0 0 12px', color: '#111111' }
const text = { fontSize: '14px', color: '#222222', margin: '0 0 18px', lineHeight: 1.7 }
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
const hr = { borderColor: '#eeeeee', margin: '26px 0' }

import * as React from 'react'
import { Body, Container, Head, Hr, Html, Preview, Section, Text } from '@react-email/components'

/**
 * Shared AIRONÉ email chrome — mirrors the site's design language:
 * noir masthead, champagne-gold rules and eyebrows, Cormorant Garamond
 * display serif over Inter body copy, wide tracking.
 */
export const brand = {
  ink: '#14110d',
  noir: '#0c0a07',
  ivory: '#fafafa',
  smoke: '#6b6258',
  ash: '#ddd3c2',
  champagne: '#b8935a',
  champagneLight: '#e8d2a4',
  champagneDeep: '#8a6a3a',
}

const display = '"Cormorant Garamond", Georgia, "Times New Roman", serif'
const sans = 'Inter, Helvetica, Arial, sans-serif'

export const styles = {
  main: { backgroundColor: '#ffffff', fontFamily: sans, margin: 0, padding: '0' },
  outer: { padding: '32px 0', maxWidth: '600px', width: '100%' },
  masthead: {
    backgroundColor: brand.noir,
    padding: '34px 32px 30px',
    textAlign: 'center' as const,
  },
  wordmark: {
    fontFamily: display,
    fontSize: '30px',
    letterSpacing: '0.42em',
    color: brand.champagneLight,
    margin: '0 0 6px',
    textTransform: 'uppercase' as const,
  },
  mastheadTag: {
    fontFamily: sans,
    fontSize: '9px',
    letterSpacing: '0.34em',
    color: brand.smoke,
    textTransform: 'uppercase' as const,
    margin: 0,
  },
  goldRule: {
    borderTop: `2px solid ${brand.champagne}`,
    borderBottom: 'none',
    borderLeft: 'none',
    borderRight: 'none',
    margin: 0,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '36px 32px 32px',
    border: `1px solid ${brand.ash}`,
    borderTop: 'none',
  },
  eyebrow: {
    fontFamily: sans,
    fontSize: '9px',
    letterSpacing: '0.34em',
    color: brand.champagneDeep,
    textTransform: 'uppercase' as const,
    margin: '0 0 14px',
  },
  h1: {
    fontFamily: display,
    fontSize: '34px',
    lineHeight: 1.15,
    fontWeight: 400,
    color: brand.ink,
    margin: '0 0 14px',
  },
  h2: {
    fontFamily: display,
    fontSize: '20px',
    fontWeight: 500,
    color: brand.ink,
    margin: '0 0 10px',
  },
  text: {
    fontFamily: sans,
    fontSize: '14px',
    fontWeight: 300,
    color: brand.ink,
    lineHeight: 1.75,
    margin: '0 0 10px',
  },
  label: {
    fontFamily: sans,
    fontSize: '9px',
    letterSpacing: '0.28em',
    textTransform: 'uppercase' as const,
    color: brand.smoke,
    margin: '18px 0 4px',
  },
  strong: {
    fontFamily: display,
    fontSize: '22px',
    color: brand.ink,
    letterSpacing: '0.06em',
    margin: '0 0 6px',
  },
  lineItem: {
    fontFamily: sans,
    fontSize: '14px',
    fontWeight: 300,
    color: brand.ink,
    lineHeight: 1.6,
    margin: '0 0 8px',
  },
  meta: {
    fontFamily: sans,
    fontSize: '13px',
    fontWeight: 300,
    color: brand.smoke,
    lineHeight: 1.7,
    margin: '0 0 6px',
  },
  total: {
    fontFamily: display,
    fontSize: '22px',
    color: brand.ink,
    margin: '14px 0 0',
  },
  hr: { borderColor: brand.ash, borderStyle: 'solid', borderWidth: '1px 0 0', margin: '26px 0' },
  hairline: {
    borderColor: brand.ash,
    borderStyle: 'solid',
    borderWidth: '1px 0 0',
    margin: '14px 0',
  },
  button: {
    backgroundColor: brand.noir,
    color: brand.champagneLight,
    fontFamily: sans,
    fontSize: '11px',
    fontWeight: 500,
    letterSpacing: '0.26em',
    textTransform: 'uppercase' as const,
    padding: '16px 30px',
    textDecoration: 'none',
    display: 'inline-block',
    border: `1px solid ${brand.champagne}`,
  },
  footer: {
    backgroundColor: brand.ivory,
    borderTop: `1px solid ${brand.ash}`,
    padding: '24px 32px 28px',
    textAlign: 'center' as const,
  },
  footerText: {
    fontFamily: sans,
    fontSize: '11px',
    fontWeight: 300,
    letterSpacing: '0.06em',
    color: brand.smoke,
    lineHeight: 1.7,
    margin: '0 0 4px',
  },
  footerMark: {
    fontFamily: sans,
    fontSize: '9px',
    letterSpacing: '0.3em',
    textTransform: 'uppercase' as const,
    color: brand.champagneDeep,
    margin: '10px 0 0',
  },
}

export const money = (cents?: number, currency = 'usd') =>
  typeof cents === 'number'
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency.toUpperCase(),
      }).format(cents / 100)
    : '—'

interface LayoutProps {
  preview: string
  eyebrow?: string
  children: React.ReactNode
  footerNote?: string
}

export const EmailLayout = ({ preview, eyebrow, children, footerNote }: LayoutProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{preview}</Preview>
    <Body style={styles.main}>
      <Container style={styles.outer}>
        <Section style={styles.masthead}>
          <Text style={styles.wordmark}>Aironé</Text>
          <Text style={styles.mastheadTag}>The Art of Subtle Luxury</Text>
        </Section>
        <Hr style={styles.goldRule} />
        <Section style={styles.card}>
          {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
          {children}
        </Section>
        <Section style={styles.footer}>
          <Text style={styles.footerText}>
            {footerNote ?? 'Questions? Write to info@aironecollection.com — we reply personally.'}
          </Text>
          <Text style={styles.footerText}>aironecollection.com</Text>
          <Text style={styles.footerMark}>Aironé Collection</Text>
        </Section>
      </Container>
    </Body>
  </Html>
)
